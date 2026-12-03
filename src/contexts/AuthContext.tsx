import { createContext, useContext, useState, ReactNode } from 'react';
import { mockPrototypeState } from '@/data/mockPrototypeStore';

export interface DemoUser {
  id: string;
  email: string;
  user_metadata: {
    full_name: string;
  };
}

interface AuthContextType {
  user: DemoUser | null;
  session: { user: DemoUser } | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInWithPhone: (phone: string) => Promise<{ error: any }>;
  verifyOtp: (phone: string, token: string) => Promise<{ error: any }>;
  signUpWithPhone: (phone: string, fullName: string) => Promise<{ error: any }>;
  signInWithEmailOtp: (email: string) => Promise<{ error: any }>;
  verifyEmailOtp: (email: string, token: string) => Promise<{ error: any }>;
  signUpWithEmailOtp: (email: string, fullName: string) => Promise<{ error: any }>;
  resetPassword: (email: string) => Promise<{ error: any }>;
  updatePassword: (newPassword: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const DEFAULT_DEMO_USER: DemoUser = {
  id: mockPrototypeState.profile.user_id,
  email: mockPrototypeState.profile.email,
  user_metadata: {
    full_name: mockPrototypeState.profile.full_name,
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Round 1 Static Frontend Prototype AuthProvider.
 * Starts signed into the local interactive demo farmer workspace (no backend auth server active before Dec 11).
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(DEFAULT_DEMO_USER);

  const session = user ? { user } : null;

  const signUp = async (email: string, _password: string, fullName: string) => {
    const nextUser: DemoUser = {
      id: DEFAULT_DEMO_USER.id,
      email: email || DEFAULT_DEMO_USER.email,
      user_metadata: { full_name: fullName || DEFAULT_DEMO_USER.user_metadata.full_name },
    };
    mockPrototypeState.profile.email = nextUser.email;
    mockPrototypeState.profile.full_name = nextUser.user_metadata.full_name;
    setUser(nextUser);
    return { error: null };
  };

  const signIn = async (email: string, _password: string) => {
    setUser({
      ...DEFAULT_DEMO_USER,
      email: email || DEFAULT_DEMO_USER.email,
    });
    return { error: null };
  };

  const signInWithPhone = async () => ({ error: null });
  const verifyOtp = async () => {
    setUser(DEFAULT_DEMO_USER);
    return { error: null };
  };
  const signUpWithPhone = async (_phone: string, fullName: string) => {
    mockPrototypeState.profile.full_name = fullName || mockPrototypeState.profile.full_name;
    setUser({ ...DEFAULT_DEMO_USER, user_metadata: { full_name: mockPrototypeState.profile.full_name } });
    return { error: null };
  };
  const signInWithEmailOtp = async () => ({ error: null });
  const verifyEmailOtp = async () => {
    setUser(DEFAULT_DEMO_USER);
    return { error: null };
  };
  const signUpWithEmailOtp = async (email: string, fullName: string) => signUp(email, 'demo1234', fullName);
  const resetPassword = async () => ({ error: null });
  const updatePassword = async () => ({ error: null });

  const signOut = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading: false,
        signUp,
        signIn,
        signInWithPhone,
        verifyOtp,
        signUpWithPhone,
        signInWithEmailOtp,
        verifyEmailOtp,
        signUpWithEmailOtp,
        resetPassword,
        updatePassword,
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
