/**
 * @file lib/auth/use-auth.ts
 * @description Hook to consume authentication context.
 */

import { useAuthContext, AuthContextType } from './auth-context';

export function useAuth(): AuthContextType {
  return useAuthContext();
}
