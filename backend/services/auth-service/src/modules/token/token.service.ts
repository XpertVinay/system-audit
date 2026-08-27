/**
 * @module token/token.service
 * @description JWT access token and refresh token management using Sequelize ORM.
 *
 * Purpose: Generate, validate, rotate, and revoke tokens.
 * Security:
 *   - Refresh tokens are hashed before DB storage (never stored in plaintext).
 *   - Refresh token rotation on every use (R-002).
 *   - Access tokens contain tenant claims for multi-tenant isolation (R-001).
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import { IAuthTokens, UserRole } from '@systemaudit/shared-types';
import { sha256Hash, generateSecureToken, ERROR_CODES, createLogger } from '@systemaudit/shared-utils';
import { RefreshToken } from '../../database/models/refresh-token.model';
import { User } from '../../database/models/user.model';
import { RedisService } from '../../redis/redis.service';
import { ITokenService, ITokenGenerationPayload } from './interfaces/token-service.interface';
import { AUTH_SERVICE_CONSTANTS } from '../../constants/auth-service.constants';
import { TOKEN_EXPIRY } from '../../constants/auth-service.constants';

const logger = createLogger({ serviceName: AUTH_SERVICE_CONSTANTS.SERVICE_NAME });

@Injectable()
export class TokenService implements ITokenService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectModel(RefreshToken)
    private readonly refreshTokenModel: typeof RefreshToken,
    private readonly redis: RedisService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Generates a JWT access token + opaque refresh token pair.
   * Access token contains tenant claims (sub, email, orgId, role).
   * Refresh token is hashed before storage.
   */
  async generateTokenPair(payload: ITokenGenerationPayload): Promise<IAuthTokens> {
    // Generate JWT access token with tenant claims
    const accessToken = this.jwtService.sign(
      {
        sub: payload.sub,
        email: payload.email,
        orgId: payload.orgId,
        role: payload.role,
      },
      {
        expiresIn: (this.configService.get<string>(
          'jwt.accessTokenExpiry',
          TOKEN_EXPIRY.ACCESS_TOKEN_DEFAULT,
        ) ?? '15m') as `${number}${'s'|'m'|'h'|'d'}`,
        issuer: this.configService.get<string>('jwt.issuer'),
        audience: this.configService.get<string>('jwt.audience'),
      },
    );

    // Generate opaque refresh token
    const refreshToken = generateSecureToken(48);
    const tokenHash = sha256Hash(refreshToken);

    // Store hashed refresh token in database within a transaction
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    if (this.refreshTokenModel.sequelize) {
      await this.refreshTokenModel.sequelize.transaction(async (transaction) => {
        await this.refreshTokenModel.create(
          {
            tokenHash,
            userId: payload.sub,
            expiresAt,
          },
          { transaction },
        );
      });
    } else {
      await this.refreshTokenModel.create({
        tokenHash,
        userId: payload.sub,
        expiresAt,
      });
    }

    // Cache in Redis with error handling boundary
    try {
      await this.redis.set(
        `${AUTH_SERVICE_CONSTANTS.REDIS_REFRESH_TOKEN_PREFIX}${tokenHash}`,
        payload.sub,
        TOKEN_EXPIRY.REFRESH_TOKEN_MAX_AGE_MS / 1000,
      );
    } catch (error) {
      logger.warn(
        { userId: payload.sub, error: error instanceof Error ? error.message : error },
        'Failed to write refresh token cache to Redis',
      );
    }

    const decoded = this.jwtService.decode(accessToken) as { exp: number; iat: number };
    const expiresIn = decoded.exp - decoded.iat;

    return {
      accessToken,
      refreshToken,
      expiresIn,
      tokenType: 'Bearer',
    };
  }

  /**
   * Rotates a refresh token — revokes the old one and issues a new pair.
   * This prevents refresh token replay attacks (R-002).
   */
  async rotateRefreshToken(oldRefreshToken: string): Promise<IAuthTokens | null> {
    const tokenHash = sha256Hash(oldRefreshToken);

    // Find the token in database with associated user
    const storedToken = await this.refreshTokenModel.findOne({
      where: { tokenHash },
      include: [User],
    });

    if (!storedToken || storedToken.revokedAt || storedToken.expiresAt < new Date()) {
      // Token not found, already revoked, or expired
      if (storedToken && !storedToken.revokedAt) {
        // Token exists but is expired — revoke it
        await this.revokeTokenByHash(tokenHash);
      }

      logger.warn({ tokenHash: tokenHash.substring(0, 8) }, 'Invalid refresh token used');
      throw new UnauthorizedException(ERROR_CODES.ERR_REFRESH_TOKEN_REVOKED);
    }

    // Revoke the old token
    await this.revokeTokenByHash(tokenHash);

    // Issue new token pair
    return this.generateTokenPair({
      sub: storedToken.user.id,
      email: storedToken.user.email,
      orgId: storedToken.user.orgId,
      role: storedToken.user.role as UserRole,
    });
  }

  /**
   * Revokes a refresh token (used during logout).
   */
  async revokeRefreshToken(refreshToken: string): Promise<void> {
    const tokenHash = sha256Hash(refreshToken);
    await this.revokeTokenByHash(tokenHash);
  }

  /**
   * Internal: Revokes a token by its hash in both DB and Redis.
   */
  private async revokeTokenByHash(tokenHash: string): Promise<void> {
    await this.refreshTokenModel.update(
      { revokedAt: new Date() },
      { where: { tokenHash, revokedAt: null } },
    );

    try {
      await this.redis.del(`${AUTH_SERVICE_CONSTANTS.REDIS_REFRESH_TOKEN_PREFIX}${tokenHash}`);
    } catch (error) {
      logger.warn(
        { tokenHash: tokenHash.substring(0, 8), error: error instanceof Error ? error.message : error },
        'Failed to remove refresh token key from Redis cache',
      );
    }
  }
}
