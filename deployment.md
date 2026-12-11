# EVENTRA — Deployment & Production Guide

## 1. Project Overview

**EVENTRA** is a responsive React single-page application (SPA) for event discovery, category filtering, demo ticket checkout, payment simulation, booking management, and transaction history. It is architected to run standalone using local seed data today (`VITE_ENABLE_SEED_DATA=true`) and connect cleanly to a custom REST backend API in the future (`VITE_ENABLE_SEED_DATA=false`).

---

## 2. Technology Stack and Detected Versions

| Layer | Package / Tool | Version |
| :--- | :--- | :--- |
| UI Framework | `react` / `react-dom` | `19.3.1` (spec `^19.0.0`) |
| Build Tool | `vite` | `6.4.6` (spec `^6.1.0`) |
| Vite React Plugin | `@vitejs/plugin-react` | `4.7.0` (spec `^4.3.4`) |
| Styling | `tailwindcss` / `@tailwindcss/vite` | `4.3.5` (spec `^4.0.0`) |
| Routing | `react-router-dom` | `7.18.7` (spec `^7.2.0`) |
| Animations | `framer-motion` | `12.43.0` (spec `^12.0.0`) |
| Icons | `lucide-react` | `0.475.0` (spec `^0.475.0`) |
| Language | JavaScript (ES Modules, JSX) | ES2022+ |
| Package Manager | `npm` with `package-lock.json` | `11.21.3` |

---

## 3. System Requirements

- **Node.js**: `>= 20.0.0` (LTS recommended; verified on `v26.15.0`)
- **npm**: `>= 10.0.0`
- **Git**: Any recent version (`2.40+`)
- **Browser**: Modern Chromium, Firefox, Safari, or Edge (WebGL2 supported for hero particles; gracefully degrades when WebGL2 is unavailable)

---

## 4. Project Folder Structure

```text
event/
├── .env.example                 # Template environment variables (safe to commit)
├── .env                         # Local environment variables (git-ignored)
├── .gitignore                   # Excludes node_modules, dist, .env, logs
├── index.html                   # SPA entry HTML & Google Fonts
├── package.json                 # Dependencies, engines, and npm scripts
├── package-lock.json            # Exact npm dependency lockfile
├── vercel.json                  # Vercel SPA fallback rewrite rules
├── vite.config.js               # Vite + Tailwind + manualChunks build config
├── deployment.md                # Full deployment & backend guide
├── tests/
│   └── app.test.js              # Node unit tests (env, API URLs, pricing, errors)
└── src/
    ├── App.jsx                  # ErrorBoundary, Suspense lazy routes, 404 route
    ├── main.jsx                 # React root mount
    ├── index.css                # Tailwind CSS v4 import & base dark styles
    ├── animations/              # React Bits & motion components
    │   ├── BlurText.jsx
    │   ├── CelebrationCursor.jsx
    │   ├── CurvedLoop.jsx
    │   ├── ElectricBorder.jsx
    │   ├── Particles.jsx
    │   ├── ScrollExpand.jsx
    │   ├── ScrollVelocity.jsx
    │   └── TextLoop.jsx
    ├── components/              # Shared UI, guards, states, and landing sections
    │   ├── ApiErrorState.jsx
    │   ├── BookingModal.jsx
    │   ├── CategoryFilter.jsx
    │   ├── DashboardNavbar.jsx
    │   ├── ErrorBoundary.jsx
    │   ├── EventCard.jsx
    │   ├── EventDetails.jsx
    │   ├── EventGrid.jsx
    │   ├── EventImage.jsx
    │   ├── Footer.jsx
    │   ├── LoadingState.jsx
    │   ├── Navbar.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── SearchBar.jsx
    │   └── landing/
    │       ├── CategoryShowcase.jsx
    │       ├── FeaturedEventsSection.jsx
    │       └── FinalCtaSection.jsx
    ├── config/
    │   ├── env.js               # Safe Vite env parser & seed toggle
    │   └── api.js               # Centralized API base URL & endpoint paths
    ├── context/
    │   ├── AuthContext.jsx      # Auth state + session expiration handling
    │   └── EventContext.jsx     # Events, saved items, checkout, bookings, txns
    ├── data/
    │   └── events.js            # Sample seed event catalog & categories
    ├── pages/
    │   ├── LandingPage.jsx
    │   ├── LoginPage.jsx
    │   ├── Dashboard.jsx
    │   ├── CheckoutPage.jsx
    │   ├── PaymentPage.jsx
    │   ├── PaymentSuccessPage.jsx
    │   ├── MyBookings.jsx
    │   ├── SavedEvents.jsx
    │   ├── TransactionHistory.jsx
    │   └── NotFoundPage.jsx
    └── services/
        ├── apiClient.js         # Fetch wrapper (timeouts, auth, JSON/FormData, errors)
        ├── authService.js       # Seed vs live backend auth adapter
        ├── demoPaymentService.js# Checkout totals & simulated demo payment
        └── eventService.js      # Seed vs live backend event/booking adapter
```

---

## 5. Installation Instructions

1. Clone or open the project directory:
   ```bash
   cd event
   ```
2. Install exact locked dependencies:
   ```bash
   npm ci
   ```
   *(Or use `npm install` during initial local setup.)*

---

## 6. Local Development Setup

1. Copy `.env.example` to `.env` if `.env` does not already exist:
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (default `http://localhost:5173`).

---

## 7. Environment Variables Explanation

All frontend environment variables use Vite's `VITE_` prefix and are embedded at build time. **Never store secret keys, database passwords, or private API tokens in `VITE_*` variables.**

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_ENABLE_SEED_DATA` | `true` | Enables (`true`) or disables (`false`) local sample seed data mode. |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL for your backend API when seed mode is disabled. |
| `VITE_API_TIMEOUT_MS` | `10000` | Request timeout in milliseconds before aborting hung API requests. |

---

## 8. Seed Data Enable / Disable Instructions

EVENTRA supports two cleanly separated operating modes controlled via `VITE_ENABLE_SEED_DATA`:

- **Seed Mode (`VITE_ENABLE_SEED_DATA=true`)**:
  - Loads predefined sample events from `src/data/events.js`.
  - Uses local browser storage (`localStorage`) for demo login (`demo@eventra.in` / `eventra123`), saved events, checkout drafts, demo bookings, and demo transactions.
  - Ideal for frontend previews, Vercel static demos, and UI testing without a backend.
- **Backend API Mode (`VITE_ENABLE_SEED_DATA=false`)**:
  - Disables all local seed/fake records.
  - Fetches events, authentication, saved items, bookings, and transactions directly from `VITE_API_BASE_URL` via `src/services/apiClient.js`.
  - Displays clean empty states when your database has zero rows, and friendly retryable error banners if the backend is offline or misconfigured.

To switch modes locally, update `.env` and restart `npm run dev` (or update the variable in Vercel and trigger a redeploy).

---

## 9. API Backend Configuration

All endpoint paths live in `src/config/api.js`:

- `POST /auth/login`
- `POST /auth/signup`
- `POST /auth/logout`
- `GET /auth/me`
- `GET /events`
- `GET /events/:id`
- `GET /saved-events`
- `POST /saved-events/:id/toggle`
- `GET /bookings`
- `POST /bookings`
- `DELETE /bookings/:id`
- `GET /transactions`

To adapt to different backend routes, edit only `src/config/api.js`—individual pages and UI components contain zero hardcoded API URLs.

---

## 10. Production Build Instructions

1. Run unit tests:
   ```bash
   npm test
   ```
2. Create an optimized production build inside `dist/`:
   ```bash
   npm run build
   ```
3. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

---

## 11. Vercel Account Setup

1. Go to [https://vercel.com](https://vercel.com) and sign up or log in using your **GitHub** account.
2. Grant Vercel access to the GitHub repositories you plan to deploy.

---

## 12. GitHub Repository Setup

1. Log in to [https://github.com](https://github.com) and click **New repository**.
2. Name the repository (for example, `eventra-web`), choose **Public** or **Private**, and leave **Initialize with README** unchecked.
3. Copy the repository HTTPS URL (e.g. `https://github.com/<your-username>/eventra-web.git`).

---

## 13. Pushing the Project to GitHub

Run these commands inside the `event` project folder:

```bash
git init
git branch -M main
git status
```
Verify `.env`, `node_modules/`, and `dist/` are **not** listed as tracked or staged files (`.gitignore` excludes them automatically). Then commit and push:

```bash
git add .
git commit -m "Initial production-ready EVENTRA commit"
git remote add origin https://github.com/<your-username>/eventra-web.git
git push -u origin main
```

---

## 14. Connecting GitHub with Vercel

1. In the Vercel Dashboard, click **Add New... → Project**.
2. Select your `eventra-web` repository from the GitHub import list and click **Import**.

---

## 15. Configuring Vercel Project Settings

Vercel automatically detects Vite. Confirm these exact settings:

- **Framework Preset**: `Vite`
- **Root Directory**: `./` (or `event` if pushed inside a subfolder)
- **Install Command**: `npm ci` (or `npm install`)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node.js Version**: `20.x` (or `22.x` in Project Settings → General → Node.js Version)

---

## 16. Configuring Production Environment Variables

In Vercel **Project Settings → Environment Variables**, add:

- For immediate demo deployment without a backend:
  - `VITE_ENABLE_SEED_DATA` = `true`
  - `VITE_API_TIMEOUT_MS` = `10000`
- When connecting a live backend:
  - `VITE_ENABLE_SEED_DATA` = `false`
  - `VITE_API_BASE_URL` = `https://api.yourdomain.com/api`
  - `VITE_API_TIMEOUT_MS` = `10000`

*(Remember: changing `VITE_*` variables requires redeploying because Vite inlines them at build time.)*

---

## 17. Deploying the Project

1. Click **Deploy** in Vercel.
2. Wait ~30–60 seconds for `npm run build` to finish.
3. Once complete, Vercel provides your live production URL (e.g. `https://eventra-web.vercel.app`).

---

## 18. Testing the Deployed Application

After deployment, verify on desktop and mobile:

1. Open `/` — verify hero particles, floating posters, ScrollVelocity marquee, categories, featured events, and footer CurvedLoop load cleanly.
2. Refresh directly on `/login`, `/dashboard`, `/bookings`, and `/non-existent-route` — verify `vercel.json` serves the SPA cleanly and `/non-existent-route` renders the custom **404 Page Not Found** screen.
3. Test Login (`demo@eventra.in` / `eventra123` in seed mode), Browse Events, Search/Filter, Event Details → Checkout → Payment → Payment Success → My Bookings → Transaction History.
4. Check Browser DevTools Console for zero uncaught errors.

---

## 19. Custom Domain Configuration

1. Open **Project Settings → Domains** in Vercel.
2. Enter your custom domain (e.g. `eventra.yourdomain.com` or `yourdomain.com`) and click **Add**.
3. Update your DNS provider with the `A` or `CNAME` record displayed by Vercel.
4. Wait for SSL certificate provisioning (automatic via Let's Encrypt).

---

## 20. Troubleshooting Common Deployment Errors

| Issue | Likely Cause | Fix |
| :--- | :--- | :--- |
| **404 on page refresh** (`/dashboard`, `/login`) | Missing SPA rewrite rules | Ensure `vercel.json` is committed at the project root. |
| **Build fails on Node version** | Older Node image selected | Set Node.js Version to `20.x` or `22.x` in Vercel Project Settings. |
| **Changes to `.env` don't apply** | Vite reads `VITE_*` only at build time | Update variables in Vercel UI and trigger a **Redeploy**. |
| **CORS errors in Backend Mode** | Backend missing Vercel origin in CORS allowlist | Allow your `https://*.vercel.app` and custom domain origins in backend CORS headers. |
| **Blank page / missing assets** | Incorrect `Output Directory` | Confirm Output Directory is `dist` and Build Command is `npm run build`. |

---

## 21. How to Update the Project After Deployment

1. Make and test your edits locally (`npm test` and `npm run build`).
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update frontend functionality"
   git push origin main
   ```

---

## 22. How to Redeploy New Changes

- **Automatic Redeploy**: Every push to `main` automatically triggers a Production deployment on Vercel, while pushes to feature branches create isolated **Preview Deployments**.
- **Manual Redeploy**: In Vercel **Deployments**, open the `•••` menu on any build and click **Redeploy** (use after updating Environment Variables).

---

## 23. How to Configure a Future Backend

1. Deploy your REST API (Node/Express, Django, FastAPI, Go, etc.) with HTTPS and CORS enabled for your Vercel domain.
2. Update `src/config/api.js` if your route paths differ from the defaults.
3. In Vercel Environment Variables, set `VITE_ENABLE_SEED_DATA=false` and `VITE_API_BASE_URL=https://your-api-url/api`.
4. Redeploy on Vercel.

---

## 24. Rollback Instructions

1. In Vercel, open your project's **Deployments** tab.
2. Locate the last known healthy Production deployment.
3. Click the `•••` menu → **Promote to Production** (or **Instant Rollback**).
4. Vercel switches traffic back within seconds without rebuilding.

---

## 25. Production Maintenance Checklist

- [ ] Run `npm audit` monthly and patch moderate/high vulnerabilities.
- [ ] Run `npm test` and `npm run build` before merging to `main`.
- [ ] Keep `.env` untracked in `.gitignore` and rotate backend secrets server-side.
- [ ] Verify Vercel Analytics / Web Vitals and check Console logs after major updates.
- [ ] Test direct URL refresh and 404 routes after adding new pages to `src/App.jsx`.
