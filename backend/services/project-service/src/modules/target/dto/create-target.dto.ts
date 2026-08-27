import { IsString, IsNotEmpty, IsEnum, IsUUID, IsOptional, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TargetType } from '@systemaudit/shared-types';

export class CreateTargetDto {
  @ApiProperty({ description: 'Project ID' })
  @IsUUID('4')
  @IsNotEmpty()
  projectId!: string;

  @ApiProperty({ description: 'Organization ID' })
  @IsUUID('4')
  @IsNotEmpty()
  orgId!: string;

  @ApiProperty({ description: 'Target Type', enum: TargetType })
  @IsEnum(TargetType)
  @IsNotEmpty()
  targetType!: TargetType;

  @ApiPropertyOptional({ description: 'Target Web URL (Required for WEB_APP)', example: 'https://staging.mycompany.com' })
  @IsOptional()
  @IsUrl()
  targetUrl?: string;

  @ApiPropertyOptional({ description: 'Binary Hash (SHA-256) for mobile targets' })
  @IsOptional()
  @IsString()
  binaryHash?: string;
}
