/**
 * @module database/database.module
 * @description NestJS module configuring Sequelize ORM for user-service.
 */

import { Global, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createLogger } from '@systemaudit/shared-utils';
import { UserProfile } from './models/user-profile.model';

const logger = createLogger({ serviceName: 'user-service:db' });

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
          models: [UserProfile],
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
    SequelizeModule.forFeature([UserProfile]),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
