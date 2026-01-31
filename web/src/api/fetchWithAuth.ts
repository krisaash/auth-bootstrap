import { userManager } from '../auth/oidc';

export async function fetchWithAuth<T>(
  input: RequestInfo,
  init: RequestInit = {},
): Promise<T> {
  const user = await userManager.getUser();

  const headers = new Headers(init.headers);
  if (user?.access_token) {
    headers.set('Authorization', `Bearer ${user.access_token}`);
  }

  const res = await fetch(input, { ...init, headers });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}
