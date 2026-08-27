/**
 * @module PermissionService
 * @description Service for querying system permissions.
 */

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { PermissionModel } from '../../database/models/permission.model';

@Injectable()
export class PermissionService {
  constructor(
    @InjectModel(PermissionModel)
    private readonly permissionModel: typeof PermissionModel,
  ) {}

  async findAll(): Promise<PermissionModel[]> {
    return this.permissionModel.findAll();
  }

  async findByResource(resource: string): Promise<PermissionModel[]> {
    return this.permissionModel.findAll({ where: { resource } });
  }
}
