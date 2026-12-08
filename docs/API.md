# API overview
Base URL: `http://localhost:4000/api`. JSON requests. Authenticated endpoints require `Authorization: Bearer <JWT>`.

## Auth
- `POST /auth/otp/request` `{phone}` — E.164 phone; dev OTP logged only to backend console.
- `POST /auth/otp/verify` `{phone,code}` — returns JWT and public profile.
- `GET /auth/me` — current profile.

## Games & wallet (JWT)
- `POST /games/play` `{game:"spin"|"scratch",idempotencyKey:<UUID>}` — server RNG, published probabilities, budget-capped campaign reward.
- `GET /games/history`
- `GET /wallet` — derived test ledger totals; no client balance writes.
- `GET /wallet/transactions` — immutable ledger history.
- `POST /payouts` — intentionally returns 503 in this build. No payout status is fabricated.

## Admin (JWT + admin role)
- `GET /admin/overview`
- `GET /admin/users`
- `PATCH /admin/campaigns/:id` `{status:"active"|"paused"|"closed"}`

The initial migration creates odds and a test-funded campaign. Change admin role only via a secure operator process; do not promote users through public endpoints. Production API should also add SMS provider integration, CAPTCHA/bot signals, destination encryption/key rotation, KYC, approval workflow, provider webhooks with signature verification, reconciliation, and independent review before any payout launch.
