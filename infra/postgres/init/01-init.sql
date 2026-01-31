-- Opprett brukere (roller)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'keycloak_user') THEN
    CREATE ROLE keycloak_user LOGIN PASSWORD 'keycloak_password';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'reminder_user') THEN
    CREATE ROLE reminder_user LOGIN PASSWORD 'reminder_password';
  END IF;
END $$;

-- Rettigheter på databaser
GRANT ALL PRIVILEGES ON DATABASE keycloak TO keycloak_user;
GRANT ALL PRIVILEGES ON DATABASE reminder TO reminder_user;
