import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TargetModel } from '../../database/models/target.model';
import { VerificationChallengeModel } from '../../database/models/verification-challenge.model';
import { VerificationService } from './verification.service';
import { VerificationController } from './verification.controller';

@Module({
  imports: [SequelizeModule.forFeature([TargetModel, VerificationChallengeModel])],
  providers: [VerificationService],
  controllers: [VerificationController],
  exports: [VerificationService],
})
export class VerificationModule {}
