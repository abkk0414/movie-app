# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server at http://localhost:5173
- `npm run build` — type-check with `tsc` then produce a production build via `vite build`
- `npm run preview` — serve the built `dist/` locally

There is no test script and no standalone lint script. ESLint runs automatically during `npm run dev` / `npm run build` via `vite-plugin-eslint` (see `vite.config.ts`) — lint errors surface in the dev server overlay and fail the build.

## Required environment

The app will load its UI shell without these, but all movie/TV data will 404. Create `.env` in the repo root:

```
VITE_API_KEY=<tmdb-api-key>
VITE_TMDB_API_BASE_URL=https://api.themoviedb.org/3
```

Optional: `VITE_GA_MEASUREMENT_ID`, `VITE_GOOGLE_AD_CLIENT`, `VITE_GOOGLE_AD_SLOT` — if unset, analytics/ads are skipped gracefully (see `src/utils/config.ts` and the guard in `src/App.tsx`).

## Architecture

This is a **client-only** SPA. There is no backend, no auth, no database. All content comes live from TMDB; the app is a styled front-end over that public API.

### Data layer — Redux Toolkit Query is API-only

Redux Toolkit exists in this repo *exclusively* for data fetching via RTK Query. There is no Redux store for application state.

- `src/services/TMDB.ts` defines the single `tmdbApi` with two endpoints: `getShows` (list + search + similar) and `getShow` (detail with `append_to_response=videos,credits`). Components consume `useGetShowsQuery` / `useGetShowQuery`.
- `src/main.tsx` wraps the app in `<ApiProvider api={tmdbApi}>` rather than `<Provider store={...}>` — this is deliberate. **Do not add a `configureStore` or slices here.** If you need app state, follow the Context pattern below.

### App state — React Context

Two providers handle all non-API state, wired in `src/main.tsx`:

- `src/context/themeContext.tsx` — dark/light mode, persisted via `saveTheme`/`getTheme` in `src/utils/helper.ts` (raw `localStorage`).
- `src/context/globalContext.tsx` — video modal (trailer playback), sidebar visibility, and the fetch that resolves a title's YouTube trailer ID.

When adding new app state, create another Context following these as templates.

### Routing

`src/App.tsx` defines exactly four routes, all pages lazy-loaded:

```
/                 → Home
/:category/:id    → Detail      (category ∈ {movie, tv})
/:category        → Catalog     ← catch-all for any single-segment path
*                 → NotFound
```

The `/:category` route is a greedy catch-all for one-segment paths. **Any new static route (e.g. `/watchlist`) must be placed before it** or it will be swallowed. `category` is always `"movie"` or `"tv"` — this shape is threaded through URLs, props, and TMDB calls throughout the app.

### Path alias

`@/` → `src/` (configured in both `vite.config.ts` and `tsconfig.json`). All internal imports use it; prefer `@/common`, `@/context/...`, `@/services/TMDB` over relative paths.

### Styling

Tailwind only (`tailwind.config.cjs`). Dark mode is class-based (toggled by `themeContext`). Compose classes with the `cn()` helper in `src/utils/helper.ts` (clsx + tailwind-merge) rather than manual template strings — this is the established pattern.

### Component organization

- `src/common/` — reusable components shared across pages (`Header`, `Footer`, `SideBar`, `MovieCard`, `VideoModal`, `Section`, etc.). Each is a folder with an `index.tsx`; re-exported from `src/common/index.ts`.
- `src/pages/` — route-level components (`Home`, `Catalog`, `Detail`, `NotFound`).
- `src/hooks/`, `src/utils/`, `src/constants/` — cross-cutting helpers.
- Types live in `src/types.d.ts` (globally ambient — no import needed).

### Animations & carousels

Framer Motion is wrapped in `<LazyMotion features={domAnimation}>` in `main.tsx`, so use `m.*` components (not `motion.*`) to keep bundles small. Horizontal sliders on Home use `swiper` v8.

## Notes from README

Project name is **tMovies**. Live demo: https://tmovies-blush.vercel.app/. Deployment target is Vercel (`vercel.json`). UI/UX credit: adapted from Tuat Tran Anh's YouTube tutorial.

## Working standards

- Use descriptive commits that explain intent, not just changed files (example: `add trailer fallback for missing TMDB video results`).
- Make changes in small, testable steps. Run `npm run build` after each meaningful step to catch type/lint issues early.
- When behavior changes, add or update tests for that step. If no test harness exists yet, include a brief manual test checklist in the PR/commit notes.
- Follow existing patterns before introducing new abstractions:
  - RTK Query in `src/services/TMDB.ts` for API data
  - React Context for non-API app state
  - `@/` path aliases for imports
  - `cn()` helper for class composition
- Maintain code quality by keeping components focused, avoiding duplicated logic, and preserving current route/state conventions unless a refactor is explicitly requested.
