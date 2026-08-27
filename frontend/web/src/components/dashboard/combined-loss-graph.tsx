/**
 * @file components/dashboard/combined-loss-graph.tsx
 * @description Interactive visual graph component displaying combined financial loss & customer churn metrics.
 *
 * Design Aesthetics: Glassmorphism dark mode with vibrant ambient gradients, responsive SVG chart,
 * Framer Motion micro-animations, interactive timeframe controls, and root cause node breakdown.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  TrendingDown,
  DollarSign,
  ShieldAlert,
  Search,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { ILossMetricsSummary, ILossTrendPoint } from '@systemaudit/shared-types';
import { apiClient } from '@/lib/api/api-client';

export function CombinedLossGraph() {
  const [timeframe, setTimeframe] = useState<'3M' | '6M' | '12M' | 'YTD'>('6M');
  const [metrics, setMetrics] = useState<ILossMetricsSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hoveredPoint, setHoveredPoint] = useState<ILossTrendPoint | null>(null);
  const [activeTab, setActiveTab] = useState<'trend' | 'breakdown' | 'findings'>('trend');

  useEffect(() => {
    async function fetchLossMetrics() {
      setIsLoading(true);
      try {
        const response = await apiClient.get<{ data: ILossMetricsSummary }>(
          `/api/v1/analytics/loss-metrics?timeframe=${timeframe}`,
        );
        setMetrics(response.data.data);
      } catch (err) {
        console.error('Failed to fetch analytics metrics:', err);
      } finally {
        setIsLoading(false);
      }
    }

    void fetchLossMetrics();
  }, [timeframe]);

  if (isLoading || !metrics) {
    return (
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '380px',
          gap: '16px',
        }}
      >
        <RefreshCw className="animate-spin" size={32} color="#3b82f6" />
        <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Loading combined loss impact graph...</p>
      </div>
    );
  }

  // Calculate maximum values for SVG chart scaling
  const maxCustomerLoss = Math.max(...metrics.historicalTrend.map((p) => p.customerLoss), 1);
  const maxFinancialLoss = Math.max(
    ...metrics.historicalTrend.map((p) => Math.max(p.financialLossUsd, p.recoveredValueUsd)),
    1,
  );

  const chartHeight = 220;
  const chartWidth = 720;
  const paddingX = 40;

  // Generate SVG coordinates for Customer Loss (Line 1) and Financial Loss (Area 2)
  const trendPoints = metrics.historicalTrend;
  const stepX = (chartWidth - paddingX * 2) / Math.max(trendPoints.length - 1, 1);

  const customerPoints = trendPoints.map((p, i) => {
    const x = paddingX + i * stepX;
    const y = chartHeight - (p.customerLoss / maxCustomerLoss) * (chartHeight - 40) - 20;
    return { x, y, point: p };
  });

  const financialPoints = trendPoints.map((p, i) => {
    const x = paddingX + i * stepX;
    const y = chartHeight - (p.financialLossUsd / maxFinancialLoss) * (chartHeight - 40) - 20;
    return { x, y, point: p };
  });

  const recoveredPoints = trendPoints.map((p, i) => {
    const x = paddingX + i * stepX;
    const y = chartHeight - (p.recoveredValueUsd / maxFinancialLoss) * (chartHeight - 40) - 20;
    return { x, y, point: p };
  });

  const customerPath = customerPoints.reduce(
    (acc, pt, idx) => (idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`),
    '',
  );

  const financialPath = financialPoints.reduce(
    (acc, pt, idx) => (idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`),
    '',
  );

  const financialArea = `${financialPath} L ${financialPoints[financialPoints.length - 1].x} ${chartHeight} L ${financialPoints[0].x} ${chartHeight} Z`;

  const recoveredPath = recoveredPoints.reduce(
    (acc, pt, idx) => (idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`),
    '',
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* ── Metric Summary Cards Grid ────────────────── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
        }}
      >
        {/* Card 1: Customer Loss */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            borderRadius: '16px',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>
                Customer Loss (Churned)
              </span>
              <h3
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                  marginTop: '4px',
                }}
              >
                {metrics.totalCustomerLoss.toLocaleString()} Users
              </h3>
            </div>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(239, 68, 68, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Users size={20} color="#ef4444" />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              fontSize: '0.8125rem',
              color: '#10b981',
            }}
          >
            <ArrowDownRight size={16} />
            <span style={{ fontWeight: 600 }}>{metrics.customerLossTrendPercentage}%</span>
            <span style={{ color: '#64748b' }}>vs prior period</span>
          </div>
        </motion.div>

        {/* Card 2: Financial Loss */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          style={{
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(168, 85, 247, 0.25)',
            borderRadius: '16px',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>
                Direct Revenue Loss
              </span>
              <h3
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                  marginTop: '4px',
                }}
              >
                ${metrics.totalFinancialLossUsd.toLocaleString()}
              </h3>
            </div>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(168, 85, 247, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <DollarSign size={20} color="#a855f7" />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              fontSize: '0.8125rem',
              color: '#10b981',
            }}
          >
            <ArrowDownRight size={16} />
            <span style={{ fontWeight: 600 }}>{metrics.financialLossTrendPercentage}%</span>
            <span style={{ color: '#64748b' }}>loss reduction</span>
          </div>
        </motion.div>

        {/* Card 3: Recovered Value */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: '16px',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>
                Value Recovered Post-Fix
              </span>
              <h3
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: '#10b981',
                  marginTop: '4px',
                }}
              >
                +${metrics.totalRecoveredValueUsd.toLocaleString()}
              </h3>
            </div>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CheckCircle2 size={20} color="#10b981" />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              fontSize: '0.8125rem',
              color: '#38bdf8',
            }}
          >
            <ArrowUpRight size={16} />
            <span style={{ fontWeight: 600 }}>Audit ROI 4.8x</span>
          </div>
        </motion.div>

        {/* Card 4: Unpatched Risk Exposure */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          style={{
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: '16px',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>
                Unpatched Risk Exposure
              </span>
              <h3
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: '#f59e0b',
                  marginTop: '4px',
                }}
              >
                ${metrics.potentialRiskExposureUsd.toLocaleString()}
              </h3>
            </div>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(245, 158, 11, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldAlert size={20} color="#f59e0b" />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              fontSize: '0.8125rem',
              color: '#94a3b8',
            }}
          >
            <span>SEO Traffic Penalty: </span>
            <span style={{ color: '#ef4444', fontWeight: 600 }}>
              -{metrics.seoTrafficLossPercent}%
            </span>
          </div>
        </motion.div>
      </div>

      {/* ── Main Combined Graph & Tab Section ────────────────── */}
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '20px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Header Controls & Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>
              Combined Loss & Customer Churn Impact Graph
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '2px' }}>
              Tracking what your organization lost across Customer Churn, Downtime, and Security Vulnerabilities vs Audit Recovered Value.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* View Tab Buttons */}
            <div
              style={{
                display: 'flex',
                background: 'rgba(30, 41, 59, 0.8)',
                padding: '4px',
                borderRadius: '10px',
                gap: '4px',
              }}
            >
              {(['trend', 'breakdown', 'findings'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                    background: activeTab === tab ? '#3b82f6' : 'transparent',
                    color: activeTab === tab ? '#ffffff' : '#94a3b8',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab === 'trend' ? 'Timeline Graph' : tab === 'breakdown' ? 'Root Cause Breakdown' : 'Remediation Log'}
                </button>
              ))}
            </div>

            {/* Timeframe Selector Pills */}
            <div
              style={{
                display: 'flex',
                background: 'rgba(30, 41, 59, 0.8)',
                padding: '4px',
                borderRadius: '10px',
                gap: '4px',
              }}
            >
              {(['3M', '6M', '12M', 'YTD'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                    background: timeframe === t ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                    color: timeframe === t ? '#f8fafc' : '#64748b',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab 1: Interactive SVG Graph */}
        {activeTab === 'trend' && (
          <div style={{ position: 'relative' }}>
            {/* Legend Indicators */}
            <div
              style={{
                display: 'flex',
                gap: '24px',
                marginBottom: '16px',
                fontSize: '0.8125rem',
                color: '#cbd5e1',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#ef4444',
                    display: 'inline-block',
                    boxShadow: '0 0 10px rgba(239, 68, 68, 0.8)',
                  }}
                />
                <span>Customer Loss (Users Churned)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#a855f7',
                    display: 'inline-block',
                  }}
                />
                <span>Direct Revenue Loss ($)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#10b981',
                    display: 'inline-block',
                  }}
                />
                <span>Recovered Value ($)</span>
              </div>
            </div>

            {/* SVG Visual Graph */}
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                style={{ width: '100%', height: 'auto', minWidth: '600px' }}
              >
                <defs>
                  <linearGradient id="financialGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
                  const y = chartHeight - pct * (chartHeight - 40) - 20;
                  return (
                    <line
                      key={idx}
                      x1={paddingX}
                      y1={y}
                      x2={chartWidth - paddingX}
                      y2={y}
                      stroke="rgba(255, 255, 255, 0.05)"
                      strokeDasharray="4 4"
                    />
                  );
                })}

                {/* Filled Financial Loss Area */}
                <path d={financialArea} fill="url(#financialGradient)" />

                {/* Financial Loss Line */}
                <path
                  d={financialPath}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Recovered Value Line */}
                <path
                  d={recoveredPath}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />

                {/* Customer Loss Line */}
                <path
                  d={customerPath}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 4px 12px rgba(239, 68, 68, 0.5))' }}
                />

                {/* Interactive Point Markers */}
                {customerPoints.map((pt, i) => (
                  <g key={i}>
                    {/* Customer Loss Node Circle */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredPoint?.month === pt.point.month ? 7 : 5}
                      fill="#ef4444"
                      stroke="#0f172a"
                      strokeWidth="2"
                      style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                      onMouseEnter={() => setHoveredPoint(pt.point)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />

                    {/* Month Label */}
                    <text
                      x={pt.x}
                      y={chartHeight - 4}
                      fill="#64748b"
                      fontSize="11"
                      fontWeight="500"
                      textAnchor="middle"
                    >
                      {pt.point.month}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Interactive Hover Tooltip */}
            <AnimatePresence>
              {hoveredPoint && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: 'rgba(15, 23, 42, 0.92)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    padding: '16px',
                    minWidth: '240px',
                    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.5)',
                    zIndex: 10,
                  }}
                >
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                    {hoveredPoint.month} Summary
                  </h4>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginTop: '10px',
                      fontSize: '0.8125rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ef4444' }}>
                      <span>Customer Loss:</span>
                      <strong style={{ fontWeight: 700 }}>{hoveredPoint.customerLoss} accounts</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a855f7' }}>
                      <span>Revenue Loss:</span>
                      <strong style={{ fontWeight: 700 }}>${hoveredPoint.financialLossUsd.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981' }}>
                      <span>Recovered Value:</span>
                      <strong style={{ fontWeight: 700 }}>+${hoveredPoint.recoveredValueUsd.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
                      <span>SEO Penalty:</span>
                      <span>-{hoveredPoint.seoTrafficLossPercent}% traffic</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Tab 2: Root Cause Category Breakdown */}
        {activeTab === 'breakdown' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {metrics.categoryBreakdown.map((cat) => (
              <div
                key={cat.id}
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background:
                          cat.severityLevel === 'CRITICAL'
                            ? 'rgba(239, 68, 68, 0.2)'
                            : cat.severityLevel === 'HIGH'
                            ? 'rgba(245, 158, 11, 0.2)'
                            : 'rgba(59, 130, 246, 0.2)',
                        color:
                          cat.severityLevel === 'CRITICAL'
                            ? '#ef4444'
                            : cat.severityLevel === 'HIGH'
                            ? '#f59e0b'
                            : '#3b82f6',
                      }}
                    >
                      {cat.severityLevel}
                    </span>
                    <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#f8fafc' }}>
                      {cat.category}
                    </h4>
                  </div>

                  <div style={{ display: 'flex', gap: '20px', fontSize: '0.875rem' }}>
                    <span style={{ color: '#ef4444', fontWeight: 600 }}>
                      {cat.customerLoss} Customers Lost
                    </span>
                    <span style={{ color: '#cbd5e1', fontWeight: 600 }}>
                      ${cat.financialLossUsd.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Progress bar graph node */}
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${cat.percentage}%`,
                      height: '100%',
                      background:
                        cat.severityLevel === 'CRITICAL'
                          ? 'linear-gradient(90deg, #ef4444, #f97316)'
                          : 'linear-gradient(90deg, #f59e0b, #eab308)',
                      borderRadius: '4px',
                      transition: 'width 0.6s ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Key Finding Remediation Log */}
        {activeTab === 'findings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {metrics.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#f8fafc' }}>
                    {finding.title}
                  </h4>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '0.8125rem' }}>
                    <span style={{ color: '#ef4444', fontWeight: 600 }}>
                      -{finding.customerLossImpact} Customers
                    </span>
                    <span style={{ color: '#a855f7', fontWeight: 600 }}>
                      -${finding.financialLossImpactUsd.toLocaleString()}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  <strong>Impact:</strong> {finding.impact}
                </p>
                <p style={{ fontSize: '0.8125rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={14} />
                  <strong>Resolution:</strong> {finding.recommendation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
