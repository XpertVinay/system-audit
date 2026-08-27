/**
 * @module AppModule
 * @description Root module for rbac-service.
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { PassportModule } from '@nestjs/passport';
import { JwtAuthGuard, JwtStrategy, HttpExceptionFilter, TenantContextInterceptor, StandardResponseInterceptor } from '@systemaudit/shared-utils';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './redis/redis.module';
import { RoleModule } from './modules/role/role.module';
import { PermissionModule } from './modules/permission/permission.module';
import { UserRoleModule } from './modules/user-role/user-role.module';
import { PolicyModule } from './modules/policy/policy.module';
import { HealthModule } from './health/health.module';
import { configuration } from './config/configuration';
import { envValidationSchema } from './config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: envValidationSchema,
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 30 }]),
    DatabaseModule,
    RedisModule,
    RoleModule,
    PermissionModule,
    UserRoleModule,
    PolicyModule,
    HealthModule,
  ],
  providers: [
    JwtStrategy,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: TenantContextInterceptor },
    { provide: APP_INTERCEPTOR, useClass: StandardResponseInterceptor },
  ],
})
export class AppModule {}
