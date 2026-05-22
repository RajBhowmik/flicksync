# Flicksync — Social Movie Discovery Platform

Flicksync is a social movie discovery platform that unifies cross-platform streaming availability with context-aware AI recommendations based on mood, occasion, and group dynamics. Plan watch sessions collaboratively, build deep taste profiles, and never argue about what to watch again.

## Features

- **MoodMatch** — AI-powered movie recommendations based on your mood, occasion, and group size (powered by Anthropic Claude)
- **WatchParty Sync** — Create parties, invite friends, vote on movies, and pick a winner collaboratively
- **Plot Radar** — Visual breakdown of any movie across 6 dimensions: action, drama, comedy, romance, thriller, sci-fi
- **TastePrint** — A personal taste fingerprint built from your ratings, genres, and moods
- **Scene Bookmarks** — Save and tag specific moments in movies with timestamps and notes

## Tech Stack

- **Backend:** Node.js, Express, Prisma ORM, PostgreSQL
- **Frontend:** React, Vite, Framer Motion, Tailwind CSS
- **AI:** Anthropic Claude (claude-sonnet-4-6)
- **Design:** Claymorphism — puffy 3D clay shapes with warm pastel palette

## Quick Start

1. Clone the repo and copy the env file:

    cp .env.example .env

2. Edit .env with your own secrets (especially ANTHROPIC_API_KEY for MoodMatch).

3. Run with Docker Compose:

    docker compose up --build

That's it. The app will be available at http://localhost:3000.

## What happens on startup

1. PostgreSQL starts and becomes healthy
2. Prisma runs migrations to create all database tables
3. The Express server starts serving both the API and the React SPA

## Environment Variables

| Variable | Description |
|---|---|
| POSTGRES_USER | PostgreSQL username |
| POSTGRES_PASSWORD | PostgreSQL password |
| POSTGRES_DB | Database name |
| DATABASE_URL | Full Prisma connection string |
| JWT_SECRET | Secret for signing JWT tokens |
| ANTHROPIC_API_KEY | Anthropic API key for MoodMatch AI |
| PORT | Server port (default: 3000) |

## Development

Backend:

    cd backend
    npm install
    npx prisma migrate dev --name init
    npm run dev

Frontend (separate terminal):

    cd frontend
    npm install
    npm run dev

The Vite dev server proxies /api requests to the Express backend on port 3000.

## API Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Register |
| POST | /api/auth/login | No | Login |
| GET | /api/auth/me | Yes | Current user |
| GET | /api/movies | No | List/search movies |
| GET | /api/movies/:id | No | Movie detail |
| POST | /api/movies | Yes | Create movie |
| POST | /api/moodmatch | Yes | AI recommendations |
| GET | /api/ratings | Yes | User ratings |
| POST | /api/ratings | Yes | Rate a movie |
| GET | /api/tasteprint | Yes | TastePrint profile |
| GET | /api/bookmarks | Yes | Scene bookmarks |
| POST | /api/bookmarks | Yes | Create bookmark |
| GET | /api/watchparty | Yes | User's parties |
| POST | /api/watchparty | Yes | Create party |
| GET | /api/watchparty/:id | Yes | Party details |
| POST | /api/watchparty/:id/join | Yes | Join party |
| POST | /api/watchparty/:id/vote | Yes | Vote in party |
| PUT | /api/watchparty/:id/select | Yes | Select winner |
| GET | /api/health | No | Health check |