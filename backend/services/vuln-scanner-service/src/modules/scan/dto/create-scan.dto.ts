/**
 * @file dto/create-scan.dto.ts
 * @description DTO for initiating security audit scans.
 */

import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum ScanType {
  SAST = 'SAST',
  DAST = 'DAST',
  SCA = 'SCA',
  FULL = 'FULL',
}

export class CreateScanDto {
  @ApiProperty({ description: 'Target Project ID' })
  @IsString()
  @IsNotEmpty()
  projectId!: string;

  @ApiProperty({ description: 'Target URL or Repository URL' })
  @IsString()
  @IsNotEmpty()
  targetUrl!: string;

  @ApiProperty({ enum: ScanType, default: ScanType.FULL })
  @IsEnum(ScanType)
  scanType!: ScanType;

  @ApiPropertyOptional({ description: 'Optional Git Branch' })
  @IsString()
  @IsOptional()
  branch?: string;
}
