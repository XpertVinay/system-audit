/**
 * @module config/env.validation
 * @description Environment variable validation using Zod v4.
 *
 * Purpose: Fail fast at startup if required env vars are missing (R-003).
 * Dependencies: zod (v4)
 */

import { z } from 'zod';

const envSchema = z.object({
  // Service
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  SERVICE_NAME: z.string().default('auth-service'),
  SERVICE_PORT: z.coerce.number().default(3001),

  // Database
  DATABASE_URL: z.url('DATABASE_URL must be a valid connection string'),
  DB_SYNC: z.string().optional().default('false'),

  // Redis
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.coerce.number().default(6379),
  REDIS_PASSWORD: z.string().optional().default(''),

  // JWT
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_ACCESS_TOKEN_EXPIRY: z.string().default('15m'),
  JWT_REFRESH_TOKEN_EXPIRY: z.string().default('7d'),
  JWT_ISSUER: z.string().default('systemaudit.devlupsoft.com'),
  JWT_AUDIENCE: z.string().default('systemaudit-api'),

  // Google OAuth
  GOOGLE_CLIENT_ID: z.string().min(1, 'GOOGLE_CLIENT_ID is required'),
  GOOGLE_CLIENT_SECRET: z.string().min(1, 'GOOGLE_CLIENT_SECRET is required'),
  GOOGLE_CALLBACK_URL: z.url().default('http://localhost:3000/api/v1/auth/google/callback'),

  // CORS
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
});

export type EnvConfig = z.infer<typeof envSchema>;

/**
 * Validates environment variables at startup.
 * Throws descriptive errors if required variables are missing.
 *
 * @param config - Raw environment variables from process.env
 * @returns Validated and typed environment config
 * @throws ZodError with descriptive messages if validation fails
 */
export function envValidationSchema(config: Record<string, unknown>): EnvConfig {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const errors = result.error.issues
      .map((issue) => `  ❌ ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    throw new Error(
      `\n🛡️  Auth Service — Environment validation failed:\n${errors}\n\nPlease check your .env.local file.\n`,
    );
  }

  return result.data;
}
