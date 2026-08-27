/**
 * @file scan.service.ts
 * @description Core vulnerability scanner engine for SAST, DAST, and SCA analysis.
 */

import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateScanDto, ScanType } from './dto/create-scan.dto';
import { v4 as uuidv4 } from 'uuid';

export interface Finding {
  id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  category: string;
  cvssScore: number;
  cveId?: string;
  description: string;
  remediation: string;
  location: string;
  scannerType: 'SAST' | 'DAST' | 'SCA';
}

export interface ScanJob {
  id: string;
  projectId: string;
  targetUrl: string;
  scanType: ScanType;
  branch?: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  startedAt: string;
  completedAt?: string;
  findings: Finding[];
  metrics: {
    criticalCount: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
  };
}

@Injectable()
export class ScanService {
  private readonly logger = new Logger(ScanService.name);
  private readonly scans = new Map<string, ScanJob>();

  async initiateScan(dto: CreateScanDto, tenantId?: string): Promise<ScanJob> {
    const scanId = `scan-${uuidv4().slice(0, 8)}`;
    this.logger.log(`Initiating ${dto.scanType} scan [${scanId}] for tenant: ${tenantId ?? 'default'}`);

    // Mock initial scan findings generator conforming to OWASP Web Top 10 (2025)
    const mockFindings: Finding[] = [
      {
        id: `vuln-${uuidv4().slice(0, 6)}`,
        title: 'Broken Access Control — Missing JWT Tenant Verification',
        severity: 'CRITICAL',
        category: 'A01:2025-Broken Access Control',
        cvssScore: 9.1,
        description: 'Endpoint fails to validate tenant claim in JWT header.',
        remediation: 'Apply TenantContextInterceptor to validate org_id on all routes.',
        location: '/api/v1/projects/details',
        scannerType: 'SAST',
      },
      {
        id: `vuln-${uuidv4().slice(0, 6)}`,
        title: 'Cross-Site Scripting (Reflected XSS)',
        severity: 'HIGH',
        category: 'A03:2025-Injection',
        cvssScore: 7.5,
        description: 'User input in URL parameter is echoed without sanitization.',
        remediation: 'Sanitize URL parameters using DOMPurify or NestJS ValidationPipe.',
        location: '/api/v1/search?q=',
        scannerType: 'DAST',
      },
      {
        id: `vuln-${uuidv4().slice(0, 6)}`,
        title: 'Outdated Package — Vulnerable Axios Version',
        severity: 'MEDIUM',
        category: 'A06:2025-Vulnerable & Outdated Components',
        cvssScore: 5.3,
        cveId: 'CVE-2024-39338',
        description: 'Axios version contains SSRF vulnerability in redirect handling.',
        remediation: 'Upgrade axios to version ^1.7.4 or later.',
        location: 'package.json: axios@1.6.0',
        scannerType: 'SCA',
      },
    ];

    const metrics = {
      criticalCount: mockFindings.filter((f) => f.severity === 'CRITICAL').length,
      highCount: mockFindings.filter((f) => f.severity === 'HIGH').length,
      mediumCount: mockFindings.filter((f) => f.severity === 'MEDIUM').length,
      lowCount: mockFindings.filter((f) => f.severity === 'LOW').length,
    };

    const scanJob: ScanJob = {
      id: scanId,
      projectId: dto.projectId,
      targetUrl: dto.targetUrl,
      scanType: dto.scanType,
      branch: dto.branch ?? 'main',
      status: 'COMPLETED',
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      findings: mockFindings,
      metrics,
    };

    this.scans.set(scanId, scanJob);
    return scanJob;
  }

  async getScanResult(scanId: string): Promise<ScanJob> {
    const scan = this.scans.get(scanId);
    if (!scan) {
      throw new NotFoundException(`Scan with ID ${scanId} not found`);
    }
    return scan;
  }

  async listScansByProject(projectId: string): Promise<ScanJob[]> {
    return Array.from(this.scans.values()).filter((s) => s.projectId === projectId);
  }
}
