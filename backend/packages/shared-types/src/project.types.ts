/**
 * @module project.types
 * @description Project management, target targets, and domain verification types shared across services.
 */

export enum TargetType {
  WEB_APP = 'WEB_APP',
  MOBILE_APK = 'MOBILE_APK',
  MOBILE_AAB = 'MOBILE_AAB',
  MOBILE_IPA = 'MOBILE_IPA',
}

export enum VerificationStatus {
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  VERIFIED = 'VERIFIED',
  FAILED = 'FAILED',
}

export enum VerificationMethod {
  DNS_TXT = 'DNS_TXT',
  HTML_META = 'HTML_META',
  HTTP_FILE = 'HTTP_FILE',
}

export interface IProject {
  readonly id: string;
  readonly orgId: string;
  readonly name: string;
  readonly slug: string;
  readonly description: string | null;
  readonly environment: 'dev' | 'uat' | 'staging' | 'prod';
  readonly isActive: boolean;
  readonly targets?: IProjectTarget[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface IProjectTarget {
  readonly id: string;
  readonly projectId: string;
  readonly orgId: string;
  readonly targetType: TargetType;
  readonly targetUrl: string | null;
  readonly binaryHash: string | null;
  readonly verificationStatus: VerificationStatus;
  readonly verificationToken: string;
  readonly verifiedAt: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface IVerificationChallenge {
  readonly id: string;
  readonly targetId: string;
  readonly method: VerificationMethod;
  readonly token: string;
  readonly isSuccess: boolean;
  readonly failureReason: string | null;
  readonly checkedAt: Date;
}

export interface IVerifyTargetRequest {
  readonly targetId: string;
  readonly method: VerificationMethod;
}

export interface IVerifyTargetResult {
  readonly isVerified: boolean;
  readonly targetId: string;
  readonly method: VerificationMethod;
  readonly message: string;
  readonly failureReason?: string | null;
}
