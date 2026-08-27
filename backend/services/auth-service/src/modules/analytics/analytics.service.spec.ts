/**
 * @file modules/analytics/analytics.service.spec.ts
 * @description Unit tests for AnalyticsService.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticsService } from './analytics.service';

describe('AnalyticsService', () => {
  let service: AnalyticsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AnalyticsService],
    }).compile();

    service = module.get<AnalyticsService>(AnalyticsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return loss metrics summary for default 6M timeframe', async () => {
    const result = await service.getLossMetrics('6M');

    expect(result).toBeDefined();
    expect(result.timeframe).toBe('6M');
    expect(result.totalCustomerLoss).toBeGreaterThan(0);
    expect(result.totalFinancialLossUsd).toBeGreaterThan(0);
    expect(result.historicalTrend.length).toBe(6);
    expect(result.categoryBreakdown.length).toBeGreaterThan(0);
  });

  it('should slice historical trend to 3 data points for 3M timeframe', async () => {
    const result = await service.getLossMetrics('3M');

    expect(result.timeframe).toBe('3M');
    expect(result.historicalTrend.length).toBe(3);
  });
});
