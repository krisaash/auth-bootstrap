import { userManager } from '../auth/oidc';

export class HttpError extends Error {
  constructor(
    public status: number,
    public body?: unknown,
  ) {
    super(`HTTP ${status}`);
  }
}

export async function fetchWithAuth<T>(
  input: RequestInfo,
  init: RequestInit = {},
): Promise<T> {
  const user = await userManager.getUser();

  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  if (user?.access_token) {
    headers.set('Authorization', `Bearer ${user.access_token}`);
  }

  const res = await fetch(input, { ...init, headers });

  const contentType = res.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');
  const body = isJson
    ? await res.json().catch(() => undefined)
    : await res.text().catch(() => undefined);

  if (!res.ok) {
    throw new HttpError(res.status, body);
  }

  return body as T;
}
