/**
 * @module constants/analytics
 * @description Constants for analytics and loss calculation engine (R-006).
 *
 * Purpose: Centralize all analytics thresholds, default coefficients, and category mapping.
 */

export const ANALYTICS_CONSTANTS = {
  DEFAULT_TIMEFRAME: '6M' as const,

  TIMEFRAMES: ['3M', '6M', '12M', 'YTD'] as const,

  CATEGORIES: {
    SECURITY: 'Security & OWASP Vulnerabilities',
    LATENCY: 'Latency Spikes & CWV Failures',
    DOWNTIME: 'Server Downtime & Outages',
    DEPENDENCIES: 'Vulnerable & Outdated Dependencies',
  } as const,

  SEVERITY_WEIGHTS: {
    CRITICAL: 1.0,
    HIGH: 0.6,
    MEDIUM: 0.3,
    LOW: 0.1,
  } as const,
} as const;
