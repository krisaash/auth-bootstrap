#!/usr/bin/env bash
set -e

# create databases if missing (idempotent)
if ! psql -U "$POSTGRES_USER" -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='keycloak'" | grep -q 1; then
  createdb -U "$POSTGRES_USER" keycloak
fi

if ! psql -U "$POSTGRES_USER" -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='reminder'" | grep -q 1; then
  createdb -U "$POSTGRES_USER" reminder
fi
