import { useQuery } from '@tanstack/react-query';
import { fetchWithAuth } from './fetchWithAuth';
import { useOidcUser } from '../auth/useOidcUser';

type HelloResponse = { message: string };

export function useHello() {
  const { isAuthenticated } = useOidcUser();

  return useQuery({
    queryKey: ['hello'],
    enabled: isAuthenticated, // ✅ ikke kall før token er klart
    queryFn: () =>
      fetchWithAuth<HelloResponse>('http://localhost:5001/api/hello'),
  });
}
