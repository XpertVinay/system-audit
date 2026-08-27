declare module 'passport-azure-ad' {
  export class OIDCStrategy {
    constructor(options: any, verify: any);
  }
  export interface IProfile {
    sub?: string;
    oid?: string;
    upn?: string;
    displayName?: string;
    emails?: Array<{ value: string }>;
    _json?: {
      email?: string;
      preferred_username?: string;
    };
  }
  export type VerifyCallback = (error: any, user?: any, info?: any) => void;
}
