/**
 * @module modules/analytics/interfaces/analytics-service.interface
 * @description Interface for the analytics service — Dependency Inversion principle.
 */

import { ILossMetricsSummary } from '@systemaudit/shared-types';

export interface IAnalyticsService {
  /**
   * Calculates combined loss impact including financial, security, and customer churn metrics.
   * @param timeframe - Range filter ('3M' | '6M' | '12M' | 'YTD')
   */
  getLossMetrics(timeframe?: string): Promise<ILossMetricsSummary>;
}

export const ANALYTICS_SERVICE_TOKEN = Symbol('IAnalyticsService');
