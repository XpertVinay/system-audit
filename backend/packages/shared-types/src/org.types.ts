/**
 * @module org.types
 * @description Organization, Member, and Invitation interfaces shared across backend and frontend.
 */

export interface IOrg {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly logoUrl: string | null;
  readonly ownerId: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface IOrgMember {
  readonly id: string;
  readonly orgId: string;
  readonly userId: string;
  readonly role: string;
  readonly joinedAt: Date;
}

export interface IInvitation {
  readonly id: string;
  readonly orgId: string;
  readonly email: string;
  readonly role: string;
  readonly token: string;
  readonly expiresAt: Date;
  readonly isAccepted: boolean;
  readonly createdBy: string;
  readonly createdAt: Date;
}
