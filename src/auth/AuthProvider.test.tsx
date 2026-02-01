import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AuthProvider } from './AuthProvider';
import { useAuth } from './AuthContext';
import type { AuthAdapter } from './types';

const adapter: AuthAdapter = {
  Provider: ({ children }) => <>{children}</>,
  useAuth: () => ({
    user: { id: 'user-1', email: 'test@example.com' },
    isAuthenticated: true,
    isLoading: false,
    login: async () => {},
    logout: (_returnTo?: string) => {},
    getAccessToken: async () => 'token',
  }),
};

const Consumer = () => {
  const { user, isAuthenticated } = useAuth();
  return (
    <div>
      <span>{isAuthenticated ? 'authed' : 'anon'}</span>
      <span>{user?.email}</span>
    </div>
  );
};

describe('AuthProvider', () => {
  it('provides adapter auth values through context', () => {
    render(
      <AuthProvider adapter={adapter}>
        <Consumer />
      </AuthProvider>,
    );

    expect(screen.getByText('authed')).toBeInTheDocument();
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
  });

  it('throws when useAuth is used outside provider', () => {
    expect(() => render(<Consumer />)).toThrow('useAuth must be used within AuthProvider');
  });
});
