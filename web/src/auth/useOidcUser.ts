import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { User } from 'oidc-client-ts';
import { userManager } from './oidc';

export const oidcUserKey = ['auth', 'oidcUser'] as const;

export function useOidcUser() {
  const queryClient = useQueryClient();

  const query = useQuery<User | null>({
    queryKey: oidcUserKey,
    queryFn: async () => (await userManager.getUser()) ?? null,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  useEffect(() => {
    const onUserLoaded = (u: User): void => {
      queryClient.setQueryData(oidcUserKey, u);
    };

    const onUserUnloaded = (): void => {
      queryClient.setQueryData(oidcUserKey, null);
    };

    userManager.events.addUserLoaded(onUserLoaded);
    userManager.events.addUserUnloaded(onUserUnloaded);

    return () => {
      userManager.events.removeUserLoaded(onUserLoaded);
      userManager.events.removeUserUnloaded(onUserUnloaded);
    };
  }, [queryClient]);

  const user = query.data ?? null;

  return {
    user,
    isLoading: query.isLoading,
    isAuthenticated: !!user && !user.expired,
    accessToken: user?.access_token,
    refetchUser: () => query.refetch(),
  };
}
