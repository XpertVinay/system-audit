/**
 * @module token/interfaces/token-service.interface
 * @description Interface for the token service — Dependency Inversion principle.
 *
 * Purpose: Define the contract for JWT and refresh token operations.
 * SOLID: Allows swapping token implementations (e.g., RSA keys in production).
 */

import { IAuthTokens, UserRole } from '@systemaudit/shared-types';

/**
 * Payload for generating a token pair.
 */
export interface ITokenGenerationPayload {
  readonly sub: string;
  readonly email: string;
  readonly orgId: string | null;
  readonly role: UserRole;
}

/**
 * Token service contract.
 */
export interface ITokenService {
  /** Generates an access + refresh token pair. */
  generateTokenPair(payload: ITokenGenerationPayload): Promise<IAuthTokens>;

  /** Rotates a refresh token — revokes old, issues new pair. */
  rotateRefreshToken(oldRefreshToken: string): Promise<IAuthTokens | null>;

  /** Revokes a refresh token (logout). */
  revokeRefreshToken(refreshToken: string): Promise<void>;
}

/** Injection token for the token service. */
export const TOKEN_SERVICE_TOKEN = Symbol('ITokenService');
