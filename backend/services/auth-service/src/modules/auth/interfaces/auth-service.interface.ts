/**
 * @module auth/interfaces/auth-service.interface
 * @description Interface for the auth service — Dependency Inversion principle.
 *
 * Purpose: Define the contract that AuthService must implement.
 * SOLID: Consumers depend on this interface, not the concrete implementation.
 */

import { IAuthResponse, IOAuthProfile, IAuthTokens } from '@systemaudit/shared-types';

/**
 * Auth service contract.
 * Any implementation must fulfill these operations.
 */
export interface IAuthService {
  /**
   * Validates an OAuth profile and creates/retrieves the user.
   * Issues JWT tokens upon successful validation.
   */
  validateOAuthLogin(profile: IOAuthProfile): Promise<IAuthResponse>;

  /**
   * Refreshes an access token using a valid refresh token.
   * Implements refresh token rotation (R-002).
   */
  refreshTokens(refreshToken: string): Promise<IAuthTokens>;

  /**
   * Logs out a user by revoking their refresh token.
   */
  logout(refreshToken: string): Promise<void>;

  /**
   * Registers a new local user with email/password.
   */
  registerLocal(dto: any): Promise<IAuthResponse>;

  /**
   * Authenticates a local user with email/password and returns tokens + profile.
   */
  loginLocal(email: string, password: string): Promise<IAuthResponse>;

  /**
   * Retrieves the current user's profile by user ID.
   */
  getProfile(userId: string): Promise<IAuthResponse['user']>;
}

/** Injection token for the auth service. */
export const AUTH_SERVICE_TOKEN = Symbol('IAuthService');
