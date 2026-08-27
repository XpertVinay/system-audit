/**
 * @file rbac-service.constants.ts
 * @description Constants for rbac-service.
 */

import { UserRole } from '@systemaudit/shared-types';

export const RBAC_SERVICE_CONSTANTS = {
  SERVICE_NAME: 'rbac-service',
  DEFAULT_PORT: 3005,
  API_PREFIX: 'api/v1',
  REDIS_KEY_PREFIX: 'systemaudit:rbac:',
  POLICY_CACHE_TTL_SECONDS: 300, // 5 minutes
};

export const SYSTEM_ROLES = {
  SUPER_ADMIN: UserRole.SUPER_ADMIN,
  ORG_ADMIN: UserRole.ORG_ADMIN,
  SECURITY_LEAD: UserRole.SECURITY_LEAD,
  AUDITOR: UserRole.AUDITOR,
  FDE_ENGINEER: UserRole.FDE_ENGINEER,
  VIEWER: UserRole.VIEWER,
};

export const SYSTEM_PERMISSIONS = [
  // Project permissions
  { resource: 'project', action: 'create', description: 'Create a new project target' },
  { resource: 'project', action: 'read', description: 'View project details and targets' },
  { resource: 'project', action: 'update', description: 'Update project settings' },
  { resource: 'project', action: 'delete', description: 'Delete a project' },
  { resource: 'project', action: 'verify_target', description: 'Initiate target domain verification' },

  // Audit permissions
  { resource: 'audit', action: 'trigger', description: 'Trigger an automated scan' },
  { resource: 'audit', action: 'read', description: 'View audit results and findings' },
  { resource: 'audit', action: 'cancel', description: 'Cancel a running audit scan' },

  // Report permissions
  { resource: 'report', action: 'export', description: 'Export OWASP/Pentest PDF/CSV reports' },

  // Org management permissions
  { resource: 'org', action: 'manage_members', description: 'Invite and remove org members' },
  { resource: 'org', action: 'manage_roles', description: 'Assign roles to org members' },
  { resource: 'org', action: 'update_settings', description: 'Update organization settings' },

  // FDE permissions
  { resource: 'fde', action: 'request', description: 'Request Forward Deployed Engineer assistance' },
  { resource: 'fde', action: 'assign', description: 'Assign FDE to scoped project' },
];
