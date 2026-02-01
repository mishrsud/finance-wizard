export type Auth0Config = {
  domain: string;
  clientId: string;
  audience?: string;
  redirectUri?: string;
};

const requireEnv = (key: string) => {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Missing required env var: ${key}`);
  }
  return value as string;
};

export const getAuth0Config = (): Auth0Config => {
  const domain = requireEnv('VITE_AUTH0_DOMAIN');
  const clientId = requireEnv('VITE_AUTH0_CLIENT_ID');
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE as string | undefined;
  const redirectUri = import.meta.env.VITE_AUTH0_REDIRECT_URI as string | undefined;

  return {
    domain,
    clientId,
    audience,
    redirectUri,
  };
};
