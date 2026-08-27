/**
 * @module auth/strategies/jwt.strategy
 * @description Passport strategy for JWT token validation.
 *
 * Purpose: Validate JWT access tokens on protected routes.
 * Security: Extracts user context from token for RBAC enforcement.
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { IJwtPayload } from '@systemaudit/shared-types';
import { ERROR_CODES } from '@systemaudit/shared-utils';

/**
 * JWT strategy — validates access tokens extracted from Authorization header.
 * Populates request.user with the decoded JWT payload.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(configService: ConfigService) {
    const jwtSecret = configService.get<string>('jwt.secret');
    if (!jwtSecret) {
      throw new Error('FATAL: JWT_SECRET environment variable is missing.');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
      issuer: configService.get<string>('jwt.issuer') || 'systemaudit.devlupsoft.com',
      audience: configService.get<string>('jwt.audience') || 'systemaudit-api',
    });
  }

  /**
   * Called by Passport after JWT is decoded and verified.
   * Returns the payload which becomes request.user.
   *
   * @param payload - Decoded JWT claims
   * @returns JWT payload attached to the request
   * @throws UnauthorizedException if payload is invalid
   */
  validate(payload: IJwtPayload): IJwtPayload {
    if (!payload.sub || !payload.email) {
      throw new UnauthorizedException(ERROR_CODES.ERR_INVALID_TOKEN);
    }

    return payload;
  }
}
