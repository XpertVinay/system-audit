/**
 * @file lib/auth/auth-context.tsx
 * @description Authentication context and state provider.
 *
 * Purpose: Manage user authentication state, loading states, and profile fetching.
 */

'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { IUser } from '@systemaudit/shared-types';
import { apiClient } from '../api/api-client';
import { getAccessToken, setAccessToken } from './token-store';

export interface AuthContextType {
  user: IUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  logout: () => Promise<void>;
  refetchUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchUser = useCallback(async () => {
    try {
      let token = getAccessToken();

      if (!token) {
        // Attempt to obtain access token using HTTP-Only refresh cookie
        const refreshResponse = await apiClient.post<{ data: { tokens: { accessToken: string } } }>(
          '/api/v1/auth/refresh',
          {},
        );
        token = refreshResponse.data?.data?.tokens?.accessToken ?? null;

        if (token) {
          setAccessToken(token);
        }
      }

      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const response = await apiClient.get<{ data: IUser }>('/api/v1/auth/me');
      setUser(response.data.data);
    } catch {
      setUser(null);
      setAccessToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUser();
  }, [fetchUser]);

  const logout = async () => {
    try {
      await apiClient.post('/api/v1/auth/logout', {});
    } catch {
      // Logout clean-up continues regardless of network error
    } finally {
      setAccessToken(null);
      setUser(null);
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        logout,
        refetchUser: fetchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
