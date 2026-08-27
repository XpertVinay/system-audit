/**
 * @module TargetService
 * @description Service for managing project targets (Web URLs and Mobile binaries).
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { TargetModel } from '../../database/models/target.model';
import { VerificationChallengeModel } from '../../database/models/verification-challenge.model';
import { CreateTargetDto } from './dto/create-target.dto';
import { TargetType, VerificationStatus } from '@systemaudit/shared-types';
import { PROJECT_SERVICE_CONSTANTS } from '../../constants/project-service.constants';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TargetService {
  constructor(
    @InjectModel(TargetModel)
    private readonly targetModel: typeof TargetModel,
  ) {}

  async createTarget(dto: CreateTargetDto): Promise<TargetModel> {
    if (dto.targetType === TargetType.WEB_APP && !dto.targetUrl) {
      throw new BadRequestException('Target URL is required for WEB_APP target type');
    }

    const verificationToken = `${PROJECT_SERVICE_CONSTANTS.VERIFICATION_TOKEN_PREFIX}${uuidv4().replace(/-/g, '')}`;

    return this.targetModel.create({
      projectId: dto.projectId,
      orgId: dto.orgId,
      targetType: dto.targetType,
      targetUrl: dto.targetUrl || null,
      binaryHash: dto.binaryHash || null,
      verificationStatus: VerificationStatus.PENDING_VERIFICATION,
      verificationToken,
      verifiedAt: null,
    });
  }

  async findByProject(projectId: string, orgId: string): Promise<TargetModel[]> {
    return this.targetModel.findAll({
      where: { projectId, orgId },
      include: [VerificationChallengeModel],
    });
  }

  async findById(id: string, orgId: string): Promise<TargetModel> {
    const target = await this.targetModel.findOne({
      where: { id, orgId },
      include: [VerificationChallengeModel],
    });

    if (!target) {
      throw new NotFoundException(`Target ID ${id} not found in this organization`);
    }
    return target;
  }
}
