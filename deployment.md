# EVENTRA Deployment Guide

## 1. Project overview

EVENTRA is a client rendered event discovery and booking prototype. It can run with local seed data for demonstrations, or load events, accounts, bookings, saved events, and transactions from a separately deployed backend. Demo payment processing is simulated and must not be used to accept real payments.

## 2. Technology stack and detected versions

- React 19 with React Router 7
- Vite 6, Tailwind CSS 4 and `@tailwindcss/vite`
- JavaScript ES modules, Framer Motion 12, Lucide React
- `package-lock.json` is the npm lockfile. Exact resolved dependency versions are recorded there.
- Vercel builds the static Vite output in `dist`.

## 3. System requirements

Use a currently supported Node.js LTS release (Node 20 or newer recommended) and npm 10 or newer. Confirm installed versions with `node --version` and `npm --version`.

## 4. Project folder structure

```text
src/
  animations/       Motion and canvas effects
  components/       Shared UI and landing page sections
  config/           Public environment and API endpoint configuration
  context/          Authentication and event state providers
  data/             Seed events and static design content
  pages/            Route page components
  services/         API client, auth, event and demo payment services
deployment.md       This deployment guide
vite.config.js      Vite and Tailwind plugin setup
vercel.json         SPA route fallback for direct URL access
```

## 5. Install dependencies

From the project directory:

```bash
npm ci
```

Use `npm install` only when intentionally changing dependencies or when no lockfile exists.

## 6. Local development setup

Copy `.env.example` to `.env`, then run:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Stop the server with Ctrl+C. `.env` changes require restarting Vite.

## 7. Environment variables

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_ENABLE_SEED_DATA` | `true` uses local demo data; `false` uses configured API services | `true` |
| `VITE_API_BASE_URL` | Public backend API base URL, required when seed mode is off | `https://api.example.com/api` |
| `VITE_API_TIMEOUT_MS` | Browser request timeout in milliseconds | `10000` |

Vite exposes `VITE_` variables in the browser bundle. Never put passwords, private API keys, database credentials, or server tokens in these variables. Backend secrets belong on the backend only. `.env` is excluded from git; commit `.env.example` without secret values.

## 8. Seed data enable/disable

For local demonstrations, set `VITE_ENABLE_SEED_DATA=true`. The event, auth, saved event, booking, and transaction demo state stays in the browser. Demo login is available through the on-page sample-account button.

For backend mode, set `VITE_ENABLE_SEED_DATA=false` and provide `VITE_API_BASE_URL`. No sample event or local booking records are used. Empty API arrays render empty states; request failures show an error state. Existing endpoint paths are centralized in `src/config/api.js` and response mapping is in `src/services/eventService.js`.

## 9. Configure a future backend

Implement the configured paths in `src/config/api.js` (`/auth/login`, `/auth/signup`, `/auth/me`, `/events`, `/saved-events`, `/bookings`, `/payments/process`, and `/transactions`). Return JSON arrays or objects with `data`, `events`, `savedIds`, `bookings`, or `transactions` properties as appropriate. Set permissive CORS only for the deployed frontend origin. The frontend sends bearer tokens when present. Define real payment authorization and order confirmation on the backend; the current payment UI only simulates payments in seed mode.

## 10. Production build

```bash
npm ci
npm run build
npm run preview
```

Vite writes production assets to `dist`. The preview command serves that output locally; it is not a production web server.

## 11. Create a Vercel account

1. Visit [vercel.com](https://vercel.com/) and create or sign in to an account.
2. Connect the GitHub account that will own the repository.
3. Verify the project repository is accessible to Vercel.

## 12. Create a GitHub repository

Create an empty repository on GitHub. Do not initialize it with a README if this local project already has files. Ensure `.env` remains untracked.

## 13. Initialize and push with Git

If the directory is not already a repository, run:

```bash
git init
git branch -M main
git add .
git commit -m "Initial EVENTRA frontend"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If a remote or commit already exists, inspect `git remote -v` and `git status` first; do not repeat initialization or overwrite repository history. The `.gitignore` excludes `.env*` local files, `node_modules`, build output, and Vercel metadata.

## 14. Connect GitHub to Vercel

1. In Vercel, choose **Add New → Project**.
2. Select **Import Git Repository** and authorize the repository if prompted.
3. Choose the EVENTRA repository and continue.

## 15. Vercel project settings

Vercel should detect Vite. Confirm these settings:

- Framework preset: **Vite**
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root (the directory containing `package.json`)

`vercel.json` rewrites application paths to `index.html` so React Router pages can be opened directly or refreshed.

## 16. Production environment variables

In **Project → Settings → Environment Variables**, add the `VITE_` values for Production. Seed demonstration deployment uses `VITE_ENABLE_SEED_DATA=true`; backend deployment uses `false` and the HTTPS API URL. Add the same variables to Preview and Development if those environments need them. Redeploy after changing build-time variables.

## 17. Deploy

The initial import starts a deployment. Wait for the Vercel build to finish, then open the assigned `*.vercel.app` domain. A successful build does not mean an unconfigured backend or real payments are available.

## 18. Test the deployed application

Open `/`, `/login`, and `/dashboard` (dashboard redirects to login when signed out). Sign in in seed mode and check `/dashboard`, `/saved`, `/bookings`, `/transactions`, `/checkout`, and `/payment`. Open an unknown path and refresh it to verify the 404 and SPA fallback. In backend mode check API CORS, login, empty responses, and unavailable-backend messaging.

## 19. Custom domain

In **Project → Settings → Domains**, add the domain, follow Vercel's DNS instructions at your registrar, then wait for Vercel to verify DNS and issue TLS. Keep the `vercel.app` domain available for diagnostics.

## 20. Troubleshooting

- **Build fails:** confirm Node version, run `npm ci`, then `npm run build` locally and inspect the Vercel build log.
- **Nested route returns 404:** confirm `vercel.json` is included and the Vercel project root is correct.
- **API request fails:** confirm the public API URL, deployed backend availability, HTTPS, expected endpoint paths, and backend CORS allowlist.
- **Live mode reports missing API URL:** set `VITE_API_BASE_URL` for the Vercel environment and redeploy.
- **Old environment values appear:** Vite embeds values at build time; update the variable and trigger a new deployment.
- **Images are unavailable:** event photography references Unsplash URLs and therefore requires network access to Unsplash.

## 21–22. Update and redeploy

Make and review changes locally, then run `npm run build`. Commit and push:

```bash
git add .
git commit -m "Update frontend functionality"
git push origin main
```

Vercel automatically builds and deploys pushes to the connected production branch. Pushes to other branches create Preview deployments when enabled in Vercel.

## 23. Backend rollout

Deploy the backend separately, configure its CORS allowlist and API contract, then set `VITE_ENABLE_SEED_DATA=false` and `VITE_API_BASE_URL` in Vercel. Test authentication, event response shapes, save/booking mutations, and payment provider callbacks before using real customer data. The current browser token storage is not equivalent to an httpOnly cookie session; production authentication should be reviewed with the backend design.

## 24. Rollback

In Vercel **Project → Deployments**, choose a previously successful production deployment and promote/rollback to it. Revert code in Git as well if the bad commit should no longer be the branch head, then push the revert so repository and deployment history agree.

## 25. Production maintenance checklist

- Keep Node and dependencies on supported versions; review `npm audit` output before upgrades.
- Verify production build and main routes after each substantial change.
- Keep secrets in backend or Vercel server-side variables, never `VITE_` variables.
- Monitor backend availability, CORS, error rates, and authentication expiry.
- Use a real payment provider integration on a secured backend before accepting payment.
- Periodically review accessibility, responsive layouts, third-party image availability, and Vercel deployment logs.
