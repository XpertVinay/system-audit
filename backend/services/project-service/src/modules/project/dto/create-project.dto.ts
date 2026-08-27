import { IsString, IsNotEmpty, IsOptional, IsEnum, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ description: 'Organization ID owning this project' })
  @IsUUID('4')
  @IsNotEmpty()
  orgId!: string;

  @ApiProperty({ description: 'Project Name', example: 'Payment Portal Web App' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({ description: 'Project Description', example: 'Main customer checkout portal target' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Target deployment environment', enum: ['dev', 'uat', 'staging', 'prod'], default: 'prod' })
  @IsOptional()
  @IsEnum(['dev', 'uat', 'staging', 'prod'])
  environment?: 'dev' | 'uat' | 'staging' | 'prod';
}
