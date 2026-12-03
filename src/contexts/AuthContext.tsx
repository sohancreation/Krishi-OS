import { createContext, useContext, ReactNode } from 'react';
import { mockPrototypeState } from '@/data/mockPrototypeStore';

export interface DemoUser {
  id: string;
  email: string;
  user_metadata: {
    full_name: string;
  };
}

interface AuthContextType {
  user: DemoUser;
  session: { user: DemoUser };
  loading: boolean;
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
 * Open Round 1 Static Prototype AuthProvider.
 * Directly provides the interactive demo farmer workspace without login or signup gates.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const user = DEFAULT_DEMO_USER;
  const session = { user };
  const signOut = async () => {};

  return (
    <AuthContext.Provider value={{ user, session, loading: false, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
