/**
 * @module constants
 * @description Shared constants used across all services (R-006).
 *
 * Purpose: Single source of truth for error codes, HTTP statuses, and shared values.
 * Rule: Never hardcode data in program files — use constants instead.
 */

/**
 * Standard error codes returned in API error responses.
 * Maps to specific HTTP status codes.
 */
export const ERROR_CODES = {
  // Authentication errors
  ERR_UNAUTHORIZED: 'ERR_UNAUTHORIZED',
  ERR_FORBIDDEN: 'ERR_FORBIDDEN',
  ERR_INVALID_TOKEN: 'ERR_INVALID_TOKEN',
  ERR_TOKEN_EXPIRED: 'ERR_TOKEN_EXPIRED',
  ERR_REFRESH_TOKEN_REVOKED: 'ERR_REFRESH_TOKEN_REVOKED',
  ERR_INVALID_CREDENTIALS: 'ERR_INVALID_CREDENTIALS',
  ERR_MFA_REQUIRED: 'ERR_MFA_REQUIRED',
  ERR_MFA_INVALID_CODE: 'ERR_MFA_INVALID_CODE',

  // Validation errors
  ERR_VALIDATION: 'ERR_VALIDATION',
  ERR_INVALID_INPUT: 'ERR_INVALID_INPUT',

  // Resource errors
  ERR_NOT_FOUND: 'ERR_NOT_FOUND',
  ERR_CONFLICT: 'ERR_CONFLICT',
  ERR_ALREADY_EXISTS: 'ERR_ALREADY_EXISTS',

  // Tenant errors
  ERR_TENANT_NOT_FOUND: 'ERR_TENANT_NOT_FOUND',
  ERR_CROSS_TENANT_ACCESS: 'ERR_CROSS_TENANT_ACCESS',

  // Rate limiting
  ERR_RATE_LIMITED: 'ERR_RATE_LIMITED',

  // Server errors
  ERR_INTERNAL: 'ERR_INTERNAL',
  ERR_SERVICE_UNAVAILABLE: 'ERR_SERVICE_UNAVAILABLE',
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

/**
 * HTTP header names used across services.
 */
export const HEADERS = {
  REQUEST_ID: 'x-request-id',
  TENANT_ID: 'x-tenant-id',
  CORRELATION_ID: 'x-correlation-id',
  FORWARDED_FOR: 'x-forwarded-for',
} as const;

/**
 * JWT claim names.
 */
export const JWT_CLAIMS = {
  SUBJECT: 'sub',
  EMAIL: 'email',
  ORG_ID: 'orgId',
  ROLE: 'role',
  ISSUED_AT: 'iat',
  EXPIRES_AT: 'exp',
  ISSUER: 'iss',
  AUDIENCE: 'aud',
} as const;

/**
 * Cache TTL values in seconds.
 */
export const CACHE_TTL = {
  USER_SESSION: 900, // 15 minutes
  USER_PROFILE: 3600, // 1 hour
  RBAC_POLICY: 300, // 5 minutes
  RATE_LIMIT: 60, // 1 minute
} as const;

/**
 * Event topic names for message bus.
 * Versioned per R-032.
 */
export const EVENT_TOPICS = {
  USER_CREATED: 'user.created.v1',
  USER_UPDATED: 'user.updated.v1',
  USER_LOGGED_IN: 'user.logged_in.v1',
  USER_LOGGED_OUT: 'user.logged_out.v1',
  ORG_CREATED: 'org.created.v1',
  ORG_UPDATED: 'org.updated.v1',
} as const;
