/**
 * @module strategies/jwt.strategy
 * @description Shared Passport JWT strategy for token verification across microservices.
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { IJwtPayload } from '@systemaudit/shared-types';
import { ERROR_CODES } from '../constants';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(configService: ConfigService) {
    const jwtSecret = configService.get<string>('jwt.secret') || configService.get<string>('JWT_SECRET');
    if (!jwtSecret) {
      throw new Error('FATAL: JWT_SECRET environment variable is missing.');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
      issuer: configService.get<string>('jwt.issuer') || configService.get<string>('JWT_ISSUER') || 'systemaudit.devlupsoft.com',
      audience: configService.get<string>('jwt.audience') || configService.get<string>('JWT_AUDIENCE') || 'systemaudit-api',
    });
  }

  validate(payload: IJwtPayload): IJwtPayload {
    if (!payload.sub || !payload.email) {
      throw new UnauthorizedException(ERROR_CODES.ERR_INVALID_TOKEN);
    }

    return payload;
  }
}
