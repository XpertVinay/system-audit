import { IsString, IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProjectDto {
  @ApiPropertyOptional({ description: 'Project Name' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: 'Project Description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Environment', enum: ['dev', 'uat', 'staging', 'prod'] })
  @IsOptional()
  @IsEnum(['dev', 'uat', 'staging', 'prod'])
  environment?: 'dev' | 'uat' | 'staging' | 'prod';

  @ApiPropertyOptional({ description: 'Is project active' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
