/**
 * @module auth/auth.service
 * @description Core authentication business logic using Sequelize ORM.
 *
 * Purpose: Orchestrate OAuth validation, local authentication, user creation/retrieval, and token issuance.
 * SOLID:
 *   - Single Responsibility: Only handles auth orchestration.
 *   - Dependency Inversion: Depends on ITokenService, RedisService, and UserModel abstractions.
 *   - Interface Segregation: Implements IAuthService with focused methods.
 */

import { Injectable, UnauthorizedException, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcryptjs';
import {
  IUser,
  IAuthResponse,
  IOAuthProfile,
  IAuthTokens,
  AuthProvider,
  UserRole,
} from '@systemaudit/shared-types';
import { ERROR_CODES, createLogger, sha256Hash, generateSecureToken } from '@systemaudit/shared-utils';
import { User } from '../../database/models/user.model';
import { TokenService } from '../token/token.service';
import { RedisService } from '../../redis/redis.service';
import { IAuthService } from './interfaces/auth-service.interface';
import { AUTH_SERVICE_CONSTANTS } from '../../constants/auth-service.constants';
import { RegisterLocalDto, ResetPasswordDto } from './dto/local-auth.dto';

const logger = createLogger({ serviceName: AUTH_SERVICE_CONSTANTS.SERVICE_NAME });

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
    private readonly tokenService: TokenService,
    private readonly redisService: RedisService,
  ) {}

  /**
   * Validates an OAuth profile and issues tokens.
   * Creates the user if they don't exist (first-time login) with default organization context.
   */
  async validateOAuthLogin(profile: IOAuthProfile): Promise<IAuthResponse> {
    let user = await this.userModel.findOne({
      where: { email: profile.email },
    });

    if (!user) {
      const newOrgId = randomUUID();
      logger.info(
        { email: profile.email, provider: profile.provider, orgId: newOrgId },
        'Creating new OAuth user with auto-provisioned organization context',
      );

      user = await this.userModel.create({
        email: profile.email,
        name: profile.name,
        avatarUrl: profile.avatarUrl,
        authProvider: profile.provider,
        providerId: profile.providerId,
        orgId: newOrgId,
        role: UserRole.ORG_ADMIN,
        isEmailVerified: true,
      });
    } else if (user.authProvider !== profile.provider) {
      logger.info(
        { email: profile.email, oldProvider: user.authProvider, newProvider: profile.provider },
        'Linking OAuth provider to existing user',
      );

      await user.update({
        providerId: profile.providerId,
        avatarUrl: profile.avatarUrl ?? user.avatarUrl,
        name: profile.name || user.name,
        lastLoginAt: new Date(),
      });
    } else {
      await user.update({
        lastLoginAt: new Date(),
      });
    }

    const tokens = await this.tokenService.generateTokenPair({
      sub: user.id,
      email: user.email,
      orgId: user.orgId,
      role: user.role as UserRole,
    });

    return {
      tokens,
      user: this.mapUserToResponse(user),
    };
  }

  /**
   * Registers a new local email/password user account.
   */
  async registerLocal(dto: RegisterLocalDto): Promise<IAuthResponse> {
    const existing = await this.userModel.findOne({ where: { email: dto.email.toLowerCase().trim() } });
    if (existing) {
      throw new ConflictException('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const newOrgId = randomUUID();

    const user = await this.userModel.create({
      email: dto.email.toLowerCase().trim(),
      name: dto.name,
      passwordHash,
      authProvider: AuthProvider.LOCAL,
      orgId: newOrgId,
      role: UserRole.ORG_ADMIN,
      isEmailVerified: false,
    });

    logger.info({ userId: user.id, email: user.email }, 'Successfully registered new local user account');

    const tokens = await this.tokenService.generateTokenPair({
      sub: user.id,
      email: user.email,
      orgId: user.orgId,
      role: user.role as UserRole,
    });

    return {
      tokens,
      user: this.mapUserToResponse(user),
    };
  }

  /**
   * Validates local email and password for login.
   */
  async validateLocalLogin(email: string, password: string): Promise<IUser | null> {
    const user = await this.userModel.findOne({ where: { email: email.toLowerCase().trim() } });
    if (!user || !user.passwordHash) {
      return null;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return null;
    }

    await user.update({ lastLoginAt: new Date() });
    return this.mapUserToResponse(user);
  }

  /**
   * Authenticates a local user with email/password and generates tokens + profile.
   */
  async loginLocal(email: string, password: string): Promise<IAuthResponse> {
    const user = await this.userModel.findOne({ where: { email: email.toLowerCase().trim() } });
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    await user.update({ lastLoginAt: new Date() });

    const tokens = await this.tokenService.generateTokenPair({
      sub: user.id,
      email: user.email,
      orgId: user.orgId,
      role: user.role as UserRole,
    });

    return {
      tokens,
      user: this.mapUserToResponse(user),
    };
  }

  /**
   * Initiates password reset by creating a reset token stored in Redis.
   */
  async forgotPassword(email: string): Promise<{ resetToken: string }> {
    const user = await this.userModel.findOne({ where: { email: email.toLowerCase().trim() } });
    if (!user) {
      // Return success to avoid email enumeration attacks
      return { resetToken: 'if-email-exists-reset-sent' };
    }

    const rawToken = generateSecureToken();
    const tokenHash = sha256Hash(rawToken);
    const redisKey = `pwd_reset:${tokenHash}`;

    // Store in Redis with 15 minute TTL (900 seconds)
    await this.redisService.set(redisKey, user.id, 900);
    logger.info({ userId: user.id }, 'Generated password reset token');

    return { resetToken: rawToken };
  }

  /**
   * Resets user password using valid token.
   */
  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    const tokenHash = sha256Hash(dto.token);
    const redisKey = `pwd_reset:${tokenHash}`;
    const userId = await this.redisService.get(redisKey);

    if (!userId) {
      throw new BadRequestException('Invalid or expired password reset token');
    }

    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const newHash = await bcrypt.hash(dto.newPassword, 10);
    await user.update({ passwordHash: newHash });
    await this.redisService.del(redisKey);

    logger.info({ userId: user.id }, 'User password successfully reset');
  }

  /**
   * Saves transient MFA secret during setup.
   */
  async saveMfaSecret(userId: string, secret: string): Promise<void> {
    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await user.update({ mfaSecret: secret });
  }

  /**
   * Gets user's MFA secret.
   */
  async getUserMfaSecret(userId: string): Promise<string | null> {
    const user = await this.userModel.findByPk(userId);
    return user?.mfaSecret ?? null;
  }

  /**
   * Enables MFA for user account.
   */
  async enableUserMfa(userId: string): Promise<void> {
    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await user.update({ isMfaEnabled: true });
  }

  /**
   * Refreshes tokens using a valid refresh token.
   */
  async refreshTokens(refreshToken: string): Promise<IAuthTokens> {
    const result = await this.tokenService.rotateRefreshToken(refreshToken);

    if (!result) {
      throw new UnauthorizedException(ERROR_CODES.ERR_REFRESH_TOKEN_REVOKED);
    }

    return result;
  }

  /**
   * Logs out by revoking the refresh token.
   */
  async logout(refreshToken: string): Promise<void> {
    await this.tokenService.revokeRefreshToken(refreshToken);
    logger.info('User logged out — refresh token revoked');
  }

  /**
   * Gets the current user's profile.
   */
  async getProfile(userId: string): Promise<IUser> {
    const user = await this.userModel.findByPk(userId);

    if (!user) {
      throw new NotFoundException(ERROR_CODES.ERR_NOT_FOUND);
    }

    return this.mapUserToResponse(user);
  }

  /**
   * Maps a Sequelize User model instance to the IUser interface.
   */
  private mapUserToResponse(user: User): IUser {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      authProvider: user.authProvider as AuthProvider,
      providerId: user.providerId,
      orgId: user.orgId,
      role: user.role as UserRole,
      isMfaEnabled: user.isMfaEnabled,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
