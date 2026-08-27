/**
 * @module modules/analytics/analytics.controller
 * @description REST controller serving analytics and loss impact metrics.
 *
 * API: /api/v1/analytics/loss-metrics per R-014 envelope rule.
 */

import { Controller, Get, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { IApiResponse, ILossMetricsSummary } from '@systemaudit/shared-types';
import { ApiStandardResponses } from '@systemaudit/shared-utils';
import { AnalyticsService } from './analytics.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  /**
   * Retrieves combined loss impact metrics including customer loss, revenue loss, and risk exposure.
   */
  @Public()
  @Get('loss-metrics')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get combined loss impact and customer churn analytics' })
  @ApiQuery({ name: 'timeframe', required: false, enum: ['3M', '6M', '12M', 'YTD'] })
  @ApiStandardResponses({ status: 200, description: 'Returns combined loss metrics dataset' })
  async getLossMetrics(
    @Query('timeframe') timeframe?: string,
  ): Promise<IApiResponse<ILossMetricsSummary>> {
    const data = await this.analyticsService.getLossMetrics(timeframe);
    return { data };
  }
}
