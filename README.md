# Employee Survey Tool — Starter

A light scaffold for the pairing session: create a survey, collect responses, view results.

**Stack:** Next.js (App Router) · TypeScript · Tailwind · Drizzle ORM · SQLite (libsql)

## Run

```bash
npm install && npm run dev
```

Then open http://localhost:3000. `npm run dev` syncs the database schema first
(`drizzle-kit push`), creating `data/survey.db` if needed.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Push schema, start dev server |
| `npm run db:push` | Sync `src/db/schema.ts` to SQLite |
| `npm run db:seed` | Insert sample data |
| `npm run db:reset` | Delete the DB, push schema, seed |
| `npm run db:studio` | Browse the DB in Drizzle Studio |
| `npm run typecheck` | `tsc --noEmit` |

## Layout

```
src/
  db/
    schema.ts     # Drizzle tables — only `surveys` exists; questions/responses/answers are TODO
    queries.ts    # data access layer — partially stubbed with TODOs
    index.ts      # db client
    seed.ts
  app/
    actions.ts                    # server actions (create survey, submit response)
    page.tsx                      # list surveys
    surveys/new/page.tsx          # create survey (question builder TODO)
    surveys/[id]/page.tsx         # take survey (question rendering TODO)
    surveys/[id]/results/page.tsx # results (aggregation TODO)
```

## What works today

- Listing surveys and creating one with a title and description.
- Everything involving questions, responses, and results is stubbed. Search for `TODO`.
