# auth-bootstrap

Minimal og fungerende bootstrap for autentisering og autorisering med:

- React (OIDC)
- Keycloak
- ASP.NET Core Web API
- JWT Bearer authentication
- Docker Compose (Postgres + Keycloak + API)

Dette repoet er ment som en **grunnmur / referanse**, ikke et ferdig produkt.

---

## 🧱 Repository structure

auth/
├─ api/ # ASP.NET Core Web API
├─ web/ # React frontend (OIDC)
├─ infra/ # Keycloak + Postgres init
└─ docker-compose.yml

---

## 🚀 Quick start

docker compose up --build

Tjenester:

- Web: http://localhost:3000
- API: http://localhost:8080
- Keycloak: http://localhost:8081

---

## 🔐 Autentisering

- React logger inn via Keycloak (OIDC Authorization Code Flow)
- Access token brukes mot API (Authorization: Bearer <token>)
- API validerer:
  - signatur
  - issuer
  - audience
  - token lifetime

---

## 🧪 Test API

Health (åpen):
GET http://localhost:8080/health

Protected endpoint:
GET http://localhost:8080/api/me
Authorization: Bearer <access_token>

- Uten token → 401
- Med gyldig token → 200

---

## 🎯 Formål med repoet

- Verifisere full auth-flyt end-to-end
- Tjene som bootstrap / template for nye prosjekter
- Unngå å måtte løse OIDC + JWT + Docker på nytt hver gang

Når dette fungerer, kan repoet:

- klones og bygges videre på
- eller kopieres inn i et større system

---

## 📝 Notater

- Konfigurasjon er bevisst enkel og dev-orientert
- Issuer/authority håndteres eksplisitt pga Docker + localhost
- Ikke ment som endelig produksjonsoppsett
