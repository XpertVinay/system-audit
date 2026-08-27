/**
 * @module database/database.module
 * @description NestJS module configuring Sequelize ORM for org-service.
 */

import { Global, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createLogger } from '@systemaudit/shared-utils';
import { Organization } from './models/organization.model';
import { Invitation } from './models/invitation.model';

const logger = createLogger({ serviceName: 'org-service:db' });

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
          models: [Organization, Invitation],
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
    SequelizeModule.forFeature([Organization, Invitation]),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
