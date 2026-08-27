/**
 * @file components/landing/hero-section.tsx
 * @description Motion-heavy full-screen Hero section with animated Infrastructure Intelligence node visualization & scroll-triggered audit scan state.
 */

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, ArrowRight, Play, Server, Database, Cloud, Lock, Cpu, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';

interface HeroSectionProps {
  onOpenAuditModal: () => void;
}

interface NodeItem {
  id: string;
  label: string;
  type: 'cloud' | 'api' | 'db' | 'cicd' | 'auth' | 'sec';
  x: number; // percentage
  y: number; // percentage
  status: 'critical' | 'warning' | 'scanning' | 'verified';
}

export function HeroSection({ onOpenAuditModal }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scanStep, setScanStep] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Scroll progress for hero scroll interaction
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-based dynamic transforms
  const headlineScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.4]);
  const visualizerScale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1.05]);
  const visualizerY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  // Live progressive scanning loop simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanStep((prev) => (prev + 1) % 6);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  // Status labels based on current scan step
  const statusLabels = [
    { label: 'SCANNING INFRASTRUCTURE', color: '#38bdf8', icon: Activity },
    { label: 'IDENTIFIED 184 ASSETS', color: '#06b6d4', icon: Cpu },
    { label: 'RISK DETECTED: 3 CVEs', color: '#ef4444', icon: AlertTriangle },
    { label: 'APPLYING ZERO-TRUST POLICIES', color: '#f59e0b', icon: Lock },
    { label: 'CONTROL VERIFIED 100%', color: '#00ff66', icon: Shield },
    { label: 'READY TO SHIP', color: '#00ff66', icon: CheckCircle2 },
  ];

  const currentStatus = statusLabels[scanStep];

  // Interconnected Nodes Data
  const nodes: NodeItem[] = [
    { id: 'aws-us-east', label: 'AWS Cloud VPC', type: 'cloud', x: 20, y: 25, status: scanStep >= 4 ? 'verified' : 'warning' },
    { id: 'api-gateway', label: 'API Gateway', type: 'api', x: 50, y: 20, status: scanStep >= 4 ? 'verified' : 'critical' },
    { id: 'postgres-db', label: 'Primary PostgreSQL', type: 'db', x: 80, y: 30, status: scanStep >= 4 ? 'verified' : 'scanning' },
    { id: 'github-actions', label: 'CI/CD Pipeline', type: 'cicd', x: 25, y: 70, status: scanStep >= 4 ? 'verified' : 'critical' },
    { id: 'iam-auth', label: 'IAM Auth Service', type: 'auth', x: 55, y: 75, status: scanStep >= 4 ? 'verified' : 'warning' },
    { id: 'k8s-cluster', label: 'Kubernetes Cluster', type: 'sec', x: 82, y: 68, status: scanStep >= 4 ? 'verified' : 'verified' },
  ];

  // Connections between nodes (SVG lines)
  const connections = [
    { from: 'aws-us-east', to: 'api-gateway' },
    { from: 'api-gateway', to: 'postgres-db' },
    { from: 'api-gateway', to: 'iam-auth' },
    { from: 'github-actions', to: 'aws-us-east' },
    { from: 'iam-auth', to: 'k8s-cluster' },
    { from: 'k8s-cluster', to: 'postgres-db' },
  ];

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '80px',
        display: 'flex',
        alignItems: 'center',
        background: '#050608',
        overflow: 'hidden',
      }}
      className="bg-cyber-grid radial-spotlight"
    >
      {/* Background glowing particles & ambient light */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: scanStep >= 4 ? 'radial-gradient(circle, rgba(0, 255, 102, 0.12) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(239, 68, 68, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
          transition: 'background 800ms ease',
        }}
      />

      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center',
        }}
        className="lg:grid-cols-12"
      >
        {/* Left Headline & CTAs (5 columns on large screens) */}
        <motion.div
          style={{
            scale: headlineScale,
            opacity: headlineOpacity,
          }}
          className="lg:col-span-6"
        >
          {/* Status Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              background: 'rgba(0, 255, 102, 0.08)',
              border: '1px solid rgba(0, 255, 102, 0.25)',
              marginBottom: '28px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: currentStatus.color,
                boxShadow: `0 0 10px ${currentStatus.color}`,
              }}
              className="pulse-lime"
            />
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: currentStatus.color,
                letterSpacing: '0.05em',
              }}
            >
              [ SYSTEM STACK: {currentStatus.label} ]
            </span>
          </div>

          {/* Headline: SECURE. AUDIT. SHIP. */}
          <h1
            style={{
              fontSize: 'clamp(2.75rem, 6vw, 4.75rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              marginBottom: '24px',
            }}
          >
            SECURE.<br />
            <span
              style={{
                background: 'linear-gradient(135deg, #00ff66, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              AUDIT.
            </span><br />
            SHIP.
          </h1>

          {/* Supporting text */}
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              lineHeight: 1.6,
              maxWidth: '540px',
              marginBottom: '36px',
            }}
          >
            Security, compliance, DevOps audits and technical project onboarding — engineered for engineering leaders and teams that cannot afford blind spots.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0, 255, 102, 0.5)' }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenAuditModal}
              style={{
                padding: '16px 32px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #00ff66, #00d654)',
                color: '#050608',
                fontWeight: 800,
                fontSize: '1rem',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 0 25px rgba(0, 255, 102, 0.35)',
              }}
            >
              Start an Audit <ArrowRight size={18} />
            </motion.button>

            <a
              href="#journey"
              style={{
                padding: '16px 28px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '1rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.4)';
                e.currentTarget.style.color = '#00ff66';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              Explore Our Process <Play size={15} fill="currentColor" />
            </a>
          </div>

          {/* Quick Metrics */}
          <div
            style={{
              display: 'flex',
              gap: '32px',
              marginTop: '48px',
              paddingTop: '24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#00ff66' }}>100%</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Non-Invasive Audit</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#38bdf8' }}>7-Day</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Project Onboarding</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#8b5cf6' }}>Zero</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Source Code Upload</div>
            </div>
          </div>
        </motion.div>

        {/* Right Infrastructure Visualizer (6 columns on large screens) */}
        <motion.div
          style={{
            scale: visualizerScale,
            y: visualizerY,
          }}
          className="lg:col-span-6"
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              minHeight: '440px',
              borderRadius: '20px',
              background: 'rgba(10, 13, 20, 0.8)',
              border: scanStep >= 4 ? '1px solid rgba(0, 255, 102, 0.4)' : '1px solid rgba(239, 68, 68, 0.3)',
              boxShadow: scanStep >= 4 ? '0 0 35px rgba(0, 255, 102, 0.15)' : '0 0 35px rgba(239, 68, 68, 0.15)',
              backdropFilter: 'blur(20px)',
              padding: '24px',
              overflow: 'hidden',
              transition: 'border 600ms ease, box-shadow 600ms ease',
            }}
          >
            {/* Window Header Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px',
                paddingBottom: '12px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00ff66' }} />
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                    color: '#64748b',
                    marginLeft: '8px',
                  }}
                >
                  systemaudit // telemetry-graph-v4
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.75rem',
                  color: scanStep >= 4 ? '#00ff66' : '#ef4444',
                  fontWeight: 700,
                }}
              >
                {scanStep >= 4 ? 'STATE: VERIFIED CLEAN' : 'STATE: AUDIT IN PROGRESS'}
              </span>
            </div>

            {/* SVG Network Connections Layer */}
            <svg
              style={{
                position: 'absolute',
                top: '60px',
                left: 0,
                width: '100%',
                height: 'calc(100% - 100px)',
                pointerEvents: 'none',
              }}
            >
              {connections.map((conn, idx) => {
                const fromNode = nodes.find((n) => n.id === conn.from);
                const toNode = nodes.find((n) => n.id === conn.to);
                if (!fromNode || !toNode) return null;

                const isOk = scanStep >= 4;
                const lineColor = isOk ? '#00ff66' : idx % 2 === 0 ? '#ef4444' : '#06b6d4';

                return (
                  <g key={`${conn.from}-${conn.to}`}>
                    <line
                      x1={`${fromNode.x}%`}
                      y1={`${fromNode.y}%`}
                      x2={`${toNode.x}%`}
                      y2={`${toNode.y}%`}
                      stroke={lineColor}
                      strokeWidth={1.5}
                      strokeOpacity={0.4}
                      strokeDasharray="4 4"
                    />
                    {/* Animated Travelling Data Packet */}
                    <circle r="3" fill={lineColor}>
                      <animateMotion
                        path={`M ${fromNode.x * 4} ${fromNode.y * 3} L ${toNode.x * 4} ${toNode.y * 3}`}
                        dur={`${2 + idx * 0.5}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                );
              })}
            </svg>

            {/* Node Items Overlay */}
            <div style={{ position: 'relative', width: '100%', height: '340px' }}>
              {nodes.map((node) => {
                const isClean = scanStep >= 4 || node.status === 'verified';
                const nodeColor = isClean ? '#00ff66' : node.status === 'critical' ? '#ef4444' : '#f59e0b';

                return (
                  <motion.div
                    key={node.id}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{
                      position: 'absolute',
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: 'translate(-50%, -50%)',
                      zIndex: hoveredNode === node.id ? 20 : 10,
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        background: 'rgba(15, 23, 42, 0.9)',
                        border: `1px solid ${nodeColor}`,
                        boxShadow: `0 0 15px ${nodeColor}40`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 300ms ease',
                      }}
                    >
                      {node.type === 'cloud' && <Cloud size={16} color={nodeColor} />}
                      {node.type === 'api' && <Cpu size={16} color={nodeColor} />}
                      {node.type === 'db' && <Database size={16} color={nodeColor} />}
                      {node.type === 'cicd' && <Server size={16} color={nodeColor} />}
                      {node.type === 'auth' && <Lock size={16} color={nodeColor} />}
                      {node.type === 'sec' && <Shield size={16} color={nodeColor} />}

                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            color: '#ffffff',
                            lineHeight: 1.1,
                          }}
                        >
                          {node.label}
                        </span>
                        <span
                          style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '0.625rem',
                            color: nodeColor,
                          }}
                        >
                          {isClean ? '[ VERIFIED ]' : '[ AUDIT FINDING ]'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Live Scan Telemetry Console */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(5, 6, 8, 0.9)',
                borderRadius: '8px',
                padding: '10px 14px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={14} color="#00ff66" />
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                    color: '#38bdf8',
                  }}
                >
                  LIVE DISCOVERY: {scanStep * 32 + 24} Nodes Assessed
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.75rem',
                  color: scanStep >= 4 ? '#00ff66' : '#f59e0b',
                  fontWeight: 700,
                }}
              >
                {scanStep >= 4 ? '100% COMPLIANT' : `STEP 0${scanStep + 1} / 06`}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
