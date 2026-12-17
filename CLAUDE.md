# CLAUDE.md

Guidance for Claude (and any developer) working in this repository.

## What this app is

An **internal operations dashboard**, currently a prototype. It starts small
(sign in, one protected page, one example API route) and will grow into the
team's ops tooling. Prefer simple, readable code: the owner is not a
developer and reads every pull request to learn how the app works.

**Stack:** Next.js 16 (App Router, TypeScript, Tailwind) on Vercel, with
Supabase for the database and login. Code lives on GitHub.

## How to run it

Node.js can't be installed on the owner's work PC, so building and running
happen in the cloud (Claude Code sessions, Vercel preview deployments).
Anywhere Node 20+ is available:

```bash
npm install
cp .env.example .env.local   # then fill in the two Supabase values
npm run dev                  # http://localhost:3000
npm run build                # must pass before a PR is merged
npm run lint                 # must pass before a PR is merged
```

The app builds and runs without Supabase values. Every visitor is treated as
signed out until they are added.

## Where things live

| Path | What it is |
| --- | --- |
| `app/` | Pages and API routes. Each folder is a URL. |
| `app/page.tsx` | Home page (`/`). |
| `app/login/` | `/login` page, its form, and the sign-in, sign-up and sign-out server actions (`actions.ts`). |
| `app/dashboard/page.tsx` | `/dashboard`: protected, shows the signed-in user's email. |
| `app/api/hello/route.ts` | `GET /api/hello`: example API route with a server-side permission check. **Copy this pattern.** |
| `app/auth/confirm/route.ts` | Where the "confirm your email" link lands; turns it into a login session. |
| `lib/supabase/server.ts` | `createClient()` and `getCurrentUser()` for server code. |
| `lib/supabase/proxy.ts` | Refreshes the login session and blocks signed-out visitors from protected paths. |
| `proxy.ts` | Runs before every request (Next.js 16's new name for "middleware"). Calls `lib/supabase/proxy.ts`. |
| `supabase/migrations/` | Numbered SQL files describing every database change. |
| `.env.example` | Template listing the environment variables. Placeholders only. |

## Standing rules

1. **Never put secrets in code.** No API keys, passwords or tokens in any
   file that is committed. `.env*.local` is git-ignored for local values.
2. **Secrets live in Vercel environment variables** (Project Settings,
   Environment Variables), set for Preview and Production.
3. **Permission checks happen on the server.** Every page, server action and
   API route that touches private data calls `getCurrentUser()` (from
   `lib/supabase/server.ts`) and refuses if the user isn't allowed. Hiding a
   button in the browser is not a permission check. See `app/api/hello/route.ts`.
4. **The browser only ever holds the public anon key**, so **every table must
   have Row Level Security (RLS) turned on**, with policies that say who may
   read and write which rows. A table without RLS can be read by anyone.
   Never use the Supabase `service_role` key in code that runs in the browser
   or in any `NEXT_PUBLIC_` variable.
5. **Every database change is a numbered migration** in `supabase/migrations/`
   (for example `0001_create_tickets.sql`, `0002_add_status_to_tickets.sql`),
   reviewed in a PR. Never change the database by hand in the Supabase
   dashboard without a matching migration.
6. **Every change goes branch, then PR, then review, then merge.** Never
   commit straight to `main`. `npm run build` and `npm run lint` must pass.

## Notes for Claude

- This is Next.js 16. Its APIs differ from older versions; check
  `node_modules/next/dist/docs/` before using a Next.js API (see `AGENTS.md`).
- `cacheComponents` is on in `next.config.ts`. Anything that reads cookies
  (such as `getCurrentUser()`) inside a page must be in a `<Suspense>` boundary,
  as `app/dashboard/page.tsx` does.
- To protect a new page, add its path to `PROTECTED_PATHS` in
  `lib/supabase/proxy.ts` **and** check `getCurrentUser()` in the page itself.
- Keep explanations in PR descriptions in plain English.

@AGENTS.md
