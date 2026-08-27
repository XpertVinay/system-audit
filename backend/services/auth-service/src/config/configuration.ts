/**
 * @module config/configuration
 * @description Typed configuration factory for the auth service.
 *
 * Purpose: Provide strongly-typed configuration derived from environment variables.
 * Security: All secrets come from env vars — never hardcoded (R-003).
 */

export interface IAuthServiceConfig {
  readonly service: {
    readonly name: string;
    readonly port: number;
    readonly env: string;
  };
  readonly database: {
    readonly url: string;
    readonly synchronize: boolean;
  };
  readonly redis: {
    readonly host: string;
    readonly port: number;
    readonly password: string;
  };
  readonly jwt: {
    readonly secret: string;
    readonly accessTokenExpiry: string;
    readonly refreshTokenExpiry: string;
    readonly issuer: string;
    readonly audience: string;
  };
  readonly google: {
    readonly clientId: string;
    readonly clientSecret: string;
    readonly callbackUrl: string;
  };
  readonly cors: {
    readonly origin: string;
  };
}

export const configuration = (): IAuthServiceConfig => ({
  service: {
    name: process.env.SERVICE_NAME ?? 'auth-service',
    port: parseInt(process.env.SERVICE_PORT ?? '3001', 10),
    env: process.env.NODE_ENV ?? 'development',
  },
  database: {
    url: process.env.DATABASE_URL ?? '',
    synchronize: process.env.DB_SYNC === 'true' || process.env.NODE_ENV !== 'production',
  },
  redis: {
    host: process.env.REDIS_HOST ?? 'localhost',
    port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
    password: process.env.REDIS_PASSWORD ?? '',
  },
  jwt: {
    secret: process.env.JWT_SECRET ?? '',
    accessTokenExpiry: process.env.JWT_ACCESS_TOKEN_EXPIRY ?? '15m',
    refreshTokenExpiry: process.env.JWT_REFRESH_TOKEN_EXPIRY ?? '7d',
    issuer: process.env.JWT_ISSUER ?? 'systemaudit.devlupsoft.com',
    audience: process.env.JWT_AUDIENCE ?? 'systemaudit-api',
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID ?? '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    callbackUrl:
      process.env.GOOGLE_CALLBACK_URL ?? 'http://localhost/api/v1/auth/google/callback',
  },
  cors: {
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
  },
});
