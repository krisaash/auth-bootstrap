import { useQuery } from '@tanstack/react-query';
import { getMe, type MeResponse } from '../api/me';

function parseHttpCode(message: string): number | undefined {
  if (message.startsWith('HTTP ')) {
    const n = Number(message.slice(5));
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
}

export function useMe() {
  return useQuery<MeResponse, Error>({
    queryKey: ['me'],
    queryFn: getMe,
    staleTime: 60_000, // 1 min (juster)
    gcTime: 10 * 60_000, // 10 min (tidligere cacheTime)
    retry: (failureCount, error) => {
      const code = parseHttpCode(error.message);
      // Ikke retry på auth-feil
      if (code === 401 || code === 403) return false;
      return failureCount < 2;
    },
  });
}
