/**
 * @module auth.types
 * @description Authentication-related types and interfaces shared across all services.
 *
 * Purpose: Define a single source of truth for auth data contracts.
 * Security: JWT payload shape is defined here to enforce consistent claims.
 */

/**
 * Supported OAuth authentication providers.
 * Open/Closed: Add new providers here without modifying existing code.
 */
export enum AuthProvider {
  GOOGLE = 'google',
  MICROSOFT = 'microsoft',
  APPLE = 'apple',
  LOCAL = 'local',
}

/**
 * Core user interface used across all services.
 */
export interface IUser {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly avatarUrl: string | null;
  readonly authProvider: AuthProvider;
  readonly providerId: string | null;
  readonly orgId: string | null;
  readonly role: UserRole;
  readonly isMfaEnabled: boolean;
  readonly isEmailVerified: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/**
 * User roles for RBAC.
 * Hierarchical: SUPER_ADMIN > ORG_ADMIN > MANAGER > AUDITOR > VIEWER.
 */
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ORG_ADMIN = 'org_admin',
  SECURITY_LEAD = 'security_lead',
  AUDITOR = 'auditor',
  FDE_ENGINEER = 'fde_engineer',
  VIEWER = 'viewer',
}

/**
 * JWT access token payload claims.
 * Contains tenant context for multi-tenant data isolation (R-001).
 */
export interface IJwtPayload {
  readonly sub: string;
  readonly email: string;
  readonly orgId: string | null;
  readonly role: UserRole;
  readonly iat: number;
  readonly exp: number;
  readonly iss: string;
  readonly aud: string;
}

/**
 * OAuth profile returned by providers after successful authentication.
 * Provider-agnostic shape — Liskov Substitution principle.
 */
export interface IOAuthProfile {
  readonly providerId: string;
  readonly provider: AuthProvider;
  readonly email: string;
  readonly name: string;
  readonly avatarUrl: string | null;
}

/**
 * Auth tokens returned after successful authentication.
 */
export interface IAuthTokens {
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly expiresIn: number;
  readonly tokenType: 'Bearer';
}

/**
 * Auth response combining tokens and user profile.
 */
export interface IAuthResponse {
  readonly tokens: IAuthTokens;
  readonly user: IUser;
}
