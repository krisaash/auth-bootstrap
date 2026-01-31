import { useOidcUser } from '../auth/useOidcUser';
import { useAuthActions } from '../auth/useAuthActions';
import { ReactElement } from 'react';

export function Protected(): ReactElement {
  const { isLoading, isAuthenticated, user, accessToken } = useOidcUser();
  const { logout } = useAuthActions();

  if (isLoading) return <div>Loading…</div>;
  if (!isAuthenticated) return <div>Ikke innlogget</div>;

  return (
    <div>
      <h1>Protected</h1>
      <div>
        Innlogget som: {user?.profile?.preferred_username ?? user?.profile?.sub}
      </div>
      <div>Har access token: {accessToken ? 'JA' : 'NEI'}</div>
      <button onClick={logout}>Logg ut</button>
    </div>
  );
}
