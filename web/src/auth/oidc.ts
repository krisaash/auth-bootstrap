import {
  UserManager,
  WebStorageStateStore,
  type UserManagerSettings,
} from 'oidc-client-ts';

const keycloakBaseUrl = 'http://localhost:8081';
const realm = 'dev';

const settings: UserManagerSettings = {
  authority: `${keycloakBaseUrl}/realms/${realm}`,
  client_id: 'web',
  redirect_uri: `${window.location.origin}/auth/callback`,
  post_logout_redirect_uri: `${window.location.origin}/`,
  response_type: 'code',
  scope: 'openid profile email',
  userStore: new WebStorageStateStore({ store: window.localStorage }),
  automaticSilentRenew: false,
};

export const userManager = new UserManager(settings);
