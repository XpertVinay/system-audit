/**
 * @module env.validation
 * @description Zod schema for validating project-service environment variables.
 */

import { z } from 'zod';

export const envSchema = z.object({
  SERVICE_PORT: z.string().optional().default('3004'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  DATABASE_URL: z.string().url(),
  DB_SYNC: z.string().optional().default('false'),
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.string().optional().default('6379'),
  REDIS_PASSWORD: z.string().optional(),
  JWT_SECRET: z.string().min(32),
});

export function envValidationSchema(config: Record<string, unknown>) {
  const result = envSchema.safeParse(config);
  if (!result.success) {
    throw new Error(`Config validation error in project-service: ${result.error.message}`);
  }
  return result.data;
}
