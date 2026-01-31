import { useEffect, useState } from 'react';
import { userManager } from './oidc';

export function AuthCallback() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        await userManager.signinRedirectCallback();
        window.location.replace('/protected');
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('Auth callback feilet');
        }
      }
    })();
  }, []);

  if (error) {
    return <div>Innlogging feilet: {error}</div>;
  }

  return <div>Logger inn…</div>;
}
