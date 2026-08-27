/**
 * @module DatabaseModule
 * @description Sequelize database connection module for project-service.
 */

import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { createLogger } from '@systemaudit/shared-utils';
import { ProjectModel } from './models/project.model';
import { TargetModel } from './models/target.model';
import { VerificationChallengeModel } from './models/verification-challenge.model';

const logger = createLogger({ serviceName: 'project-service' });

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        dialect: 'postgres',
        uri: config.get<string>('databaseUrl'),
        autoLoadModels: true,
        synchronize: config.get<boolean>('dbSync'),
        logging: (msg: string) => logger.debug({ scope: 'sequelize' }, msg),
        models: [ProjectModel, TargetModel, VerificationChallengeModel],
      }),
    }),
    SequelizeModule.forFeature([ProjectModel, TargetModel, VerificationChallengeModel]),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
