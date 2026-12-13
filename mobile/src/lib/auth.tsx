import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { api } from './api';
import { tokenStorage } from './token-storage';
import type { AuthResponse, User } from './types';

type RegisterInput = {
  name: string;
  email: string;
  phone?: string;
  password: string;
  password_confirmation: string;
};

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (input: RegisterInput) => Promise<void>;
  signOut: () => Promise<void>;
  hasRole: (role: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on launch.
  useEffect(() => {
    (async () => {
      try {
        if (await tokenStorage.get()) {
          const { data } = await api<{ data: User }>('/auth/me');
          setUser(data);
        }
      } catch {
        await tokenStorage.clear();
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const handleAuth = useCallback(async (res: AuthResponse) => {
    await tokenStorage.set(res.token);
    setUser(res.user);
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      handleAuth(await api<AuthResponse>('/auth/login', { method: 'POST', body: { email, password, device_name: 'mobile' } }));
    },
    [handleAuth],
  );

  const signUp = useCallback(
    async (input: RegisterInput) => {
      handleAuth(await api<AuthResponse>('/auth/register', { method: 'POST', body: { ...input, device_name: 'mobile' } }));
    },
    [handleAuth],
  );

  const signOut = useCallback(async () => {
    try {
      await api('/auth/logout', { method: 'POST' });
    } catch {
      // token may already be invalid; clear locally regardless
    }
    await tokenStorage.clear();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isLoading, signIn, signUp, signOut, hasRole: (r) => !!user?.roles.includes(r) }),
    [user, isLoading, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
