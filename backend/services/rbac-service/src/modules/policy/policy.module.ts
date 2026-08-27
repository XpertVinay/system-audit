import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserRoleAssignmentModel } from '../../database/models/user-role-assignment.model';
import { RoleModel } from '../../database/models/role.model';
import { PolicyService } from './policy.service';
import { PolicyController } from './policy.controller';

@Module({
  imports: [SequelizeModule.forFeature([UserRoleAssignmentModel, RoleModel])],
  providers: [PolicyService],
  controllers: [PolicyController],
  exports: [PolicyService],
})
export class PolicyModule {}
