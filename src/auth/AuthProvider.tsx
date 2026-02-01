import type { ReactNode } from 'react';
import { AuthContextProvider } from './AuthContext';
import type { AuthAdapter } from './types';

const AuthProviderInner = ({
  adapter,
  children,
}: {
  adapter: AuthAdapter;
  children: ReactNode;
}) => {
  const value = adapter.useAuth();
  return <AuthContextProvider value={value}>{children}</AuthContextProvider>;
};

export const AuthProvider = ({
  adapter,
  children,
}: {
  adapter: AuthAdapter;
  children: ReactNode;
}) => {
  const AdapterProvider = adapter.Provider;
  return (
    <AdapterProvider>
      <AuthProviderInner adapter={adapter}>{children}</AuthProviderInner>
    </AdapterProvider>
  );
};
