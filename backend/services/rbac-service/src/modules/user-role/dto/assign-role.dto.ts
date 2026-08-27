import { IsUUID, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AssignRoleDto {
  @ApiProperty({ description: 'User ID' })
  @IsUUID('4')
  @IsNotEmpty()
  userId!: string;

  @ApiProperty({ description: 'Organization ID' })
  @IsUUID('4')
  @IsNotEmpty()
  orgId!: string;

  @ApiProperty({ description: 'Role ID to assign' })
  @IsUUID('4')
  @IsNotEmpty()
  roleId!: string;
}
