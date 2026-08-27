/**
 * @module config/env.validation
 * @description Zod 4 environment variable validation for user-service (R-003).
 */

import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  SERVICE_NAME: z.string().default('user-service'),
  SERVICE_PORT: z.coerce.number().default(3002),
  DATABASE_URL: z.url('DATABASE_URL must be a valid connection string'),
  DB_SYNC: z.string().optional().default('false'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
});

export type EnvConfig = z.infer<typeof envSchema>;

export function envValidationSchema(config: Record<string, unknown>): EnvConfig {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const errors = result.error.issues
      .map((issue) => `  ❌ ${issue.path.map(String).join('.')}: ${issue.message}`)
      .join('\n');

    throw new Error(
      `\n🛡️  User Service — Environment validation failed:\n${errors}\n\nPlease check your .env file.\n`,
    );
  }

  return result.data;
}
