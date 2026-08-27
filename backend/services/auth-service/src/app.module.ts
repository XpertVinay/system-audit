/**
 * @module AppModule
 * @description Root module for the auth service.
 *
 * Purpose: Wire up all modules, config, and global providers.
 * Dependencies: ConfigModule, AuthModule, TokenModule, MfaModule, AnalyticsModule, HealthModule, DatabaseModule.
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { StandardResponseInterceptor } from '@systemaudit/shared-utils';
import { AuthModule } from './modules/auth/auth.module';
import { TokenModule } from './modules/token/token.module';
import { MfaModule } from './modules/mfa/mfa.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { HealthModule } from './health/health.module';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './redis/redis.module';
import { configuration } from './config/configuration';
import { envValidationSchema } from './config/env.validation';

@Module({
  imports: [
    // Configuration — validates env vars at startup (R-003)
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: envValidationSchema,
    }),

    // Rate limiting guard configuration (10 requests per minute per client)
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 10,
      },
    ]),

    // Infrastructure modules (Sequelize ORM & Redis)
    DatabaseModule,
    RedisModule,

    // Feature modules
    AuthModule,
    TokenModule,
    MfaModule,
    AnalyticsModule,

    // Operational modules
    HealthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: StandardResponseInterceptor,
    },
  ],
})
export class AppModule {}
