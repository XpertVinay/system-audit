import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsObject } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ description: 'User job title', example: 'Senior Security Engineer' })
  @IsOptional()
  @IsString()
  readonly jobTitle?: string;

  @ApiPropertyOptional({ description: 'Department or unit name', example: 'DevSecOps' })
  @IsOptional()
  @IsString()
  readonly department?: string;

  @ApiPropertyOptional({ description: 'Preferred locale string', example: 'en_US' })
  @IsOptional()
  @IsString()
  readonly preferredLocale?: string;

  @ApiPropertyOptional({ description: 'Timezone identifier', example: 'UTC' })
  @IsOptional()
  @IsString()
  readonly timezone?: string;

  @ApiPropertyOptional({ description: 'Notification preference flags', example: { emailNotifications: true, securityAlerts: true } })
  @IsOptional()
  @IsObject()
  readonly notificationPreferences?: object;
}
