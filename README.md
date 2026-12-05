# NEXORA

A dark, premium bilingual-ready knowledge and AI tools platform starter built with Next.js, MongoDB, and an optional OpenAI API integration.

## Included in this first working MVP
- Premium dark responsive landing page
- Articles listing and article detail pages
- AI tools: summarizer, writing assistant, idea generator, translator
- MongoDB-backed registration and login with hashed passwords and HTTP-only JWT cookie
- First registered user becomes admin (or set `ADMIN_EMAIL`)
- Admin dashboard to publish articles
- Arabic-first interface and SEO metadata

## Requirements
- Node.js 18.17+
- MongoDB Atlas account / connection string
- Optional OpenAI API key for live AI tools

## Run locally
1. Extract the project.
2. Open a terminal in the project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI`, `JWT_SECRET`, and optionally `OPENAI_API_KEY`.
5. Start:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000

## Seed starter articles
After configuring `.env.local`, run:
```bash
node --env-file=.env.local scripts/seed.mjs
```
If your Node version does not support `--env-file`, export the variables in your terminal and run `node scripts/seed.mjs`.

## First admin
The first account created in an empty database is assigned the `admin` role. For safer production setup, set `ADMIN_EMAIL` before creating the intended administrator account. Do not expose the admin credentials.

## Deploy
- Push the repository to GitHub.
- Import it into Vercel.
- Add the same environment variables in Vercel project settings.
- Set the production MongoDB network access appropriately.
- Deploy and test registration, login, article publishing, and AI API calls.

## Important production checklist
This is a functional starter, not yet a fully audited commercial platform. Before public launch:
- Add rate limiting and abuse protection to auth and AI routes.
- Add email verification, password reset, CSRF review, and account deletion.
- Add bilingual content management and true English translations.
- Add a usage ledger / credits and enforce quotas before enabling paid AI usage.
- Integrate a payment provider available for your business and country.
- Add privacy policy, terms, cookie notice, and content editorial workflow.
- Have medical, legal, and financial content reviewed by qualified professionals.
- Configure backups, monitoring, logging, and security headers.
- Add automated tests and accessibility review.

## Notes
- Never commit `.env.local` or API keys.
- AI usage can incur provider charges. Set provider-side budgets and limits.
- No payment processing or AdSense integration is included yet; those require business/account setup and approval.
