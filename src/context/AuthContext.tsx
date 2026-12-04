import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  BOOTSTRAPPED_ADMIN_EMAILS,
  PRIMARY_ADMIN_EMAIL,
  PRIMARY_ADMIN_DISPLAY_NAME,
} from '../firebase';

interface AuthContextValue {
  user: User | null;
  isAuthReady: boolean;
  isAdmin: boolean;
  adminRole: 'admin' | 'editor' | null;
  adminDisplayName: string | null;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAuthReady: false,
  isAdmin: false,
  adminRole: null,
  adminDisplayName: null,
  authError: null,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRole, setAdminRole] = useState<'admin' | 'editor' | null>(null);
  const [adminDisplayName, setAdminDisplayName] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError(null);

      if (!currentUser || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAdminRole(null);
        setAdminDisplayName(null);
        setIsAuthReady(true);
        return;
      }

      const emailLower = (currentUser.email || '').trim().toLowerCase();
      const isBootstrappedAdmin = BOOTSTRAPPED_ADMIN_EMAILS.some(
        (email) => email.toLowerCase() === emailLower
      );
      if (isBootstrappedAdmin) {
        const displayName =
          emailLower === PRIMARY_ADMIN_EMAIL.toLowerCase()
            ? PRIMARY_ADMIN_DISPLAY_NAME
            : currentUser.displayName?.trim() ||
              currentUser.email?.trim() ||
              'RWS Administrator';
        setIsAdmin(true);
        setAdminRole('admin');
        setAdminDisplayName(displayName);
        setIsAuthReady(true);
        return;
      }

      try {
        const adminRef = doc(db, 'admins', currentUser.uid);
        const snap = await getDoc(adminRef);
        if (snap.exists()) {
          const data = snap.data() as {
            role?: string;
            email?: string;
            displayName?: string;
          };
          const recordEmailLower =
            typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
          if (data.role === 'editor' && recordEmailLower === emailLower) {
            setIsAdmin(true);
            setAdminRole('editor');
            setAdminDisplayName(
              typeof data.displayName === 'string' && data.displayName.trim()
                ? data.displayName.trim()
                : currentUser.displayName || currentUser.email || null
            );
          } else {
            setIsAdmin(false);
            setAdminRole(null);
            setAdminDisplayName(null);
          }
        } else {
          setIsAdmin(false);
          setAdminRole(null);
          setAdminDisplayName(null);
        }
      } catch {
        setIsAdmin(false);
        setAdminRole(null);
        setAdminDisplayName(null);
      } finally {
        setIsAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      setAuthError(msg);
    }
  };

  const signOut = async () => {
    setAuthError(null);
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign out.';
      setAuthError(msg);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthReady,
        isAdmin,
        adminRole,
        adminDisplayName,
        authError,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
