import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  adminFetch as rawAdminFetch,
  claimAdmin,
  getAdminMe,
  loginAdmin,
  logoutAdmin,
} from '../lib/api';
import type { AdminUser } from '../types';

interface AdminAuthContextValue {
  token: string | null;
  admin: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  claim: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  authFetch: <T = unknown>(path: string, options?: RequestInit) => Promise<T>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getAdminMe()
      .then((res) => {
        if (active) setAdmin(res.admin);
      })
      .catch(() => {
        if (active) {
          setAdmin(null);
          setToken(null);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginAdmin({ email, password });
    setToken(res.token);
    setAdmin(res.admin);
  }, []);

  const claim = useCallback(async (name: string, email: string, password: string) => {
    const res = await claimAdmin({ name, email, password });
    setToken(res.token);
    setAdmin(res.admin);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAdmin();
    } catch {
      // ignore network error on logout
    } finally {
      setToken(null);
      setAdmin(null);
    }
  }, []);

  const authFetch = useCallback(
    async <T = unknown>(path: string, options: RequestInit = {}): Promise<T> => {
      try {
        return await rawAdminFetch<T>(path, token, options);
      } catch (err) {
        if (err instanceof Error) {
          const msg = err.message.toLowerCase();
          if (msg.includes('session') || msg.includes('authentication required')) {
            setToken(null);
            setAdmin(null);
          }
        }
        throw err;
      }
    },
    [token]
  );

  return (
    <AdminAuthContext.Provider
      value={{
        token,
        admin,
        isAuthenticated: !!admin,
        isLoading,
        login,
        claim,
        logout,
        authFetch,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
