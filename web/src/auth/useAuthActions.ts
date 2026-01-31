import { useQueryClient } from '@tanstack/react-query';
import { userManager } from './oidc';
import { oidcUserKey } from './useOidcUser';

export function useAuthActions() {
  const queryClient = useQueryClient();

  return {
    login: () => userManager.signinRedirect(),

    logout: async () => {
      // 1) null ut OIDC-user i cache (så UI reagerer med én gang)
      queryClient.setQueryData(oidcUserKey, null);

      // 2) tøm øvrige cached queries (auth-beskyttede data)
      // Hvis du vil være litt snillere: bruk removeQueries med prefix i stedet.
      queryClient.clear();

      // 3) send brukeren til Keycloak logout
      await userManager.signoutRedirect();
    },
  };
}
