# Overview

For my personal use to find movies and register them in my watchlist.

Application Name: Movie App
Project Type: Mono Repo Fullstack Application
Key Features: Register Movie in Watchlist, Search Movies and People (Directors, Actors, etc.), Streaming Provider Filtering

# Tech Stack

## Frontend

Framework: React, Next.js
Language: TypeScript
Authentication: N/A

## Backend

DB: JSON file
Integrations: TMDB APIs (https://developer.themoviedb.org/docs/getting-started)

## Development Environment

Package Manager: pnpm
Testing Framework: N/A
Linter: ESLint + TypeScript ESLint
CI/CD: GitHub Actions

# Structure

movie-watchlist/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/
│   │   │   ├── watchlist/      # Watchlist CRUD
│   │   │   ├── settings/       # Settings API
│   │   │   └── providers/      # TMDB provider proxy
│   │   ├── movies/             # Movie detail page
│   │   ├── people/             # Person detail page
│   │   ├── search/             # Search pages
│   │   └── settings/           # Settings page
│   ├── components/             # Reusable components
│   │   └── ui/                 # shadcn/ui (Radix UI)
│   ├── data/
│   │   ├── tmdb/               # TMDB integrations
│   │   ├── watchlist.json
│   │   ├── watchlist.ts
│   │   ├── settings.json
│   │   └── settings.ts
│   └── lib/                    # Utilities and hooks

# Development Workflow

## Setup

pnpm install

## Start Dev Server

pnpm run dev

# Linting

pnpm lint        # Run ESLint
pnpm lint:fix    # Run ESLint with Auto Fix

# TMDB API Integration Rules

API reference: https://developer.themoviedb.org/docs/getting-started

- All TMDB calls must go through `src/data/tmdb/` (fetcher abstraction). Never call TMDB directly from components or route handlers.
- Server Components may import from `src/data/tmdb/` directly. Client Components must proxy through `/api/*` routes to keep `TMDB_ACCESS_TOKEN` server-side only.
- Response field names are converted to camelCase by the fetcher. Use camelCase throughout the codebase (e.g. `providerId`, `providerName`, not `provider_id`).
- Before adding a new TMDB endpoint, verify the exact request/response shape in the official docs and reflect it in the corresponding type in `src/data/tmdb/types.type.ts`.
