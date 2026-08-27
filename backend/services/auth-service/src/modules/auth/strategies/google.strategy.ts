/**
 * @module auth/strategies/google.strategy
 * @description Passport strategy for Google OAuth 2.0 authentication.
 *
 * Purpose: Handle Google OAuth flow — redirect to Google, receive callback.
 * SOLID (Open/Closed): Add new providers by creating new strategy files
 *   without modifying existing strategies.
 * Security: Google tokens are NEVER stored — only profile data (R-002).
 */

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback, Profile } from 'passport-google-oauth20';
import { AuthProvider, IOAuthProfile } from '@systemaudit/shared-types';

/**
 * Google OAuth 2.0 strategy.
 * Extracts user profile from Google and passes it to the auth service.
 *
 * Liskov Substitution: This can be replaced by any strategy that produces IOAuthProfile.
 */
@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(configService: ConfigService) {
    const clientID = configService.get<string>('google.clientId');
    const clientSecret = configService.get<string>('google.clientSecret');
    const callbackURL = configService.get<string>('google.callbackUrl');

    if (!clientID || !clientSecret) {
      throw new Error('FATAL: GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET environment variables must be provided.');
    }

    super({
      clientID,
      clientSecret,
      callbackURL: callbackURL || 'http://localhost:3000/api/v1/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  /**
   * Called by Passport after Google returns the user's profile.
   * Maps Google's profile shape to our provider-agnostic IOAuthProfile.
   */
  validate(
    _accessToken: string,
    _refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ): void {
    const oauthProfile: IOAuthProfile = {
      providerId: profile.id,
      provider: AuthProvider.GOOGLE,
      email: profile.emails?.[0]?.value ?? '',
      name: profile.displayName ?? '',
      avatarUrl: profile.photos?.[0]?.value ?? null,
    };

    // Note: We intentionally discard accessToken and refreshToken from Google.
    // Per R-002: Social login tokens MUST NEVER be stored.
    done(null, oauthProfile);
  }
}
