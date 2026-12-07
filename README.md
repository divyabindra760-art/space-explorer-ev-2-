# Celestial Odyssey — Space Explorer

An interactive astronomical exploration platform built with **React 19**, **Vite**, **React Router v7**, **Context API**, and **Jest + React Testing Library** covering Front End Engineering-II (25CSE0203) **Topics 1–90**.

---

## Features

- **Home & Cosmic Hero**: Platform overview with live ISS altitude telemetry.
- **Space Exploration Dashboard (`/dashboard`)**: Tested dashboard component set featuring KPI stat cards, live ISS telemetry summary, planetary classification filter grid, recent mission activity, space activity summary, and quick exploration shortcuts.
- **Solar System Explorer (`/planets`, `/planet/:id`)**: Searchable, filterable, and sortable 8-planet catalog with detailed orbital & Earth-comparison metrics.
- **Constellation Explorer (`/constellations`)**: Star catalog with debounced search, hemisphere/season filters, pagination, and mythology modals.
- **ISS Live Tracker (`/iss`)**: Real-time orbital telemetry polling with an HTML5 `<canvas>` equirectangular radar map and offline orbital fallback.
- **NASA Astronomy Picture of the Day (`/apod`)**: Date-navigable NASA APOD viewer with `AbortController` cancellation, zoom modal, and curated offline fallback.
- **Astronomy Mission Log (`/mission-log`)**: Full CRUD observation journal with controlled validated forms, debounced search, sorting, pagination, and `localStorage` persistence.
- **Daily Space Quiz (`/quiz`)**: 10-question astrophysics quiz with score explanations and persistent personal best tracking.
- **Saved Cosmos (`/favorites`)**: Cross-app favorites collection synchronized via React Context API.
- **Performance & Reliability**: Route-level code splitting via `React.lazy` & `Suspense`, `React.memo`/`useMemo`/`useCallback`, `ErrorBoundary`, and accessible dark/light theme switching.

---

## 1. Project Setup

1. Ensure **Node.js (v20+)** and **npm (v10+)** are installed:
   ```bash
   node -v
   npm -v
   ```
2. Clone or extract the repository and move into the project directory:
   ```bash
   cd space-explorer-ev-2--main
   ```

---

## 2. Installing Dependencies

```bash
npm install
```

---

## 3. Running the Development Server

Start the Vite dev server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5173`).

---

## 4. Running Tests

The project uses **Jest** and **React Testing Library** (`jest.config.cjs`, `babel.config.cjs`, `src/setupTests.js`).

- Run the full test suite once:
  ```bash
  npm test -- --watchAll=false
  ```
- Run tests in watch mode:
  ```bash
  npm run test:watch
  ```
- Run tests with a coverage report:
  ```bash
  npm run test:coverage
  ```

---

## 5. Running ESLint

Check code quality, React Hooks rules, and test globals across the codebase:

```bash
npm run lint
```

---

## 6. Creating a Production Build

Generate an optimized, code-split production bundle in `dist/`:

```bash
npm run build
```

---

## 7. Previewing a Production Build

Serve and verify the `dist/` production bundle locally before deploying:

```bash
npm run preview
```

---

## 8. Environment Configuration

The application works **out of the box without any `.env` file** by falling back to safe public defaults in `src/config/env.js`.

To customize public configuration locally:

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Update any Vite-prefixed (`VITE_*`) variables as needed:
   ```env
   VITE_NASA_API_KEY=DEMO_KEY
   VITE_ISS_API_URL=https://api.wheretheiss.at/v1/satellites/25544
   VITE_NASA_APOD_URL=https://api.nasa.gov/planetary/apod
   VITE_APP_NAME=Space Explorer
   ```

> **Security Note:** All `VITE_*` variables are statically embedded into client-side JavaScript by Vite. Never store private API secrets, database credentials, or server tokens in `VITE_*` variables. `.env` and `.env.local` are listed in `.gitignore`.

---

## 9. Deploying to Vercel

This repository includes [`vercel.json`](./vercel.json) configured for Vite builds and SPA client-side routing rewrites (`/(.*) -> /index.html`).

### Option A: Vercel Dashboard (Git Integration)
1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Verify the settings (auto-detected from `vercel.json`):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. *(Optional)* Add `VITE_NASA_API_KEY` under **Project Settings -> Environment Variables**.
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

---

## 10. Deploying to Netlify

This repository includes [`netlify.toml`](./netlify.toml) configured with `npm run build`, publish directory `dist`, and SPA fallback redirects (`/* -> /index.html` with HTTP `200`).

### Option A: Netlify Dashboard (Git Integration)
1. Push the repository to GitHub/GitLab/Bitbucket.
2. Select **Add new site -> Import an existing project** in [Netlify](https://app.netlify.com/).
3. Build settings are read automatically from `netlify.toml`:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. *(Optional)* Add `VITE_NASA_API_KEY` under **Site configuration -> Environment variables**.
5. Click **Deploy site**.

### Option B: Netlify CLI
```bash
npm i -g netlify-cli
netlify deploy --build --prod
```

---

## Documentation

- [VIVA_GUIDE.md](./VIVA_GUIDE.md) — Complete syllabus alignment guide covering **Topics 1–90** (Core React, Advanced Hooks/Context/CRUD, Testing, Performance Optimization, Production Readiness, and Final Capstone Project).
