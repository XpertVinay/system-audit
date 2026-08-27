/**
 * @file lib/auth/token-store.ts
 * @description Secure in-memory access token storage.
 *
 * Security: Access tokens are stored ONLY in memory variables to prevent
 * Cross-Site Scripting (XSS) exfiltration from sessionStorage/localStorage (ISS-02).
 */

let accessToken: string | null = null;

export const setAccessToken = (token: string | null): void => {
  accessToken = token;
};

export const getAccessToken = (): string | null => accessToken;
