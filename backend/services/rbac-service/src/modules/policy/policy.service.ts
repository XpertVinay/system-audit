/**
 * @module PolicyService
 * @description High-performance policy evaluation engine with Redis caching.
 */

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserRoleAssignmentModel } from '../../database/models/user-role-assignment.model';
import { RoleModel } from '../../database/models/role.model';
import { PermissionModel } from '../../database/models/permission.model';
import { RedisService } from '../../redis/redis.service';
import { CheckPermissionDto } from './dto/check-permission.dto';
import { IPermissionCheckResult } from '@systemaudit/shared-types';
import { SYSTEM_ROLES, RBAC_SERVICE_CONSTANTS } from '../../constants/rbac-service.constants';

@Injectable()
export class PolicyService {
  constructor(
    @InjectModel(UserRoleAssignmentModel)
    private readonly assignmentModel: typeof UserRoleAssignmentModel,
    private readonly redisService: RedisService,
  ) {}

  async checkPermission(dto: CheckPermissionDto): Promise<IPermissionCheckResult> {
    const cacheKey = `policy:${dto.userId}:${dto.orgId}:${dto.resource}:${dto.action}`;

    // 1. Check Redis cache with error boundary
    const cached = await this.redisService.get(cacheKey);
    if (cached !== null) {
      try {
        const parsed = JSON.parse(cached) as IPermissionCheckResult;
        return { ...parsed, cached: true };
      } catch {
        await this.redisService.del(cacheKey);
      }
    }

    // 2. Query assignment & role permissions
    const assignment = await this.assignmentModel.findOne({
      where: { userId: dto.userId, orgId: dto.orgId },
      include: [
        {
          model: RoleModel,
          include: [PermissionModel],
        },
      ],
    });

    let isAllowed = false;
    let evaluatedRole = 'none';

    if (assignment && assignment.role) {
      evaluatedRole = assignment.role.name;

      // Super Admin or Org Admin has universal access
      if (evaluatedRole === SYSTEM_ROLES.SUPER_ADMIN || evaluatedRole === SYSTEM_ROLES.ORG_ADMIN) {
        isAllowed = true;
      } else if (assignment.role.permissions) {
        isAllowed = assignment.role.permissions.some(
          (p) => p.resource === dto.resource && p.action === dto.action,
        );
      }
    }

    const result: IPermissionCheckResult = {
      isAllowed,
      userId: dto.userId,
      orgId: dto.orgId,
      resource: dto.resource,
      action: dto.action,
      evaluatedRole,
      cached: false,
    };

    // 3. Cache result in Redis with explicit TTL (5 minutes)
    await this.redisService.set(
      cacheKey,
      JSON.stringify(result),
      RBAC_SERVICE_CONSTANTS.POLICY_CACHE_TTL_SECONDS,
    );

    return result;
  }
}
