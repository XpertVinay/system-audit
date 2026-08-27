/**
 * @module database/models/user.model
 * @description Sequelize model for User entity.
 *
 * Purpose: Manage user database table schema and relations using Sequelize ORM.
 * Multi-tenant: org_id column enforces tenant data isolation (R-001).
 */

import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  Unique,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { RefreshToken } from './refresh-token.model';
import { AuthProvider, UserRole } from '@systemaudit/shared-types';

export interface UserCreationAttributes extends Optional<
  Pick<User, 'email' | 'name'>,
  never
> {
  id?: string;
  avatarUrl?: string | null;
  passwordHash?: string | null;
  authProvider?: string;
  providerId?: string | null;
  orgId?: string | null;
  role?: string;
  isMfaEnabled?: boolean;
  mfaSecret?: string | null;
  isEmailVerified?: boolean;
  lastLoginAt?: Date | null;
}

@Table({
  tableName: 'users',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['email'], unique: true },
    { fields: ['provider_id'] },
    { fields: ['org_id'] },
  ],
})
export class User extends Model<User, UserCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    validate: {
      isEmail: true,
    },
  })
  declare email: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING(1024),
    allowNull: true,
    field: 'avatar_url',
  })
  declare avatarUrl: string | null;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'password_hash',
  })
  declare passwordHash: string | null;

  @Column({
    type: DataType.STRING(20),
    allowNull: false,
    field: 'auth_provider',
    defaultValue: AuthProvider.GOOGLE,
  })
  declare authProvider: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'provider_id',
  })
  declare providerId: string | null;

  @Column({
    type: DataType.UUID,
    allowNull: true,
    field: 'org_id',
  })
  declare orgId: string | null;

  @Column({
    type: DataType.STRING(20),
    allowNull: false,
    defaultValue: UserRole.VIEWER,
  })
  declare role: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
    field: 'is_mfa_enabled',
  })
  declare isMfaEnabled: boolean;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'mfa_secret',
  })
  declare mfaSecret: string | null;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
    field: 'is_email_verified',
  })
  declare isEmailVerified: boolean;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    field: 'last_login_at',
  })
  declare lastLoginAt: Date | null;

  @CreatedAt
  @Column({
    field: 'created_at',
  })
  declare createdAt: Date;

  @UpdatedAt
  @Column({
    field: 'updated_at',
  })
  declare updatedAt: Date;

  @HasMany(() => RefreshToken)
  declare refreshTokens: RefreshToken[];
}
