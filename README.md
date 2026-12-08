# Spin King

A mobile-first, free-to-play rewards demo built with React/Vite, Tailwind, Capacitor, Express, and PostgreSQL. **The included build uses non-redeemable TEST coins only. Cash rewards, deposits, and payouts are disabled.** Do not enable real-money features until legal review, age/KYC controls, provider approval, tax handling, state restrictions, and responsible-play controls are implemented and verified.

## Monorepo
- `frontend/` React, Vite, Tailwind, Framer Motion, Capacitor Android shell
- `backend/` Express API, PostgreSQL ledger, OTP auth, reward campaign accounting, admin endpoints
- `database/migrations/` schema and seed campaign
- `docs/API.md` API overview

## Requirements
Node.js 20+, npm, PostgreSQL 15+. Copy `.env.example` to `backend/.env`, set a strong `JWT_SECRET`, create the configured database, then:

```sh
cd backend && npm install && npm run migrate && npm run dev
# in another terminal
cd frontend && npm install && npm run dev
```
Frontend defaults to `http://localhost:5173`, API to `http://localhost:4000`. Dev OTP delivery prints the one-time code to the backend console only in development; configure an approved SMS provider for production. The seed campaign is explicitly test-funded and awards non-redeemable test coins.

## Android (Capacitor)
```sh
cd frontend
npm install
npm run build
npx cap add android # first time only; requires Android Studio/SDK
npx cap sync android
npx cap open android
```
Set `VITE_API_URL` to a reachable HTTPS API before building the Android app. Never ship secrets in Vite variables.

## Security and scope
- Wallet totals are derived from append-only ledger entries; clients cannot write balances.
- Reward selection, configured odds, daily limits, campaign budget reservations, and ledger writes run on the server in DB transactions.
- OTPs are hashed, short-lived, and single-use; JWTs are signed server-side.
- Rate limits, Helmet, input validation, admin role checks, idempotency constraints, audit records, and row locks are included.
- Payout routes are deliberately unavailable. `payoutService` rejects requests unless a compliant, approved provider implementation and production controls are supplied. There is no fake payout success or invented provider transaction ID.
- Do not interpret displayed coin conversion as a cash promise. Test coins are not currency, deposits, or redeemable value.

Run checks: `cd backend && npm test`; `cd frontend && npm test && npm run build`.

## Deployment
Deploy the backend and PostgreSQL in a private network; set secrets through the platform secret manager, run migrations as a release step, enforce HTTPS, set CORS allowlist and secure proxy configuration, and monitor audit/fraud logs. Deploy frontend static assets separately and configure `VITE_API_URL`. For Android, use signed release builds and review Play policies. Before any real-money launch, obtain jurisdiction-specific legal advice and provider approval; implement KYC/age checks, tax reporting, funding reconciliation, state restrictions, responsible-play controls, and independent security review. No real-money launch is enabled here.
