/**
 * @file target.model.ts
 * @description Sequelize model for Project Target entity (Web URLs & Mobile app binaries).
 */

import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { ProjectModel } from './project.model';
import { VerificationChallengeModel } from './verification-challenge.model';
import { TargetType, VerificationStatus } from '@systemaudit/shared-types';

@Table({
  tableName: 'project_targets',
  timestamps: true,
  underscored: true,
  indexes: [{ fields: ['org_id'] }, { fields: ['project_id'] }],
})
export class TargetModel extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => ProjectModel)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare projectId: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare orgId: string;

  @Column({
    type: DataType.ENUM(TargetType.WEB_APP, TargetType.MOBILE_APK, TargetType.MOBILE_AAB, TargetType.MOBILE_IPA),
    allowNull: false,
    defaultValue: TargetType.WEB_APP,
  })
  declare targetType: TargetType;

  @Column({
    type: DataType.STRING(2048),
    allowNull: true,
  })
  declare targetUrl: string | null;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  declare binaryHash: string | null;

  @Column({
    type: DataType.ENUM(VerificationStatus.PENDING_VERIFICATION, VerificationStatus.VERIFIED, VerificationStatus.FAILED),
    allowNull: false,
    defaultValue: VerificationStatus.PENDING_VERIFICATION,
  })
  declare verificationStatus: VerificationStatus;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare verificationToken: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare verifiedAt: Date | null;

  @BelongsTo(() => ProjectModel)
  declare project: ProjectModel;

  @HasMany(() => VerificationChallengeModel)
  declare challenges: VerificationChallengeModel[];
}
