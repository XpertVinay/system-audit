/**
 * @file app/(dashboard)/settings/page.tsx
 * @description Security Engine & System Audit Settings Page.
 */

'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Bell,
  Key,
  Sliders,
  Save,
  Check,
  Zap,
} from 'lucide-react';

export default function SettingsPage() {
  const [isSaved, setIsSaved] = useState(false);

  // Form states
  const [autoScanEnabled, setAutoScanEnabled] = useState(true);
  const [scanFrequency, setScanFrequency] = useState('daily');
  const [failOnCritical, setFailOnCritical] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackWebhook, setSlackWebhook] = useState('https://hooks.slack.com/services/T00/B00/XXXX');

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Engine Settings</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            Configure security audit engine thresholds, CI/CD integrations, and notification channels.
          </p>
        </div>
        <Button onClick={handleSave}>
          {isSaved ? (
            <>
              <Check size={16} style={{ marginRight: '8px' }} /> Saved Successfully
            </>
          ) : (
            <>
              <Save size={16} style={{ marginRight: '8px' }} /> Save Changes
            </>
          )}
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Automated Scan Settings */}
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.1)' }}>
                <Sliders size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Automated Audit Schedule</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Background scanner behavior</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.875rem' }}>Enable Background Auto-Scanning</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Periodically analyze linked git repositories</p>
              </div>
              <input
                type="checkbox"
                checked={autoScanEnabled}
                onChange={(e) => setAutoScanEnabled(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Scan Frequency</label>
              <select
                value={scanFrequency}
                onChange={(e) => setScanFrequency(e.target.value)}
                style={{
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: '0.875rem',
                  outline: 'none',
                }}
              >
                <option value="hourly">Every Hour</option>
                <option value="daily">Daily Scan</option>
                <option value="weekly">Weekly Deep Audit</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.875rem' }}>Fail CI Pipeline on Critical Vulnerability</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Return exit code 1 when Critical severity detected</p>
              </div>
              <input
                type="checkbox"
                checked={failOnCritical}
                onChange={(e) => setFailOnCritical(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
            </div>
          </div>
        </Card>

        {/* Notifications & Alerts */}
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(234, 179, 8, 0.1)' }}>
                <Bell size={20} color="#eab308" />
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Notifications & Alerts</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Security breach alert delivery</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.875rem' }}>Email Digest Alerts</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Receive security digest email for new findings</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Slack Webhook URL</label>
              <input
                type="text"
                value={slackWebhook}
                onChange={(e) => setSlackWebhook(e.target.value)}
                style={{
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: '0.875rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        </Card>

        {/* API Tokens & Integrations */}
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(124, 58, 237, 0.1)' }}>
                <Key size={20} color="#7c3aed" />
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>CI/CD API Keys</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Tokens for GitHub Actions & CLI integration</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '0.875rem', fontFamily: 'monospace' }}>sa_live_key_98a7f2...</strong>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Created 2 weeks ago • Full Scan Permissions</span>
                </div>
                <Button variant="secondary" size="sm">Revoke</Button>
              </div>

              <Button variant="outline" size="sm" style={{ marginTop: '8px' }}>
                <Zap size={14} style={{ marginRight: '6px' }} /> Generate New API Key
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
