/**
 * @module constants/auth-service
 * @description Auth service specific constants (R-006).
 *
 * Purpose: Centralize all hardcoded values into constants.
 * Rule: NEVER hardcode data inside program files.
 */

export const AUTH_SERVICE_CONSTANTS = {
  /** Service identifier used in logs and tracing. */
  SERVICE_NAME: 'auth-service',

  /** Default port if SERVICE_PORT env var is not set. */
  DEFAULT_PORT: 3001,

  /** API route prefix for all endpoints. */
  API_PREFIX: 'api/v1',

  /** Refresh token cookie name. */
  REFRESH_TOKEN_COOKIE: 'sa_refresh_token',

  /** Access token cookie name (used by frontend BFF). */
  ACCESS_TOKEN_COOKIE: 'sa_access_token',

  /** Maximum login attempts before temporary lockout. */
  MAX_LOGIN_ATTEMPTS: 5,

  /** Lockout duration in seconds after max login attempts. */
  LOCKOUT_DURATION_SECONDS: 900,

  /** Refresh token prefix for Redis storage. */
  REDIS_REFRESH_TOKEN_PREFIX: 'rt:',

  /** Session prefix for Redis storage. */
  REDIS_SESSION_PREFIX: 'session:',
} as const;

/**
 * OAuth provider configuration keys.
 * Maps provider enum values to config env var prefixes.
 */
export const OAUTH_CONFIG_KEYS = {
  google: {
    clientIdKey: 'GOOGLE_CLIENT_ID',
    clientSecretKey: 'GOOGLE_CLIENT_SECRET',
    callbackUrlKey: 'GOOGLE_CALLBACK_URL',
  },
} as const;

/**
 * Token expiry constants.
 */
export const TOKEN_EXPIRY = {
  ACCESS_TOKEN_DEFAULT: '15m',
  REFRESH_TOKEN_DEFAULT: '7d',
  REFRESH_TOKEN_MAX_AGE_MS: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
} as const;
