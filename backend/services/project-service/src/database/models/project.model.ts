/**
 * @file project.model.ts
 * @description Sequelize model for Project entity.
 */

import { Table, Column, Model, DataType, PrimaryKey, Default, HasMany, Unique } from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { TargetModel } from './target.model';

export interface ProjectCreationAttributes extends Optional<
  Pick<ProjectModel, 'orgId' | 'name' | 'slug'>,
  never
> {
  id?: string;
  description?: string | null;
  environment?: string;
  isActive?: boolean;
}

@Table({
  tableName: 'projects',
  timestamps: true,
  underscored: true,
  indexes: [{ fields: ['org_id'] }, { fields: ['slug'], unique: true }],
})
export class ProjectModel extends Model<ProjectModel, ProjectCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare orgId: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @Unique
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare slug: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare description: string | null;

  @Column({
    type: DataType.ENUM('dev', 'uat', 'staging', 'prod'),
    allowNull: false,
    defaultValue: 'prod',
  })
  declare environment: string;

  @Default(true)
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  declare isActive: boolean;

  @HasMany(() => TargetModel)
  declare targets: TargetModel[];
}
