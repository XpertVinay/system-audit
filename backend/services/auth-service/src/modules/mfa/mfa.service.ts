/**
 * @module modules/mfa/mfa.service
 * @description Multi-Factor Authentication (TOTP) service using otplib and qrcode.
 */

import { Injectable, BadRequestException } from '@nestjs/common';
import { authenticator } from 'otplib';
import * as QRCode from 'qrcode';
import { createLogger } from '@systemaudit/shared-utils';

const logger = createLogger({ serviceName: 'auth-service:mfa' });

export interface IMfaSetupResult {
  readonly secret: string;
  readonly otpauthUrl: string;
  readonly qrCodeDataUrl: string;
}

@Injectable()
export class MfaService {
  constructor() {
    authenticator.options = {
      window: 1, // Allow 30s drift for clock synchronization
    };
  }

  /**
   * Generates a new TOTP secret and QR code Data URL for user setup.
   */
  async generateMfaSecret(email: string, appName = 'SystemAudit'): Promise<IMfaSetupResult> {
    const secret = authenticator.generateSecret();
    const otpauthUrl = authenticator.keyuri(email, appName, secret);
    const qrCodeDataUrl = await QRCode.toDataURL(otpauthUrl);

    logger.info({ email }, 'Generated new TOTP secret and QR code for MFA setup');
    return {
      secret,
      otpauthUrl,
      qrCodeDataUrl,
    };
  }

  /**
   * Verifies a 6-digit TOTP code against a secret.
   */
  verifyMfaCode(secret: string, token: string): boolean {
    try {
      const isValid = authenticator.verify({ token, secret });
      if (!isValid) {
        logger.warn({ token: '***' }, 'Invalid MFA token supplied during verification');
      }
      return isValid;
    } catch (err) {
      logger.error({ err }, 'MFA verification failed');
      throw new BadRequestException('MFA verification failed');
    }
  }
}
