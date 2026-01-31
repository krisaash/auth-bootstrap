import React from 'react';
import { useMe } from '../hooks/useMe';
import { userManager } from '../auth/oidc';

export function Protected() {
  const meQuery = useMe();

  if (meQuery.isPending) return <div>Loading…</div>;

  if (meQuery.isError) {
    const msg = meQuery.error.message;
    const code = msg.startsWith('HTTP ') ? Number(msg.slice(5)) : undefined;

    return (
      <div>
        <p>API error: {msg}</p>
        {code === 401 && (
          <button onClick={() => userManager.signinRedirect()}>
            Logg inn på nytt
          </button>
        )}
      </div>
    );
  }

  const me = meQuery.data; // ✅ aldri undefined her

  return (
    <div>
      <h2>Me</h2>
      <p>
        <b>Authenticated:</b> {String(me.isAuthenticated)}
      </p>
      {me.preferredUsername && (
        <p>
          <b>User:</b> {me.preferredUsername}
        </p>
      )}
      {me.email && (
        <p>
          <b>Email:</b> {me.email}
        </p>
      )}
      {me.claims?.length ? (
        <>
          <h3>Claims</h3>
          <ul>
            {me.claims.map((c, idx) => (
              <li key={idx}>
                <code>{c.type}</code>: {c.value}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
