import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserRoleAssignmentModel } from '../../database/models/user-role-assignment.model';
import { RoleModel } from '../../database/models/role.model';
import { UserRoleService } from './user-role.service';
import { UserRoleController } from './user-role.controller';

@Module({
  imports: [SequelizeModule.forFeature([UserRoleAssignmentModel, RoleModel])],
  providers: [UserRoleService],
  controllers: [UserRoleController],
  exports: [UserRoleService],
})
export class UserRoleModule {}
