/**
 * @module analytics.types
 * @description Analytics and Loss Impact metric interfaces shared across backend and frontend.
 *
 * Purpose: Provide contracts for combined financial, security, and customer loss metrics.
 */

/**
 * Metric point in historical loss time-series.
 */
export interface ILossTrendPoint {
  readonly timestamp: string;
  readonly month: string;
  readonly customerLoss: number;
  readonly financialLossUsd: number;
  readonly riskExposureUsd: number;
  readonly seoTrafficLossPercent: number;
  readonly recoveredValueUsd: number;
}

/**
 * Category breakdown of loss root causes.
 */
export interface ILossCategoryBreakdown {
  readonly id: string;
  readonly category: string;
  readonly customerLoss: number;
  readonly financialLossUsd: number;
  readonly percentage: number;
  readonly severityLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
}

/**
 * Combined Loss Impact summary and time-series dataset.
 */
export interface ILossMetricsSummary {
  readonly timeframe: '3M' | '6M' | '12M' | 'YTD';
  readonly totalCustomerLoss: number;
  readonly customerLossTrendPercentage: number; // e.g. -14.2% change vs previous period
  readonly totalFinancialLossUsd: number;
  readonly financialLossTrendPercentage: number;
  readonly potentialRiskExposureUsd: number;
  readonly seoTrafficLossPercent: number;
  readonly totalRecoveredValueUsd: number;
  readonly historicalTrend: ReadonlyArray<ILossTrendPoint>;
  readonly categoryBreakdown: ReadonlyArray<ILossCategoryBreakdown>;
  readonly keyFindings: ReadonlyArray<{
    readonly title: string;
    readonly impact: string;
    readonly customerLossImpact: number;
    readonly financialLossImpactUsd: number;
    readonly recommendation: string;
  }>;
}
