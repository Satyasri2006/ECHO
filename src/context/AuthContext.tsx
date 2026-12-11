import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService, type AuthResult } from '@/services/authService';
import type { EchoUserProfile } from '@/types/echo';

interface AuthContextValue {
  user: EchoUserProfile | null;
  loading: boolean;
  isBackendConnected: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signInWithGoogle: () => Promise<AuthResult>;
  signUp: (displayName: string, email: string, password: string) => Promise<AuthResult>;
  resendConfirmation: (email: string) => Promise<AuthResult>;
  requestPasswordReset: (email: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<EchoUserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authService.getCurrentSessionUser().then((sessionUser) => {
      if (!active) return;
      setUser(sessionUser);
      setLoading(false);
    });
    const unsubscribe = authService.onAuthChange((nextUser) => {
      if (!active) return;
      setUser(nextUser);
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const result = await authService.signIn(email, password);
    if (result.ok && result.user) {
      setUser(result.user);
    }
    return result;
  };

  const signInWithGoogle = async () => {
    return authService.signInWithGoogle();
  };

  const signUp = async (displayName: string, email: string, password: string) => {
    const result = await authService.signUp(displayName, email, password);
    if (result.ok && result.user) {
      setUser(result.user);
    }
    return result;
  };

  const resendConfirmation = async (email: string) => {
    return authService.resendConfirmation(email);
  };

  const requestPasswordReset = async (email: string) => {
    return authService.requestPasswordReset(email);
  };

  const signOut = async () => {
    await authService.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isBackendConnected: authService.isBackendConnected(),
        signIn,
        signInWithGoogle,
        signUp,
        resendConfirmation,
        requestPasswordReset,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
