import type { ReactNode } from 'react';
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react';
import type { AuthAdapter, AuthContextValue, AuthLoginOptions, AuthUser } from '../../types';
import { getAuth0Config } from './config';

type Auth0User = {
  sub?: string;
  email?: string;
  name?: string;
  picture?: string;
};

const mapUser = (user?: Auth0User): AuthUser | null => {
  if (!user?.sub) {
    return null;
  }
  return {
    id: user.sub,
    email: user.email,
    name: user.name,
    pictureUrl: user.picture,
  };
};

const buildLoginOptions = (options?: AuthLoginOptions) => {
  const authorizationParams: Record<string, string> = {};
  if (options?.screenHint) {
    authorizationParams.screen_hint = options.screenHint;
  }
  if (options?.redirectTo) {
    authorizationParams.redirect_uri = `${window.location.origin}${options.redirectTo}`;
  }
  return authorizationParams;
};

const Auth0AdapterProvider = ({ children }: { children: ReactNode }) => {
  const config = getAuth0Config();
  const authorizationParams: Record<string, string> = {
    redirect_uri: config.redirectUri ?? window.location.origin,
  };
  if (config.audience) {
    authorizationParams.audience = config.audience;
  }

  return (
    <Auth0Provider
      domain={config.domain}
      clientId={config.clientId}
      authorizationParams={authorizationParams}
    >
      {children}
    </Auth0Provider>
  );
};

const useAuth0Adapter = (): AuthContextValue => {
  const {
    user,
    isAuthenticated,
    isLoading,
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
  } = useAuth0();

  return {
    user: mapUser(user as Auth0User | undefined),
    isAuthenticated: Boolean(isAuthenticated),
    isLoading: Boolean(isLoading),
    login: async (options?: AuthLoginOptions) => {
      const authorizationParams = buildLoginOptions(options);
      await loginWithRedirect({ authorizationParams });
    },
    logout: (returnTo?: string) => {
      logout({ logoutParams: { returnTo: returnTo ?? window.location.origin } });
    },
    getAccessToken: () => getAccessTokenSilently(),
  };
};

export const createAuth0Adapter = (): AuthAdapter => ({
  Provider: Auth0AdapterProvider,
  useAuth: useAuth0Adapter,
});
