/**
 * @module rbac.types
 * @description RBAC, Roles, Permissions, and Policy evaluation types shared across services.
 */

export interface IRole {
  readonly id: string;
  readonly orgId: string | null; // null for system roles
  readonly name: string;
  readonly description: string | null;
  readonly isSystem: boolean;
  readonly permissions?: IPermission[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface IPermission {
  readonly id: string;
  readonly resource: string; // e.g. 'project', 'audit', 'report', 'org'
  readonly action: string;   // e.g. 'create', 'read', 'update', 'delete', 'trigger', 'export'
  readonly description: string | null;
  readonly createdAt: Date;
}

export interface IUserRoleAssignment {
  readonly id: string;
  readonly userId: string;
  readonly orgId: string;
  readonly roleId: string;
  readonly assignedAt: Date;
}

export interface IPermissionCheckRequest {
  readonly userId: string;
  readonly orgId: string;
  readonly resource: string;
  readonly action: string;
}

export interface IPermissionCheckResult {
  readonly isAllowed: boolean;
  readonly userId: string;
  readonly orgId: string;
  readonly resource: string;
  readonly action: string;
  readonly evaluatedRole?: string;
  readonly cached?: boolean;
}
