/**
 * @module redis/redis.module
 * @description NestJS module providing Redis client as a global injectable.
 *
 * Purpose: Single Redis connection shared for caching and refresh token storage.
 * Dependencies: ioredis
 */

import { Global, Module } from '@nestjs/common';
import { RedisService } from './redis.service';

@Global()
@Module({
  providers: [RedisService],
  exports: [RedisService],
})
export class RedisModule {}
