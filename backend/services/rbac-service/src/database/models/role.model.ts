/**
 * @file role.model.ts
 * @description Sequelize model for Role entity.
 */

import { Table, Column, Model, DataType, PrimaryKey, Default, HasMany, BelongsToMany } from 'sequelize-typescript';
import { PermissionModel } from './permission.model';
import { RolePermissionModel } from './role-permission.model';
import { UserRoleAssignmentModel } from './user-role-assignment.model';

@Table({
  tableName: 'roles',
  timestamps: true,
  underscored: true,
})
export class RoleModel extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  declare orgId: string | null;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare description: string | null;

  @Default(false)
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  declare isSystem: boolean;

  @BelongsToMany(() => PermissionModel, () => RolePermissionModel)
  declare permissions: PermissionModel[];

  @HasMany(() => UserRoleAssignmentModel)
  declare userAssignments: UserRoleAssignmentModel[];
}
