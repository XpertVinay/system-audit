/**
 * @module VerificationService
 * @description Domain ownership verification engine enforcing LAW I Zero-Trust protocol.
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { TargetModel } from '../../database/models/target.model';
import { VerificationChallengeModel } from '../../database/models/verification-challenge.model';
import { VerificationMethod, VerificationStatus, IVerifyTargetResult } from '@systemaudit/shared-types';
import { VerifyTargetDto } from './dto/verify-target.dto';
import { PROJECT_SERVICE_CONSTANTS } from '../../constants/project-service.constants';
import * as dns from 'dns/promises';
import axios from 'axios';
import { URL } from 'url';

@Injectable()
export class VerificationService {
  constructor(
    @InjectModel(TargetModel)
    private readonly targetModel: typeof TargetModel,
    @InjectModel(VerificationChallengeModel)
    private readonly challengeModel: typeof VerificationChallengeModel,
  ) {}

  async verifyTarget(targetId: string, dto: VerifyTargetDto): Promise<IVerifyTargetResult> {
    const target = await this.targetModel.findOne({
      where: { id: targetId, orgId: dto.orgId },
    });

    if (!target) {
      throw new NotFoundException(`Target ID ${targetId} not found in this organization`);
    }

    if (!target.targetUrl) {
      throw new BadRequestException('Target does not have a valid URL to verify');
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(target.targetUrl);
    } catch {
      throw new BadRequestException(`Invalid target URL: ${target.targetUrl}`);
    }

    const domain = parsedUrl.hostname;
    const token = target.verificationToken;
    let isSuccess = false;
    let failureReason: string | null = null;

    try {
      if (dto.method === VerificationMethod.DNS_TXT) {
        isSuccess = await this.checkDnsTxtRecord(domain, token);
        if (!isSuccess) {
          failureReason = `DNS TXT record with verification token not found for domain ${domain}`;
        }
      } else if (dto.method === VerificationMethod.HTML_META) {
        isSuccess = await this.checkHtmlMetaTag(target.targetUrl, token);
        if (!isSuccess) {
          failureReason = `HTML meta tag 'systemaudit-verification' with content '${token}' not found on ${target.targetUrl}`;
        }
      } else if (dto.method === VerificationMethod.HTTP_FILE) {
        isSuccess = await this.checkHttpChallengeFile(parsedUrl.origin, token);
        if (!isSuccess) {
          failureReason = `HTTP challenge file at ${parsedUrl.origin}/${PROJECT_SERVICE_CONSTANTS.VERIFICATION_CHALLENGE_FILE} not found or mismatch`;
        }
      }
    } catch (err) {
      isSuccess = false;
      failureReason = `Verification error: ${(err as Error).message}`;
    }

    // Record challenge log
    await this.challengeModel.create({
      targetId: target.id,
      method: dto.method,
      token,
      isSuccess,
      failureReason,
      checkedAt: new Date(),
    });

    if (isSuccess) {
      target.verificationStatus = VerificationStatus.VERIFIED;
      target.verifiedAt = new Date();
      await target.save();
    } else {
      target.verificationStatus = VerificationStatus.FAILED;
      await target.save();
    }

    return {
      isVerified: isSuccess,
      targetId: target.id,
      method: dto.method,
      message: isSuccess
        ? 'Domain ownership successfully verified'
        : `Domain verification failed: ${failureReason}`,
      failureReason,
    };
  }

  private async checkDnsTxtRecord(domain: string, token: string): Promise<boolean> {
    try {
      const records = await dns.resolveTxt(domain);
      const flattened = records.flat().join(' ');
      return flattened.includes(token);
    } catch {
      return false;
    }
  }

  private async checkHtmlMetaTag(url: string, token: string): Promise<boolean> {
    try {
      const response = await axios.get(url, { timeout: 5000, headers: { 'User-Agent': 'SystemAudit-Verifier/1.0' } });
      const html = String(response.data);
      return (
        html.includes(`name="systemaudit-verification" content="${token}"`) ||
        html.includes(`content="${token}" name="systemaudit-verification"`) ||
        html.includes(token)
      );
    } catch {
      return false;
    }
  }

  private async checkHttpChallengeFile(origin: string, token: string): Promise<boolean> {
    try {
      const challengeUrl = `${origin}/${PROJECT_SERVICE_CONSTANTS.VERIFICATION_CHALLENGE_FILE}`;
      const response = await axios.get(challengeUrl, { timeout: 5000, headers: { 'User-Agent': 'SystemAudit-Verifier/1.0' } });
      const body = String(response.data).trim();
      return body.includes(token);
    } catch {
      return false;
    }
  }
}
