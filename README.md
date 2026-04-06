# Neon Tasks

A polished to-do app built with Next.js App Router, Neon Postgres, and server actions. It is ready for GitHub and Vercel deployment.

## Stack

- Next.js 15
- React 19
- Neon serverless Postgres via `@neondatabase/serverless`
- Vercel-friendly server actions and server rendering

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env template and add your Neon connection string:

   ```bash
   cp .env.example .env.local
   ```

3. Set `DATABASE_URL` in `.env.local`.

4. Start the app:

   ```bash
   npm run dev
   ```

## Database

The app bootstraps its own `todos` table on first query:

```sql
CREATE TABLE IF NOT EXISTS todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Deploy to Vercel

1. Import the repo into Vercel.
2. Add the `DATABASE_URL` environment variable.
3. Deploy.

## Notes

- The repo does not store database secrets.
- The Neon MCP token is separate from the Postgres `DATABASE_URL` used by the app.
