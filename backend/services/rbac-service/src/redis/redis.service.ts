/**
 * @module RedisService
 * @description Redis caching client wrapper for rbac-service policy checks.
 */

import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { createLogger } from '@systemaudit/shared-utils';
import { RBAC_SERVICE_CONSTANTS } from '../constants/rbac-service.constants';

const logger = createLogger({ serviceName: RBAC_SERVICE_CONSTANTS.SERVICE_NAME });

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly client: Redis;

  constructor(private readonly config: ConfigService) {
    this.client = new Redis({
      host: this.config.get<string>('redisHost'),
      port: this.config.get<number>('redisPort'),
      password: this.config.get<string>('redisPassword') || undefined,
      lazyConnect: true,
    });

    this.client.connect().catch((err) => {
      logger.warn(`Redis connection failed in rbac-service: ${err.message}`);
    });
  }

  async get(key: string): Promise<string | null> {
    try {
      return await this.client.get(`${RBAC_SERVICE_CONSTANTS.REDIS_KEY_PREFIX}${key}`);
    } catch {
      return null;
    }
  }

  async set(key: string, value: string, ttlSeconds = RBAC_SERVICE_CONSTANTS.POLICY_CACHE_TTL_SECONDS): Promise<void> {
    try {
      await this.client.set(`${RBAC_SERVICE_CONSTANTS.REDIS_KEY_PREFIX}${key}`, value, 'EX', ttlSeconds);
    } catch (err) {
      logger.warn(`Failed to set Redis key ${key}: ${(err as Error).message}`);
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.client.del(`${RBAC_SERVICE_CONSTANTS.REDIS_KEY_PREFIX}${key}`);
    } catch (err) {
      logger.warn(`Failed to del Redis key ${key}: ${(err as Error).message}`);
    }
  }

  onModuleDestroy() {
    this.client.disconnect();
  }
}
