/**
 * @file role-permission.model.ts
 * @description Sequelize model for RolePermission join table.
 */

import { Table, Column, Model, DataType, ForeignKey, PrimaryKey, Default } from 'sequelize-typescript';
import { RoleModel } from './role.model';
import { PermissionModel } from './permission.model';

@Table({
  tableName: 'role_permissions',
  timestamps: false,
  underscored: true,
})
export class RolePermissionModel extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => RoleModel)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare roleId: string;

  @ForeignKey(() => PermissionModel)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare permissionId: string;
}
