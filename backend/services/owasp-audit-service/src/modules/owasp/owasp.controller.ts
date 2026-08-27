/**
 * @file owasp.controller.ts
 * @description API Endpoints for OWASP Web (2025) and Mobile (2024) compliance evaluations.
 */

import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { OwaspService } from './owasp.service';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('OWASP Compliance')
@Controller('owasp')
export class OwaspController {
  constructor(private readonly owaspService: OwaspService) {}

  @Get('web/:targetId')
  @ApiOperation({ summary: 'Evaluate OWASP Web Top 10 (2025) compliance scorecard' })
  @ApiStandardResponses({ status: 200, description: 'OWASP Web Top 10 evaluation report' })
  async evaluateWebTarget(@Param('targetId') targetId: string) {
    const report = await this.owaspService.evaluateWebTop10(targetId);
    return { data: report };
  }

  @Get('mobile/:targetId')
  @ApiOperation({ summary: 'Evaluate OWASP Mobile Top 10 (2024) compliance scorecard' })
  @ApiStandardResponses({ status: 200, description: 'OWASP Mobile Top 10 evaluation report' })
  async evaluateMobileTarget(@Param('targetId') targetId: string) {
    const report = await this.owaspService.evaluateMobileTop10(targetId);
    return { data: report };
  }
}
