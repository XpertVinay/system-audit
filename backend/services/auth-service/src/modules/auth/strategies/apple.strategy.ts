/**
 * @module modules/auth/strategies/apple.strategy
 * @description Passport strategy for Apple Sign-In OAuth 2.0.
 *
 * Purpose: Authenticate users via Apple ID and map token/profile to IOAuthProfile.
 * Dependencies: @nestjs/passport, jwt-decode / ID token verification.
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthProvider, IOAuthProfile } from '@systemaudit/shared-types';
import { createLogger } from '@systemaudit/shared-utils';

const logger = createLogger({ serviceName: 'auth-service:apple-strategy' });

interface IAppleJwtPayload {
  sub: string;
  email?: string;
  email_verified?: boolean | string;
  iss: string;
  aud: string;
}

@Injectable()
export class AppleStrategy extends PassportStrategy(JwtStrategy, 'apple') {
  constructor(configService: ConfigService) {
    const clientID = configService.get<string>('apple.clientId') ?? 'com.systemaudit.app';

    super({
      jwtFromRequest: ExtractJwt.fromUrlQueryParameter('id_token'),
      secretOrKey: configService.get<string>('apple.publicKey') ?? 'apple-public-key-placeholder',
      issuer: 'https://appleid.apple.com',
      audience: clientID,
      ignoreExpiration: false,
    });
  }

  async validate(payload: IAppleJwtPayload): Promise<IOAuthProfile> {
    if (!payload.email) {
      logger.error({ sub: payload.sub }, 'Apple ID token missing email claim');
      throw new UnauthorizedException('Apple ID token missing email');
    }

    const oAuthProfile: IOAuthProfile = {
      provider: AuthProvider.APPLE,
      providerId: payload.sub,
      email: payload.email.toLowerCase().trim(),
      name: payload.email.split('@')[0],
      avatarUrl: null,
    };

    logger.info({ email: oAuthProfile.email }, 'Successfully validated Apple Sign-In ID token');
    return oAuthProfile;
  }
}
