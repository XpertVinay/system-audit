/**
 * @module database/models/refresh-token.model
 * @description Sequelize model for RefreshToken entity.
 *
 * Purpose: Manage hashed refresh token storage and expiry for token rotation (R-002).
 */

import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  Unique,
  ForeignKey,
  BelongsTo,
  CreatedAt,
} from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { User } from './user.model';

export interface RefreshTokenCreationAttributes extends Optional<
  Pick<RefreshToken, 'tokenHash' | 'userId' | 'expiresAt'>,
  never
> {
  id?: string;
  revokedAt?: Date | null;
  userAgent?: string | null;
  ipAddress?: string | null;
}

@Table({
  tableName: 'refresh_tokens',
  timestamps: true,
  updatedAt: false,
  underscored: true,
  indexes: [
    { fields: ['token_hash'], unique: true },
    { fields: ['user_id'] },
    { fields: ['expires_at'] },
  ],
})
export class RefreshToken extends Model<RefreshToken, RefreshTokenCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @Column({
    type: DataType.STRING(64),
    allowNull: false,
    field: 'token_hash',
  })
  declare tokenHash: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'user_id',
  })
  declare userId: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: 'expires_at',
  })
  declare expiresAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    field: 'revoked_at',
  })
  declare revokedAt: Date | null;

  @Column({
    type: DataType.STRING(512),
    allowNull: true,
    field: 'user_agent',
  })
  declare userAgent: string | null;

  @Column({
    type: DataType.STRING(45),
    allowNull: true,
    field: 'ip_address',
  })
  declare ipAddress: string | null;

  @CreatedAt
  @Column({
    field: 'created_at',
  })
  declare createdAt: Date;

  @BelongsTo(() => User)
  declare user: User;
}
