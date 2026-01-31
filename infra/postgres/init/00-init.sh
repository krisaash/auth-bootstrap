#!/usr/bin/env bash
set -e

# Opprett DB-er (på fresh init finnes de ikke).
# Hvis du kjører scriptet på nytt og DB allerede finnes, så ignorerer vi feilen.
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "postgres" <<'SQL'
CREATE DATABASE keycloak;
CREATE DATABASE reminder;
SQL
