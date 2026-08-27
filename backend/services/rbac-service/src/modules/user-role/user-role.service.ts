/**
 * @module UserRoleService
 * @description Service for assigning roles to organization members.
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserRoleAssignmentModel } from '../../database/models/user-role-assignment.model';
import { RoleModel } from '../../database/models/role.model';
import { AssignRoleDto } from './dto/assign-role.dto';
import { RedisService } from '../../redis/redis.service';

@Injectable()
export class UserRoleService {
  constructor(
    @InjectModel(UserRoleAssignmentModel)
    private readonly assignmentModel: typeof UserRoleAssignmentModel,
    @InjectModel(RoleModel)
    private readonly roleModel: typeof RoleModel,
    private readonly redisService: RedisService,
  ) {}

  async assignRole(dto: AssignRoleDto): Promise<UserRoleAssignmentModel> {
    const role = await this.roleModel.findByPk(dto.roleId);
    if (!role) {
      throw new NotFoundException(`Role ID ${dto.roleId} not found`);
    }

    let assignment = await this.assignmentModel.findOne({
      where: { userId: dto.userId, orgId: dto.orgId },
    });

    if (assignment) {
      assignment.roleId = dto.roleId;
      await assignment.save();
    } else {
      assignment = await this.assignmentModel.create({
        userId: dto.userId,
        orgId: dto.orgId,
        roleId: dto.roleId,
      });
    }

    // Invalidate Redis policy cache for user:org
    await this.redisService.del(`policy:${dto.userId}:${dto.orgId}`);

    return this.assignmentModel.findByPk(assignment.id, { include: [RoleModel] }) as Promise<UserRoleAssignmentModel>;
  }

  async getUserRoleAssignment(userId: string, orgId: string): Promise<UserRoleAssignmentModel | null> {
    return this.assignmentModel.findOne({
      where: { userId, orgId },
      include: [RoleModel],
    });
  }

  async removeUserRoleAssignment(userId: string, orgId: string): Promise<void> {
    await this.assignmentModel.destroy({ where: { userId, orgId } });
    await this.redisService.del(`policy:${userId}:${orgId}`);
  }
}
