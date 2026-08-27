import { IsUUID, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CheckPermissionDto {
  @ApiProperty({ description: 'User ID requesting action' })
  @IsUUID('4')
  @IsNotEmpty()
  userId!: string;

  @ApiProperty({ description: 'Organization ID target' })
  @IsUUID('4')
  @IsNotEmpty()
  orgId!: string;

  @ApiProperty({ description: 'Target resource', example: 'project' })
  @IsString()
  @IsNotEmpty()
  resource!: string;

  @ApiProperty({ description: 'Target action', example: 'create' })
  @IsString()
  @IsNotEmpty()
  action!: string;
}
