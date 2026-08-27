/**
 * @module database/models/invitation.model
 * @description Sequelize model for Member Invitation entity.
 */

import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';

import { Optional } from 'sequelize';

export interface InvitationCreationAttributes extends Optional<
  Pick<Invitation, 'orgId' | 'email' | 'token' | 'expiresAt' | 'createdBy'>,
  never
> {
  id?: string;
  role?: string;
  isAccepted?: boolean;
}

@Table({
  tableName: 'invitations',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['org_id'] },
    { fields: ['email'] },
    { fields: ['token'], unique: true },
  ],
})
export class Invitation extends Model<Invitation, InvitationCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'org_id',
  })
  declare orgId: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare email: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    defaultValue: 'viewer',
  })
  declare role: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare token: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: 'expires_at',
  })
  declare expiresAt: Date;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
    field: 'is_accepted',
  })
  declare isAccepted: boolean;

  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'created_by',
  })
  declare createdBy: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  declare updatedAt: Date;
}
