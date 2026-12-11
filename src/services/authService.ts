import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { EchoUserProfile } from '@/types/echo';

export interface AuthResult {
  ok: boolean;
  user?: EchoUserProfile;
  requiresConfirmation?: boolean;
  message: string;
}

const SESSION_KEY = 'echo.session.v1';

function mapSupabaseUser(u: {
  id: string;
  email?: string;
  created_at?: string;
  user_metadata?: Record<string, unknown>;
}): EchoUserProfile {
  return {
    id: u.id,
    email: u.email ?? '',
    displayName:
      (u.user_metadata?.display_name as string) ||
      (u.user_metadata?.full_name as string) ||
      (u.email ? u.email.split('@')[0] : 'Explorer'),
    isPrototypeGuest: false,
    createdAt: u.created_at ?? new Date().toISOString(),
  };
}

export const authService = {
  isBackendConnected(): boolean {
    return isSupabaseConfigured && supabase !== null;
  },

  async getCurrentSessionUser(): Promise<EchoUserProfile | null> {
    if (supabase) {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        return mapSupabaseUser(data.session.user);
      }
      return null;
    }

    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as EchoUserProfile) : null;
    } catch {
      return null;
    }
  },

  onAuthChange(callback: (user: EchoUserProfile | null) => void): () => void {
    if (!supabase) return () => {};
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user ? mapSupabaseUser(session.user) : null);
    });
    return () => data.subscription.unsubscribe();
  },

  saveSession(profile: EchoUserProfile | null): void {
    try {
      if (!profile) {
        localStorage.removeItem(SESSION_KEY);
      } else {
        localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
      }
    } catch {
      // Ignore storage errors
    }
  },

  async signIn(email: string, password: string): Promise<AuthResult> {
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        const needsConfirm = error.message.toLowerCase().includes('email not confirmed');
        return {
          ok: false,
          requiresConfirmation: needsConfirm,
          message: needsConfirm
            ? 'Please confirm your email address before signing in. You can resend the verification email below.'
            : error.message,
        };
      }
      return {
        ok: true,
        user: mapSupabaseUser(data.user),
        message: 'Welcome back to ECHO.',
      };
    }

    if (!email.trim() || !password.trim()) {
      return { ok: false, message: 'Please enter your email and password.' };
    }

    const user: EchoUserProfile = {
      id: 'echo-user',
      email: email.trim(),
      displayName: email.split('@')[0] || 'Explorer',
      personalIntention: 'Notice what feels true today without rushing to explain it.',
      isPrototypeGuest: false,
      createdAt: new Date().toISOString(),
    };
    this.saveSession(user);
    return {
      ok: true,
      user,
      message: 'Signed in.',
    };
  },

  async signInWithGoogle(): Promise<AuthResult> {
    if (!supabase) {
      return {
        ok: false,
        message: 'Supabase must be connected to continue with Google.',
      };
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/app`,
      },
    });
    if (error) {
      return { ok: false, message: error.message };
    }
    return { ok: true, message: 'Redirecting to Google...' };
  },

  async signUp(displayName: string, email: string, password: string): Promise<AuthResult> {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth?mode=login`,
          data: { display_name: displayName.trim() || email.split('@')[0] },
        },
      });
      if (error) {
        return { ok: false, message: error.message };
      }
      if (!data.user) {
        return { ok: false, message: 'Could not complete sign up. Please try again.' };
      }
      if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        return {
          ok: false,
          message: 'An account with this email already exists. Try signing in or recovering your password.',
        };
      }
      const needsConfirm = !data.session;
      return {
        ok: true,
        user: data.session ? mapSupabaseUser(data.user) : undefined,
        requiresConfirmation: needsConfirm,
        message: needsConfirm
          ? `We sent a confirmation link to ${email}. Please confirm your email before signing in.`
          : 'Your space is ready.',
      };
    }

    if (!email.trim() || password.length < 8) {
      return {
        ok: false,
        message: 'Please enter a valid email and a stronger password (8+ characters).',
      };
    }

    const user: EchoUserProfile = {
      id: 'echo-user',
      email: email.trim(),
      displayName: displayName.trim() || email.split('@')[0],
      personalIntention: 'Hold space for what feels honest today.',
      isPrototypeGuest: false,
      createdAt: new Date().toISOString(),
    };
    this.saveSession(user);
    return {
      ok: true,
      user,
      message: 'Your personal space has been created.',
    };
  },

  async resendConfirmation(email: string): Promise<AuthResult> {
    if (!supabase) {
      return { ok: false, message: 'Supabase is not configured.' };
    }
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth?mode=login`,
      },
    });
    if (error) {
      return { ok: false, message: error.message };
    }
    return {
      ok: true,
      message: `Sent another confirmation email to ${email}.`,
    };
  },

  async requestPasswordReset(email: string): Promise<AuthResult> {
    if (!email.trim()) {
      return { ok: false, message: 'Please enter your email address.' };
    }

    if (supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth?mode=login`,
      });
      if (error) {
        return { ok: false, message: error.message };
      }
      return {
        ok: true,
        message: 'If an account matches this email, a recovery link has been sent.',
      };
    }

    return {
      ok: false,
      message: 'Authentication service is awaiting Supabase environment credentials.',
    };
  },

  async signOut(): Promise<void> {
    if (supabase) {
      await supabase.auth.signOut();
    }
    this.saveSession(null);
  },
};
