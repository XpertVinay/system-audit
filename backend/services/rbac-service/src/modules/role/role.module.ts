import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { RoleModel } from '../../database/models/role.model';
import { PermissionModel } from '../../database/models/permission.model';
import { RolePermissionModel } from '../../database/models/role-permission.model';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';

@Module({
  imports: [SequelizeModule.forFeature([RoleModel, PermissionModel, RolePermissionModel])],
  providers: [RoleService],
  controllers: [RoleController],
  exports: [RoleService],
})
export class RoleModule {}
