import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { VerificationMethod } from '@systemaudit/shared-types';

export class VerifyTargetDto {
  @ApiProperty({ description: 'Organization ID' })
  @IsUUID('4')
  @IsNotEmpty()
  orgId!: string;

  @ApiProperty({ description: 'Verification Method to test', enum: VerificationMethod })
  @IsEnum(VerificationMethod)
  @IsNotEmpty()
  method!: VerificationMethod;
}
