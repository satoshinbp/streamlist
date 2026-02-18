# Overview

For my personal use to find movie and register in my watchlist.

Application Name: Movie App
Project Tyoe: Mono Repo Fullstack Application
Key Features: Register Movie in Watchlist, Search Movies and People (Directors, Actors, etc.)

# Tech Stack

## Frontend

Framework: React, Next/js
Language: TypeScript
Authentication: N/A

## Backend

DB: JSON file
Integrations: TMDB APIs

## Development Environment

Package Manager: pnpm
Testing Framework: N/A
Linter: ESLint + TypeScript ESLint
CI/CD: GitHub Actions

# Structure

movie-app/
├── src/
│ ├── app/ # Next.js APP Router
│ │ └── api
│ │ └── movies
│ │ └── people
│ │ └── search
│ │ └── watchlist
│ ├── components/ # Reuseable Components
│ │ └── ui # Radix UI
│ ├── data/
│ │ ├── tmdb # TMDB Integrations
│ │ ├── wathclist.json
│ │ ├── wathclist.ts

# Development Workflow

## Setup

pnpm install

## Start Dev Server

pnpm run dev

# Linting

pnpm lint # Run ESLint
pnpm lint:fix # Run ESLint with Auto Fix
