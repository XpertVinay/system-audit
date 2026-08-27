/**
 * @file permission.model.ts
 * @description Sequelize model for Permission entity.
 */

import { Table, Column, Model, DataType, PrimaryKey, Default, BelongsToMany } from 'sequelize-typescript';
import { RoleModel } from './role.model';
import { RolePermissionModel } from './role-permission.model';

@Table({
  tableName: 'permissions',
  timestamps: true,
  underscored: true,
})
export class PermissionModel extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare resource: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare action: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare description: string | null;

  @BelongsToMany(() => RoleModel, () => RolePermissionModel)
  declare roles: RoleModel[];
}
