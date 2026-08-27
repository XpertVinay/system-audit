/**
 * @module database/database.module
 * @description NestJS module configuring Sequelize ORM.
 *
 * Purpose: Provide database connection pool and register Sequelize models.
 * Dependencies: @nestjs/sequelize, ConfigModule.
 */

import { Global, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createLogger } from '@systemaudit/shared-utils';
import { User } from './models/user.model';
import { RefreshToken } from './models/refresh-token.model';

const logger = createLogger({ serviceName: 'auth-service' });

@Global()
@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbUrl = configService.get<string>('database.url');
        const sync = configService.get<boolean>('database.synchronize', false);

        return {
          dialect: 'postgres',
          uri: dbUrl,
          models: [User, RefreshToken],
          autoLoadModels: true,
          synchronize: sync,
          logging: (msg: string) => logger.debug({ scope: 'sequelize' }, msg),
          pool: {
            max: 10,
            min: 2,
            acquire: 30000,
            idle: 10000,
          },
        };
      },
    }),
    SequelizeModule.forFeature([User, RefreshToken]),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
