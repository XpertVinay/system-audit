/**
 * @file verification-challenge.model.ts
 * @description Sequelize model for recording domain ownership verification attempt logs.
 */

import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { TargetModel } from './target.model';
import { VerificationMethod } from '@systemaudit/shared-types';

@Table({
  tableName: 'verification_challenges',
  timestamps: false,
  underscored: true,
})
export class VerificationChallengeModel extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => TargetModel)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare targetId: string;

  @Column({
    type: DataType.ENUM(VerificationMethod.DNS_TXT, VerificationMethod.HTML_META, VerificationMethod.HTTP_FILE),
    allowNull: false,
  })
  declare method: VerificationMethod;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare token: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  declare isSuccess: boolean;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare failureReason: string | null;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  declare checkedAt: Date;

  @BelongsTo(() => TargetModel)
  declare target: TargetModel;
}
