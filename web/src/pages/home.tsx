import { useOidcUser } from '../auth/useOidcUser';
import { useAuthActions } from '../auth/useAuthActions';

export function Home() {
  const { isLoading, isAuthenticated, user } = useOidcUser();
  const { login, logout } = useAuthActions();

  if (isLoading) return <div>Loading…</div>;

  return (
    <div>
      <h1>Home</h1>

      {!isAuthenticated ? (
        <button onClick={login}>Logg inn</button>
      ) : (
        <>
          <div>
            Innlogget som:{' '}
            {user?.profile?.preferred_username ?? user?.profile?.sub}
          </div>
          <button onClick={logout}>Logg ut</button>
        </>
      )}
    </div>
  );
}
