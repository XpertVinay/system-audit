/**
 * @module shared-types
 * @description Re-exports all shared types for convenient consumption.
 */

export {
  AuthProvider,
  UserRole,
  type IUser,
  type IJwtPayload,
  type IOAuthProfile,
  type IAuthTokens,
  type IAuthResponse,
} from './auth.types';

export {
  type IApiResponse,
  type IApiErrorResponse,
  type IApiError,
  type IPaginationMeta,
  type IPaginationLinks,
  type IValidationError,
} from './api-response.types';

export {
  type ILossTrendPoint,
  type ILossCategoryBreakdown,
  type ILossMetricsSummary,
} from './analytics.types';

export {
  type IOrg,
  type IOrgMember,
  type IInvitation,
} from './org.types';

export {
  type IRole,
  type IPermission,
  type IUserRoleAssignment,
  type IPermissionCheckRequest,
  type IPermissionCheckResult,
} from './rbac.types';

export {
  TargetType,
  VerificationStatus,
  VerificationMethod,
  type IProject,
  type IProjectTarget,
  type IVerificationChallenge,
  type IVerifyTargetRequest,
  type IVerifyTargetResult,
} from './project.types';

