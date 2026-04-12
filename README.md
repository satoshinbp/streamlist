# Movie Watchlist

Personal app for discovering movies and managing a watchlist, with streaming availability filtering based on subscribed providers.

## Features

- **Watchlist** — Add/remove movies, drag-to-delete, sort by release date or popularity
- **Streaming filter** — Mark movies available on subscribed services (Netflix, etc.) by region
- **Movie search** — Search TMDB by title, add results directly to watchlist
- **People search** — Search directors and actors, view filmographies
- **Movie detail** — Overview, cast, directors, streaming providers
- **Settings** — Manage streaming subscriptions (provider + region)
- **Dark/light mode**

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| UI components | shadcn/ui (Radix UI) |
| Notifications | Sonner |
| Database | JSON files |
| External API | TMDB |
| Package manager | pnpm |

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Create `.env.local`:

```env
TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_ACCESS_TOKEN=your_tmdb_bearer_token
TMDB_ACCOUNT_ID=your_tmdb_account_id
```

Get a TMDB API key at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api).

### 3. Start dev server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── watchlist/[id]/       # POST / DELETE — add or remove movie
│   │   ├── settings/providers/   # GET / POST / DELETE — subscriptions
│   │   └── watch/providers/      # GET — TMDB provider list by region
│   ├── movies/[movieId]/         # Movie detail page
│   ├── people/[personId]/        # Person detail page
│   ├── search/                   # Movie and people search
│   └── settings/                 # Subscription management
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── watchlist.tsx             # Watchlist with sort/filter
│   ├── toolbar.tsx               # Sort and provider filter controls
│   ├── settings-form.tsx         # Add/remove provider subscriptions
│   └── ...
├── data/
│   ├── tmdb/                     # TMDB API client and types
│   ├── watchlist.ts / .json      # Persisted watchlist (array of movie IDs)
│   └── settings.ts / .json       # Persisted settings (subscribed providers)
└── lib/                          # Utilities and hooks
```

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/watchlist/[id]` | Add movie to watchlist |
| DELETE | `/api/watchlist/[id]` | Remove movie from watchlist |
| GET | `/api/settings/providers` | Get subscribed providers |
| POST | `/api/settings/providers` | Add provider subscription |
| DELETE | `/api/settings/providers` | Remove provider subscription |
| GET | `/api/watch/providers/movie?watch_region=JP` | Get available providers for a region |
| GET | `/api/watch/providers/regions` | Get all available regions |

## Linting

```bash
pnpm lint        # ESLint check
pnpm lint:fix    # ESLint auto-fix
```
