/**
 * @module database/models/organization.model
 * @description Sequelize model for Organization entity.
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

export interface OrganizationCreationAttributes extends Optional<
  Pick<Organization, 'name' | 'slug' | 'ownerId'>,
  never
> {
  id?: string;
  logoUrl?: string | null;
}

@Table({
  tableName: 'organizations',
  timestamps: true,
  underscored: true,
  indexes: [{ fields: ['slug'], unique: true }],
})
export class Organization extends Model<Organization, OrganizationCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare name: string;

  @Unique
  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare slug: string;

  @Column({
    type: DataType.STRING(1024),
    allowNull: true,
    field: 'logo_url',
  })
  declare logoUrl: string | null;

  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'owner_id',
  })
  declare ownerId: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  declare updatedAt: Date;
}
