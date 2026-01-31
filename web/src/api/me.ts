import { fetchWithAuth } from './fetchWithAuth';

export type MeResponse = {
  isAuthenticated: boolean;
  name?: string;
  preferredUsername?: string;
  email?: string;
  claims?: Array<{ type: string; value: string }>;
};

export async function getMe(): Promise<MeResponse> {
  // NB: bruk full URL hvis du ikke har proxy satt opp
  return fetchWithAuth<MeResponse>('http://localhost:8080/api/me');
}
