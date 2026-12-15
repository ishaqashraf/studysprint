# StudySprint

A small flashcard app. Create a deck, add cards, and study them with Leitner boxes: cards you get wrong come back first.

**Live app:** https://studysprint-three-iota.vercel.app/

| Deck page | Question | Answer |
|---|---|---|
| ![Deck page with the add-card form and card list](docs/screenshots/deck-page.jpg) | ![Study mode showing a question](docs/screenshots/study-question.jpg) | ![Study mode showing the answer](docs/screenshots/study-answer.jpg) |

## How studying works

- There are five boxes. Every new card starts in box 1.
- **Got it** moves a card up one box. Box 5 is the highest.
- **Missed it** sends a card back to box 1.
- A session shows every card once, lowest box first, shuffled within each box.
- Each answer is saved straight away.

There is no login. Everyone with the link shares the same decks, so don't add anything private.

## Project documents

- [PRD](.scratch/studysprint/spec.md): what the app does, what is out of scope, and the acceptance criteria
- [Tickets](.scratch/studysprint/issues): the work, split into five small pieces
- [CLAUDE.md](CLAUDE.md): the project rules for Claude Code

## Built with

Next.js (App Router, TypeScript), Tailwind CSS, Supabase Postgres and Vitest. Hosted on Vercel.

## Run it on your computer

You need Node.js 22.12 or newer and a free [Supabase](https://supabase.com) project.

1. Install the packages:

   ```bash
   npm install
   ```

2. In Supabase, open the SQL Editor and create the tables:

   ```sql
   create table decks (
     id uuid primary key default gen_random_uuid(),
     name text not null check (char_length(name) between 1 and 80),
     created_at timestamptz default now()
   );

   create table cards (
     id uuid primary key default gen_random_uuid(),
     deck_id uuid not null references decks(id) on delete cascade,
     front text not null check (char_length(front) between 1 and 200),
     back text not null check (char_length(back) between 1 and 200),
     box int not null default 1 check (box between 1 and 5),
     created_at timestamptz default now()
   );

   -- No access from the browser. Only the server can read and write.
   alter table decks enable row level security;
   alter table cards enable row level security;

   -- Let the server use the tables (needed on newer Supabase projects).
   grant select, insert, update, delete on table public.decks to service_role;
   grant select, insert, update, delete on table public.cards to service_role;
   ```

3. Create a file named `.env.local` with your own values. Git ignores this file, so never commit it:

   ```
   SUPABASE_URL=your-project-url
   SUPABASE_SECRET_KEY=your-secret-key
   ```

4. Start the app, then open http://localhost:3000:

   ```bash
   npm run dev
   ```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app on your computer |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code for common mistakes |
| `npm run build` | Builds the app for production |

## Tests

The tests cover the two places where the rules live, and need no database:

- [leitner.test.ts](src/lib/leitner.test.ts): which box a card moves to, and the order cards appear in
- [validation.test.ts](src/lib/validation.test.ts): the rules for deck names and cards

## Where things are

```
src/lib/leitner.ts      Leitner box rules
src/lib/validation.ts   Checks for deck names and cards
src/lib/decks.ts        Loads and saves decks
src/lib/cards.ts        Loads cards, saves cards and answers
src/app/                Pages: home, deck and study
```

## Security

- The browser never talks to Supabase. Only server code does.
- The secret key is read from the environment: `.env.local` on your computer, project settings on Vercel.
- The server checks all input, even if the browser already has.
