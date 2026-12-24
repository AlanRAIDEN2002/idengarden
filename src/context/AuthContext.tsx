import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  browserLocalPersistence,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { checkIsAdminUser } from '../services/firestoreRepository';

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  adminChecked: boolean;
  isAdmin: boolean;
  isSigningIn: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithEmail: (email: string, password: string) => Promise<AuthResult>;
  signInWithGoogle: () => Promise<AuthResult>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function mapAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please verify your admin credentials and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid admin email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact the studio administrator.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please wait a few minutes before trying again.';
    case 'auth/operation-not-allowed':
      return 'Email & password sign-in is not yet enabled in Firebase Console. Use "Continue with Google" below or enable Email/Password under Authentication → Sign-in method.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before completing authentication.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Please allow popups for this site and try again.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to the authentication server. Please check your connection.';
    default:
      return error instanceof Error
        ? 'Unable to sign in right now. Please double-check your credentials and try again.'
        : 'Authentication failed. Please try again.';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    void setPersistence(auth, browserLocalPersistence).catch(() => {
      // Fall back to default persistence silently if browser restricts storage
    });

    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setIsAdmin(false);
        setAdminChecked(true);
        return;
      }

      setAdminChecked(false);
      const allowed = await checkIsAdminUser(
        nextUser.uid,
        nextUser.email,
        nextUser.emailVerified
      );
      if (!active) return;
      setIsAdmin(allowed);
      setAdminChecked(true);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signInWithEmail = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      const msg = 'Please enter both your admin email and password.';
      setAuthError(msg);
      return { ok: false, error: msg };
    }

    setIsSigningIn(true);
    setAuthError(null);
    try {
      const credential = await signInWithEmailAndPassword(auth, trimmedEmail, password);
      const allowed = await checkIsAdminUser(
        credential.user.uid,
        credential.user.email,
        credential.user.emailVerified
      );
      setIsAdmin(allowed);
      setAdminChecked(true);
      if (!allowed) {
        const msg = !credential.user.emailVerified
          ? 'Your email address is not verified yet. Please verify your email before accessing the admin console.'
          : 'This account does not have administrator permission for IDEN.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }
      return { ok: true };
    } catch (error) {
      const msg = mapAuthError(error);
      setAuthError(msg);
      return { ok: false, error: msg };
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<AuthResult> => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const credential = await signInWithPopup(auth, provider);
      const allowed = await checkIsAdminUser(
        credential.user.uid,
        credential.user.email,
        credential.user.emailVerified
      );
      setIsAdmin(allowed);
      setAdminChecked(true);
      if (!allowed) {
        const msg = 'This Google account is not authorized to access the IDEN Admin Console.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }
      return { ok: true };
    } catch (error) {
      const msg = mapAuthError(error);
      setAuthError(msg);
      return { ok: false, error: msg };
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOutUser = useCallback(async (): Promise<void> => {
    setAuthError(null);
    await signOut(auth);
    setIsAdmin(false);
    setAdminChecked(true);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        adminChecked,
        isAdmin,
        isSigningIn,
        authError,
        clearAuthError,
        signInWithEmail,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
