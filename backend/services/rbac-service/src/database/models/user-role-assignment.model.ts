/**
 * @file user-role-assignment.model.ts
 * @description Sequelize model for assigning roles to users within organizations.
 */

import { Table, Column, Model, DataType, ForeignKey, PrimaryKey, Default, BelongsTo } from 'sequelize-typescript';
import { RoleModel } from './role.model';

@Table({
  tableName: 'user_role_assignments',
  timestamps: true,
  underscored: true,
})
export class UserRoleAssignmentModel extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare userId: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare orgId: string;

  @ForeignKey(() => RoleModel)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare roleId: string;

  @BelongsTo(() => RoleModel)
  declare role: RoleModel;
}
