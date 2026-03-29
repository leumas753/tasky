# Tasky — AI Task Manager

A personal task manager with AI-powered smart prioritization, built with Next.js, Supabase, and Claude AI.

## Features

- **AI Smart Prioritization** — Claude automatically scores every task (urgent / high / medium / low)
- **AI Reasoning** — tap "Why this priority?" to see the model's explanation
- **Due Date Awareness** — overdue tasks are flagged automatically
- **Persistent storage** — Supabase PostgreSQL backend
- **One-click Netlify deploy**

## Setup

### 1. Clone & install

```bash
git clone https://github.com/leumas753/tasky.git
cd tasky
npm install
```

### 2. Environment variables

Copy `.env.example` → `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=      # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY= # Supabase anon key
ANTHROPIC_API_KEY=             # From console.anthropic.com
```

### 3. Supabase — create the table

In your Supabase dashboard → SQL Editor, run the contents of `supabase/schema.sql`.

### 4. Run locally

```bash
npm run dev
```

## Deploy to Netlify

1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Set the three environment variables in **Site settings → Environment variables**
4. Deploy!

## Tech stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Database | Supabase (PostgreSQL) |
| AI | Claude Haiku via Anthropic SDK |
| Styling | Tailwind CSS v3 |
| Hosting | Netlify |
