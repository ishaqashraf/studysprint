# 01: Create and list decks

**What to build:** A student opens the app, types a deck name, saves it, and sees it at the top of the deck list. It is still there after a refresh. This ticket also sets up the app and the test command, so later tickets can build on them.

**Blocked by:** None (can start immediately). Needs the Supabase project, its tables and `.env.local` from Part 4 of the assignment.

**Status:** ready-for-agent

**PRD:** `.scratch/studysprint/spec.md`

- [x] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [x] Saving a deck named "Biology" shows it at the top of the list, and it is still there after a refresh (AC1)
- [x] An empty name, or only spaces, shows "Deck name is required" and saves nothing (AC2)
- [x] An 80-character name is saved; an 81-character name shows "Deck name must be 80 characters or fewer" and saves nothing (AC3)
- [x] Two decks can have the same name (AC4)
- [x] With no decks, the home page shows "No decks yet. Create your first one." (AC5)
- [x] Spaces at the start and end of a deck name are removed before checking and saving (AC10)
- [x] Deck name validation has tests, written first
- [x] The Supabase secret key is used only in server code, and `.env.local` does not appear in `git status`
