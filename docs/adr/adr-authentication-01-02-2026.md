# ADR: Authentication Provider Comparison (WorkOS vs Auth0)

| Date | Status |
| --- | --- |
| 2026-02-01 | Accepted |

## Context
We need sign-up and sign-in for a private, pre-launch app and prefer a free tier until revenue justifies paid service. The implementation should be fast to integrate with a React + Vite app and scalable as usage grows.

## Options Considered
1. WorkOS AuthKit + User Management
2. Auth0 (Universal Login + React SDK)

## Comparison

| Criteria | WorkOS AuthKit + User Management | Auth0 (Universal Login + React SDK) |
| --- | --- | --- |
| Free tier cost and limit | $0/month for up to 1,000,000 monthly active users (MAUs). | $0/month for up to 25,000 MAUs. |
| Paid tier scaling model | $2,500/month per additional 1,000,000 MAUs beyond free tier. | Essentials starts at $35/month for up to 500 MAUs; Professional starts at $240/month for up to 500 MAUs; Enterprise is custom. |
| B2B SSO / enterprise add-ons | SSO priced per connection (starts at $125 per connection/month). Directory Sync priced similarly. | Enterprise plan supports custom tiers and enterprise features; pricing is custom. |
| Signup/signin UX | Hosted AuthKit UI; app redirects users to AuthKit and exchanges an authorization code for a user/session. | Universal Login hosted by Auth0; React SDK uses loginWithRedirect, and signup can be hinted via `screen_hint=signup` on `/authorize`. |
| Backend requirement | Requires server endpoints for sign-in/sign-out and authorization code exchange. | SPA quickstart can be implemented client-side with the Auth0 React SDK; backend optional for basic login/logout. |
| Ease of implementation (React app) | Requires frontend + backend wiring for redirects and code exchange; more setup but hosted UI. | Strong React quickstart and SDK; straightforward Auth0Provider + loginWithRedirect flow. |
| Scalability vs revenue growth | Large free tier (1M MAUs) delays paid spend; pricing scales in large blocks, suitable for high-growth apps. | Free tier is smaller; paid tiers start earlier at low MAU counts, but scale via higher MAU selections and Enterprise tiers. |

## Notes / Interpretation
- WorkOS is attractive if we expect a high MAU ceiling while still staying free for a long time, but it requires backend integration.
- Auth0 offers a very quick React integration and a smaller free MAU cap, so costs may begin earlier if MAUs grow beyond 25k.

## Decision
Select Auth0 for initial authentication. The React SPA integration is straightforward and well-supported, which reduces implementation time for a private, pre-launch app. We will structure the auth layer behind an abstraction so that swapping providers later is feasible if cost or requirements change.

## Consequences
- Implement Auth0 via an adapter that conforms to a provider-agnostic auth interface.
- Keep Auth0-specific configuration and SDK usage isolated to the adapter.
- Future migration to another provider should be limited to swapping the adapter and updating environment/config keys.
- Auth0 credentials must be supplied via environment variables and never committed; `.env.example` documents required keys.

## References
```
https://workos.com/pricing
https://workos.com/docs/authkit/authkit
https://workos.com/docs/authkit/hosted-ui
https://workos.com/docs/authkit/react
https://auth0.com/pricing
https://dev.auth0.com/docs/quickstart/spa/react
https://dev.auth0.com/docs/quickstart/spa/react/interactive
https://auth0.com/docs/universal-login
https://auth0.com/docs/authenticate/login/auth0-universal-login/universal-login-vs-classic-login/universal-experience
```
