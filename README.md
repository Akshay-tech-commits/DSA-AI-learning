# DSA Mentor AI

An interactive DSA learning platform with coding practice, AI mentoring (Gemini), community discussions, and progress tracking backed by [InsForge](https://insforge.dev).

## Features

- Email/OAuth authentication (InsForge)
- Problem library and coding workspace
- AI mentor hints, approaches, and solutions
- Leaderboard, roadmaps, contests, and community
- Mobile-friendly layout (bottom navigation on phones)

## Setup

```bash
npm install
cp .env.example .env
# Fill in InsForge URL/keys (npx @insforge/cli link) and GEMINI_API_KEY
npm run dev
```

Open http://localhost:3000

## Environment variables

See `.env.example`. Never commit `.env` (contains secrets).

## InsForge

```bash
npx @insforge/cli login
npx @insforge/cli link --project-id <your-project-id>
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Vite + Express) |
| `npm run build` | Production build |
| `npm start` | Run production server |
