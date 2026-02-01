export type AuthLoginOptions = {
  screenHint?: 'signup' | 'login';
  redirectTo?: string;
};

export type AuthUser = {
  id: string;
  email?: string;
  name?: string;
  pictureUrl?: string;
};

export type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (options?: AuthLoginOptions) => Promise<void>;
  logout: (returnTo?: string) => void;
  getAccessToken: () => Promise<string>;
};

export type AuthAdapter = {
  Provider: React.FC<{ children: React.ReactNode }>;
  useAuth: () => AuthContextValue;
};
