/**
 * @module RoleService
 * @description Service for managing roles and auto-seeding system roles & permissions.
 */

import { Injectable, OnModuleInit, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { RoleModel } from '../../database/models/role.model';
import { PermissionModel } from '../../database/models/permission.model';
import { RolePermissionModel } from '../../database/models/role-permission.model';
import { CreateRoleDto } from './dto/create-role.dto';
import { SYSTEM_ROLES, SYSTEM_PERMISSIONS } from '../../constants/rbac-service.constants';
import { createLogger } from '@systemaudit/shared-utils';

const logger = createLogger({ serviceName: 'rbac-role-service' });

@Injectable()
export class RoleService implements OnModuleInit {
  constructor(
    @InjectModel(RoleModel)
    private readonly roleModel: typeof RoleModel,
    @InjectModel(PermissionModel)
    private readonly permissionModel: typeof PermissionModel,
    @InjectModel(RolePermissionModel)
    private readonly rolePermissionModel: typeof RolePermissionModel,
  ) {}

  async onModuleInit() {
    try {
      await this.seedSystemRolesAndPermissions();
    } catch (err) {
      logger.warn(`Role seeding on init skipped or failed: ${(err as Error).message}`);
    }
  }

  async seedSystemRolesAndPermissions(): Promise<void> {
    const sequelize = this.permissionModel.sequelize;
    if (!sequelize) {
      return;
    }

    await sequelize.transaction(async (transaction) => {
      // 1. Bulk Upsert Permissions
      await this.permissionModel.bulkCreate(
        SYSTEM_PERMISSIONS.map((p) => ({
          resource: p.resource,
          action: p.action,
          description: p.description,
        })),
        { ignoreDuplicates: true, transaction },
      );

      // Fetch all permissions in one batch
      const allPermissions = await this.permissionModel.findAll({ transaction });
      const permissionMap = new Map<string, PermissionModel>(
        allPermissions.map((p) => [`${p.resource}:${p.action}`, p]),
      );

      // 2. Bulk Upsert System Roles
      const systemRoleNames = Object.values(SYSTEM_ROLES);
      await this.roleModel.bulkCreate(
        systemRoleNames.map((roleName) => ({
          name: roleName,
          description: `System defined default role: ${roleName}`,
          isSystem: true,
          orgId: null,
        })),
        { ignoreDuplicates: true, transaction },
      );

      // Fetch all system roles in one batch
      const allRoles = await this.roleModel.findAll({
        where: { isSystem: true, orgId: null },
        transaction,
      });
      const roleMap = new Map<string, RoleModel>(allRoles.map((r) => [r.name, r]));

      // 3. Bulk Insert Role-Permission Joins
      const joinRecords: Array<{ roleId: string; permissionId: string }> = [];
      const allPermList = Array.from(permissionMap.values());

      for (const roleName of systemRoleNames) {
        const role = roleMap.get(roleName);
        if (!role) continue;

        let targetPerms: PermissionModel[] = [];
        if (roleName === SYSTEM_ROLES.SUPER_ADMIN || roleName === SYSTEM_ROLES.ORG_ADMIN) {
          targetPerms = allPermList;
        } else if (roleName === SYSTEM_ROLES.SECURITY_LEAD) {
          targetPerms = allPermList.filter((p) => p.resource === 'project' || p.resource === 'audit' || p.resource === 'report');
        } else if (roleName === SYSTEM_ROLES.AUDITOR || roleName === SYSTEM_ROLES.VIEWER) {
          targetPerms = allPermList.filter((p) => p.action === 'read' || p.action === 'export');
        } else if (roleName === SYSTEM_ROLES.FDE_ENGINEER) {
          targetPerms = allPermList.filter((p) => p.resource === 'project' || p.resource === 'fde');
        }

        for (const perm of targetPerms) {
          joinRecords.push({ roleId: role.id, permissionId: perm.id });
        }
      }

      if (joinRecords.length > 0) {
        await this.rolePermissionModel.bulkCreate(joinRecords, { ignoreDuplicates: true, transaction });
      }
    });

    logger.info('✅ System roles & permissions verified/seeded successfully');
  }

  async findAllSystemRoles(): Promise<RoleModel[]> {
    return this.roleModel.findAll({
      where: { isSystem: true, orgId: null },
      include: [PermissionModel],
    });
  }

  async findOrgRoles(orgId: string): Promise<RoleModel[]> {
    return this.roleModel.findAll({
      where: { orgId },
      include: [PermissionModel],
    });
  }

  async createCustomRole(orgId: string, dto: CreateRoleDto): Promise<RoleModel> {
    const existing = await this.roleModel.findOne({
      where: { orgId, name: dto.name },
    });
    if (existing) {
      throw new ConflictException(`Role with name '${dto.name}' already exists in this organization`);
    }

    const role = await this.roleModel.create({
      orgId,
      name: dto.name,
      description: dto.description || null,
      isSystem: false,
    });

    if (dto.permissionIds && dto.permissionIds.length > 0) {
      for (const permId of dto.permissionIds) {
        await this.rolePermissionModel.create({
          roleId: role.id,
          permissionId: permId,
        });
      }
    }

    return this.roleModel.findByPk(role.id, { include: [PermissionModel] }) as Promise<RoleModel>;
  }

  async findById(id: string): Promise<RoleModel> {
    const role = await this.roleModel.findByPk(id, { include: [PermissionModel] });
    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    return role;
  }
}
