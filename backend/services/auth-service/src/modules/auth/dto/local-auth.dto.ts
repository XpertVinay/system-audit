/**
 * @module modules/auth/dto/local-auth.dto
 * @description Data Transfer Objects for Local Email/Password Registration and Login.
 */

import { IsEmail, IsString, MinLength, MaxLength, Matches, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterLocalDto {
  @ApiProperty({ example: 'user@devlupsoft.com', description: 'User email address' })
  @IsEmail({}, { message: 'Must be a valid email address' })
  email!: string;

  @ApiProperty({ example: 'SecurePassword123!', description: 'Password meeting security complexity requirements' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @MaxLength(128, { message: 'Password must be at most 128 characters' })
  @Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
  @Matches(/[a-z]/, { message: 'Password must contain at least one lowercase letter' })
  @Matches(/[0-9]/, { message: 'Password must contain at least one number' })
  @Matches(/[^A-Za-z0-9]/, { message: 'Password must contain at least one special character' })
  password!: string;

  @ApiProperty({ example: 'John Doe', description: 'Full user name' })
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters' })
  name!: string;

  @ApiPropertyOptional({ example: 'Acme Security Corp', description: 'Organization name to auto-provision' })
  @IsOptional()
  @IsString()
  orgName?: string;
}

export class LoginLocalDto {
  @ApiProperty({ example: 'user@devlupsoft.com', description: 'User email address' })
  @IsEmail({}, { message: 'Must be a valid email address' })
  email!: string;

  @ApiProperty({ example: 'SecurePassword123!', description: 'User password' })
  @IsString()
  password!: string;
}

export class ForgotPasswordDto {
  @ApiProperty({ example: 'user@devlupsoft.com', description: 'User email address' })
  @IsEmail({}, { message: 'Must be a valid email address' })
  email!: string;
}

export class ResetPasswordDto {
  @ApiProperty({ example: 'abc123resettokenhash', description: 'Password reset token received via email' })
  @IsString()
  token!: string;

  @ApiProperty({ example: 'NewSecurePassword123!', description: 'New password' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
  @Matches(/[a-z]/, { message: 'Password must contain at least one lowercase letter' })
  @Matches(/[0-9]/, { message: 'Password must contain at least one number' })
  @Matches(/[^A-Za-z0-9]/, { message: 'Password must contain at least one special character' })
  newPassword!: string;
}
