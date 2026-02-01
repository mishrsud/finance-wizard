import type { ReactNode } from 'react';
import { AuthProvider } from './AuthProvider';
import { createAuth0Adapter } from './providers/auth0/auth0Adapter';

const authAdapter = createAuth0Adapter();

export const AppAuthProvider = ({ children }: { children: ReactNode }) => (
  <AuthProvider adapter={authAdapter}>{children}</AuthProvider>
);

export { useAuth } from './AuthContext';
export type { AuthLoginOptions, AuthUser } from './types';
