/**
 * @file scan.controller.ts
 * @description API endpoints for initiating and querying vulnerability scans.
 */

import { Controller, Post, Get, Body, Param, Headers } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiHeader } from '@nestjs/swagger';
import { ScanService } from './scan.service';
import { CreateScanDto } from './dto/create-scan.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Scans')
@Controller('scans')
export class ScanController {
  constructor(private readonly scanService: ScanService) {}

  @Post()
  @ApiOperation({ summary: 'Initiate a new SAST/DAST/SCA security scan' })
  @ApiHeader({ name: 'X-Tenant-ID', required: false, description: 'Tenant identifier' })
  @ApiStandardResponses({ status: 201, description: 'Scan initiated successfully', type: CreateScanDto })
  async initiateScan(
    @Body() dto: CreateScanDto,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    const scan = await this.scanService.initiateScan(dto, tenantId);
    return { data: scan };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get scan result and findings by Scan ID' })
  @ApiStandardResponses({ status: 200, description: 'Scan result details' })
  async getScanResult(@Param('id') id: string) {
    const scan = await this.scanService.getScanResult(id);
    return { data: scan };
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'List all scans for a specific project' })
  @ApiStandardResponses({ status: 200, description: 'Project scan list', isArray: true })
  async listProjectScans(@Param('projectId') projectId: string) {
    const scans = await this.scanService.listScansByProject(projectId);
    return { data: scans };
  }
}
