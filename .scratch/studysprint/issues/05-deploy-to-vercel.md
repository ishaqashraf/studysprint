# 05: Deploy to Vercel

**What to build:** Anyone with the link can open the live app, create a deck and see it saved. Every later push to `main` updates the live app automatically.

**Blocked by:** 01 (Create and list decks) only. Do this straight after ticket 01, before ticket 02. The code must also be on GitHub (Part 5 of the assignment).

**Status:** ready-for-human

**PRD:** `.scratch/studysprint/spec.md`

- [ ] `npm run build` passes on your computer
- [ ] The GitHub repo is imported into Vercel on the Hobby plan, with Next.js detected
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are added in Vercel's settings by the student, never in code or chat
- [ ] The live URL opens without logging in
- [ ] A deck created on the live site is still there after a refresh
- [ ] A later push to `main` deploys automatically
