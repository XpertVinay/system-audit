/**
 * @module modules/auth/strategies/microsoft.strategy
 * @description Passport strategy for Microsoft Azure AD OAuth 2.0.
 *
 * Purpose: Authenticate users via Microsoft accounts and map profile to IOAuthProfile.
 * Dependencies: passport-azure-ad, @nestjs/passport.
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { OIDCStrategy, IProfile, VerifyCallback } from 'passport-azure-ad';
import { ConfigService } from '@nestjs/config';
import { AuthProvider, IOAuthProfile } from '@systemaudit/shared-types';
import { createLogger } from '@systemaudit/shared-utils';

const logger = createLogger({ serviceName: 'auth-service:microsoft-strategy' });

@Injectable()
export class MicrosoftStrategy extends PassportStrategy(OIDCStrategy, 'microsoft') {
  constructor(configService: ConfigService) {
    const identityMetadata =
      configService.get<string>('microsoft.identityMetadata') ??
      'https://login.microsoftonline.com/common/v2.0/.well-known/openid-configuration';
    const clientID = configService.get<string>('microsoft.clientId') ?? 'placeholder-ms-client-id';
    const clientSecret = configService.get<string>('microsoft.clientSecret') ?? 'placeholder-ms-secret';
    const redirectUrl =
      configService.get<string>('microsoft.callbackUrl') ??
      'https://localhost/api/v1/auth/microsoft/callback';

    super({
      identityMetadata,
      clientID,
      clientSecret,
      responseType: 'code',
      responseMode: 'query',
      redirectUrl,
      allowHttpForRedirectUrl: true,
      scope: ['profile', 'email', 'openid'],
      loggingLevel: 'error',
    });
  }

  async validate(profile: IProfile, done: VerifyCallback): Promise<void> {
    try {
      const email = profile._json?.email || profile._json?.preferred_username || profile.upn;

      if (!email) {
        logger.error({ profileId: profile.oid }, 'Microsoft OAuth profile missing email claim');
        return done(new UnauthorizedException('Microsoft account has no verified email'), null);
      }

      const oAuthProfile: IOAuthProfile = {
        provider: AuthProvider.MICROSOFT,
        providerId: profile.oid || profile.sub || email,
        email: email.toLowerCase().trim(),
        name: profile.displayName || email.split('@')[0],
        avatarUrl: null,
      };

      logger.info({ email: oAuthProfile.email }, 'Successfully validated Microsoft OAuth profile');
      done(null, oAuthProfile);
    } catch (error) {
      logger.error({ error }, 'Failed during Microsoft OAuth profile validation');
      done(error as Error, null);
    }
  }
}
