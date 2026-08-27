/**
 * @module RedisService
 * @description Redis caching client wrapper for project-service.
 */

import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { createLogger } from '@systemaudit/shared-utils';
import { PROJECT_SERVICE_CONSTANTS } from '../constants/project-service.constants';

const logger = createLogger({ serviceName: PROJECT_SERVICE_CONSTANTS.SERVICE_NAME });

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
      logger.warn(`Redis connection failed in project-service: ${err.message}`);
    });
  }

  async get(key: string): Promise<string | null> {
    try {
      return await this.client.get(`${PROJECT_SERVICE_CONSTANTS.REDIS_KEY_PREFIX}${key}`);
    } catch {
      return null;
    }
  }

  async set(key: string, value: string, ttlSeconds = 300): Promise<void> {
    try {
      await this.client.set(`${PROJECT_SERVICE_CONSTANTS.REDIS_KEY_PREFIX}${key}`, value, 'EX', ttlSeconds);
    } catch (err) {
      logger.warn(`Failed to set Redis key ${key}: ${(err as Error).message}`);
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.client.del(`${PROJECT_SERVICE_CONSTANTS.REDIS_KEY_PREFIX}${key}`);
    } catch (err) {
      logger.warn(`Failed to del Redis key ${key}: ${(err as Error).message}`);
    }
  }

  onModuleDestroy() {
    this.client.disconnect();
  }
}
