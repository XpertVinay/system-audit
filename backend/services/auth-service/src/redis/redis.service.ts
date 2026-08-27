/**
 * @module redis/redis.service
 * @description Redis client service with lifecycle hooks.
 *
 * Purpose: Manage Redis connection for refresh token storage and caching.
 * Dependencies: ioredis, @nestjs/config
 */

import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { createLogger } from '@systemaudit/shared-utils';
import { AUTH_SERVICE_CONSTANTS } from '../constants/auth-service.constants';

const logger = createLogger({ serviceName: AUTH_SERVICE_CONSTANTS.SERVICE_NAME });

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: Redis;

  constructor(private readonly configService: ConfigService) {
    this.client = new Redis({
      host: this.configService.get<string>('redis.host', 'localhost'),
      port: this.configService.get<number>('redis.port', 6379),
      password: this.configService.get<string>('redis.password') || undefined,
      retryStrategy: (times: number) => Math.min(times * 50, 2000),
    });
  }

  async onModuleInit(): Promise<void> {
    logger.info('Redis client connected');
  }

  async onModuleDestroy(): Promise<void> {
    await this.client.quit();
    logger.info('Redis client disconnected');
  }

  /** Get the underlying Redis client for advanced operations. */
  getClient(): Redis {
    return this.client;
  }

  /** Set a key-value pair with optional TTL in seconds. */
  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.client.set(key, value, 'EX', ttlSeconds);
    } else {
      await this.client.set(key, value);
    }
  }

  /** Get a value by key. Returns null if not found. */
  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  /** Delete a key. */
  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  /** Check if a key exists. */
  async exists(key: string): Promise<boolean> {
    const result = await this.client.exists(key);
    return result === 1;
  }
}
