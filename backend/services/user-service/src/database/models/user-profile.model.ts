/**
 * @module database/models/user-profile.model
 * @description Sequelize model for UserProfile preferences and metadata.
 */

import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  Unique,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';

import { Optional } from 'sequelize';

export interface UserProfileCreationAttributes extends Optional<
  Pick<UserProfile, 'userId'>,
  never
> {
  id?: string;
  jobTitle?: string | null;
  department?: string | null;
  preferredLocale?: string;
  timezone?: string;
  notificationPreferences?: object;
}

@Table({
  tableName: 'user_profiles',
  timestamps: true,
  underscored: true,
  indexes: [{ fields: ['user_id'], unique: true }],
})
export class UserProfile extends Model<UserProfile, UserProfileCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'user_id',
  })
  declare userId: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'job_title',
  })
  declare jobTitle: string | null;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'department',
  })
  declare department: string | null;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    defaultValue: 'en_US',
    field: 'preferred_locale',
  })
  declare preferredLocale: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    defaultValue: 'UTC',
    field: 'timezone',
  })
  declare timezone: string;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: { emailNotifications: true, securityAlerts: true },
    field: 'notification_preferences',
  })
  declare notificationPreferences: object;

  @CreatedAt
  @Column({ field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  declare updatedAt: Date;
}
