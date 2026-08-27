/**
 * @module configuration
 * @description Load environment variables for project-service.
 */

export const configuration = () => ({
  port: parseInt(process.env.SERVICE_PORT || '3004', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://systemaudit:sa_dev_password_2026@localhost:5432/systemaudit?schema=public',
  dbSync: process.env.DB_SYNC === 'true',
  redisHost: process.env.REDIS_HOST || 'localhost',
  redisPort: parseInt(process.env.REDIS_PORT || '6379', 10),
  redisPassword: process.env.REDIS_PASSWORD || 'sa_redis_dev_2026',
  jwtSecret: process.env.JWT_SECRET || 'change-this-to-a-random-string-minimum-32-chars-long',
});
