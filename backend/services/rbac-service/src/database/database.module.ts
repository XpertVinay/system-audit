/**
 * @module DatabaseModule
 * @description Sequelize database connection module for rbac-service.
 */

import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { createLogger } from '@systemaudit/shared-utils';
import { RoleModel } from './models/role.model';
import { PermissionModel } from './models/permission.model';
import { RolePermissionModel } from './models/role-permission.model';
import { UserRoleAssignmentModel } from './models/user-role-assignment.model';

const logger = createLogger({ serviceName: 'rbac-service' });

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
        models: [RoleModel, PermissionModel, RolePermissionModel, UserRoleAssignmentModel],
      }),
    }),
    SequelizeModule.forFeature([RoleModel, PermissionModel, RolePermissionModel, UserRoleAssignmentModel]),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
