/**
 * @module auth/auth.controller
 * @description REST controller for authentication endpoints.
 *
 * Purpose: Handle HTTP requests for Google/Microsoft/Apple OAuth, local email/password auth, MFA, token refresh, and profile.
 * Security: Public routes use @Public() decorator; all others require valid JWT.
 * API: All endpoints follow /api/v1/auth/* pattern per R-014.
 */

import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
  Res,
  HttpCode,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { IApiResponse, IOAuthProfile, IJwtPayload } from '@systemaudit/shared-types';
import { createLogger, ApiStandardResponses } from '@systemaudit/shared-utils';
import { AuthService } from './auth.service';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { RegisterLocalDto, LoginLocalDto, ForgotPasswordDto, ResetPasswordDto } from './dto/local-auth.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AUTH_SERVICE_CONSTANTS } from '../../constants/auth-service.constants';

const logger = createLogger({ serviceName: AUTH_SERVICE_CONSTANTS.SERVICE_NAME });

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Local Email/Password Registration.
   */
  @Public()
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new local user account' })
  @ApiStandardResponses({ status: 201, description: 'User registered successfully', type: AuthResponseDto })
  async registerLocal(
    @Body() dto: RegisterLocalDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<IApiResponse<AuthResponseDto>> {
    const authResponse = await this.authService.registerLocal(dto);

    res.cookie(AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE, authResponse.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    return { data: authResponse };
  }

  /**
   * Local Email/Password Login.
   */
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with email and password' })
  @ApiStandardResponses({ status: 200, description: 'Returns tokens and user profile', type: AuthResponseDto })
  async loginLocal(
    @Body() dto: LoginLocalDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<IApiResponse<AuthResponseDto>> {
    const authResponse = await this.authService.loginLocal(dto.email, dto.password);

    res.cookie(AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE, authResponse.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    return { data: authResponse };
  }

  /**
   * Forgot Password request.
   */
  @Public()
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request a password reset link' })
  @ApiStandardResponses({ status: 200, description: 'Password reset token generated' })
  async forgotPassword(
    @Body() dto: ForgotPasswordDto,
  ): Promise<IApiResponse<{ message: string; resetToken?: string }>> {
    const result = await this.authService.forgotPassword(dto.email);
    return {
      data: {
        message: 'If an account exists with this email, password reset instructions have been sent.',
        ...(process.env.NODE_ENV !== 'production' ? { resetToken: result.resetToken } : {}),
      },
    };
  }

  /**
   * Reset Password.
   */
  @Public()
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset password using token' })
  @ApiStandardResponses({ status: 200, description: 'Password reset successfully' })
  async resetPassword(@Body() dto: ResetPasswordDto): Promise<IApiResponse<{ message: string }>> {
    await this.authService.resetPassword(dto);
    return { data: { message: 'Password has been successfully reset' } };
  }

  /**
   * Initiates Google OAuth flow.
   */
  @Public()
  @Get('google')
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Initiate Google OAuth login' })
  googleLogin(): void {}

  /**
   * Google OAuth callback handler.
   */
  @Public()
  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Google OAuth callback' })
  async googleCallback(@Req() req: Request, @Res() res: Response): Promise<void> {
    const profile = req.user as IOAuthProfile;
    const authResponse = await this.authService.validateOAuthLogin(profile);

    res.cookie(AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE, authResponse.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    const frontendUrl = process.env.CORS_ORIGIN ?? 'http://localhost:3000';
    res.redirect(`${frontendUrl}/callback`);
  }

  /**
   * Initiates Microsoft Azure AD OAuth flow.
   */
  @Public()
  @Get('microsoft')
  @UseGuards(AuthGuard('microsoft'))
  @ApiOperation({ summary: 'Initiate Microsoft OAuth login' })
  microsoftLogin(): void {}

  /**
   * Microsoft OAuth callback handler.
   */
  @Public()
  @Get('microsoft/callback')
  @UseGuards(AuthGuard('microsoft'))
  @ApiOperation({ summary: 'Microsoft OAuth callback' })
  async microsoftCallback(@Req() req: Request, @Res() res: Response): Promise<void> {
    const profile = req.user as IOAuthProfile;
    const authResponse = await this.authService.validateOAuthLogin(profile);

    res.cookie(AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE, authResponse.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    const frontendUrl = process.env.CORS_ORIGIN ?? 'http://localhost:3000';
    res.redirect(`${frontendUrl}/callback`);
  }

  /**
   * Refresh access token using a valid refresh token.
   */
  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token' })
  @ApiStandardResponses({ status: 200, description: 'Tokens refreshed successfully' })
  async refreshTokens(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() dto?: RefreshTokenDto,
  ): Promise<IApiResponse<{ tokens: AuthResponseDto['tokens'] }>> {
    const refreshToken =
      dto?.refreshToken || (req.cookies as Record<string, string>)?.[AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE];

    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token is required');
    }

    const tokens = await this.authService.refreshTokens(refreshToken);

    res.cookie(AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    return { data: { tokens } };
  }

  /**
   * Logout — revokes the refresh token.
   */
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @Public()
  @ApiOperation({ summary: 'Logout and revoke refresh token' })
  @ApiStandardResponses({ status: 200, description: 'Logged out successfully' })
  async logout(
    @Req() req: Request,
    @Body() dto: Partial<RefreshTokenDto>,
    @Res() res: Response,
  ): Promise<void> {
    const refreshToken =
      dto?.refreshToken || (req.cookies as Record<string, string>)?.[AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE];

    if (refreshToken) {
      try {
        await this.authService.logout(refreshToken);
      } catch (error) {
        logger.warn(
          { error: error instanceof Error ? error.message : error },
          'Failed to revoke refresh token during logout',
        );
      }
    }

    res.clearCookie(AUTH_SERVICE_CONSTANTS.REFRESH_TOKEN_COOKIE, { path: '/' });
    res.status(HttpStatus.OK).json({ data: { message: 'Logged out successfully' } });
  }

  /**
   * Get the authenticated user's profile.
   */
  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiStandardResponses({ status: 200, description: 'Returns current user profile', type: AuthResponseDto })
  async getProfile(
    @CurrentUser() user: IJwtPayload,
  ): Promise<IApiResponse<AuthResponseDto['user']>> {
    const profile = await this.authService.getProfile(user.sub);
    return { data: profile };
  }
}
