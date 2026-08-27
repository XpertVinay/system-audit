import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsUUID } from 'class-validator';

export class CreateOrgDto {
  @ApiProperty({ description: 'Organization Display Name', example: 'Acme Corporation' })
  @IsString()
  @IsNotEmpty()
  readonly name!: string;

  @ApiProperty({ description: 'Unique organization URL slug', example: 'acme-corp' })
  @IsString()
  @IsNotEmpty()
  readonly slug!: string;

  @ApiProperty({ description: 'Owner User ID', example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID('4')
  @IsNotEmpty()
  readonly ownerId!: string;
}

export class InviteMemberDto {
  @ApiProperty({ description: 'Target member email address', example: 'engineer@acme.com' })
  @IsEmail()
  @IsNotEmpty()
  readonly email!: string;

  @ApiProperty({ description: 'Assigned organization role', example: 'ADMIN' })
  @IsString()
  @IsNotEmpty()
  readonly role!: string;
}

export class AcceptInvitationDto {
  @ApiProperty({ description: 'Invitation token received via email', example: 'secure_invitation_token_123' })
  @IsString()
  @IsNotEmpty()
  readonly token!: string;
}
