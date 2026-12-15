# PRD: StudySprint

Status: ready-for-agent

## Problem Statement

Students who revise by rereading notes spend as much time on what they already know as on what they keep forgetting. Paper flashcards help, but sorting them by hand is slow and easy to give up on. StudySprint is for a student who wants to write question-and-answer cards, test themselves quickly, and see the cards they get wrong before the ones they know. They should be able to open a link and start, without creating an account.

## Solution

StudySprint is a small web app for flashcards. A student creates a deck, adds cards (a question on the front, an answer on the back), and studies the deck one card at a time. They think of the answer, flip the card, and click "Got it" or "Missed it". Cards they get right move up a box and appear later in the next session. Cards they miss go back to box 1 and appear near the start.

## User Stories

### Decks
1. As a student, I want to create a deck with a name, so that I can keep one subject's cards together.
2. As a student, I want to see a list of all decks, so that I can choose what to study.
3. As a student, I want the newest deck at the top of the list, so that I can find the one I just made.
4. As a student, I want a clear message when a deck name is missing or too long, so that I know how to fix it.
5. As a student, I want a helpful message when there are no decks yet, so that I know what to do first.
6. As a visitor, I want to use the app without logging in, so that I can try it straight away.

### Cards
7. As a student, I want to open a deck, so that I can see and add to its cards.
8. As a student, I want to add a card with a front and a back, so that I can test myself on it later.
9. As a student, I want a clear message when a card's front or back is missing or too long, so that I know how to fix it.
10. As a student, I want to keep what I typed when a card is rejected, so that I don't have to write it again.
11. As a student, I want to see each card's front, back and box number on the deck page, so that I can check it saved and see my progress.

### Studying
12. As a student, I want to start studying from the deck page, so that I can begin with one click.
13. As a student, I want to see only the front of a card first, so that I have to recall the answer myself.
14. As a student, I want to flip the card, so that I can check my answer.
15. As a student, I want to click "Got it" or "Missed it", so that the card moves to the right box.
16. As a student, I want cards in lower boxes to appear first, so that I practise what I find hardest.
17. As a student, I want cards in the same box shuffled each session, so that I learn the answers and not their order.
18. As a student, I want the order to stay fixed during a session, so that cards don't move around while I study.
19. As a student, I want each card to appear once per session, so that the session has a clear end.
20. As a student, I want a "Session finished" screen, so that I know I'm done and can study again or go back.
21. As a student, I want each answer saved as soon as I click, so that I keep my progress if I leave early.
22. As a student, I want to see an error and try again when saving fails, so that my answer isn't lost without me knowing.
23. As a student, I want to be told to add a card first when a deck is empty, so that I don't see a blank study screen.
24. As a student, I want to use the app on my phone, so that I can study anywhere.

## Acceptance Criteria

### Decks
- **AC1:** Saving a deck named "Biology" shows "Biology" at the top of the deck list, and it is still there after a page refresh.
- **AC2:** Saving a deck with an empty name, or only spaces, shows "Deck name is required" and saves nothing.
- **AC3:** An 80-character deck name is saved. An 81-character name shows "Deck name must be 80 characters or fewer" and saves nothing.
- **AC4:** Two decks can have the same name.
- **AC5:** With no decks, the home page shows "No decks yet. Create your first one."

### Cards
- **AC6:** Saving a card with a valid front and back shows its front, its back and "Box 1" in the deck's card list, and it is still there after a page refresh.
- **AC7:** Saving a card with an empty front, or only spaces, shows "Front is required" and saves nothing.
- **AC8:** Saving a card with an empty back, or only spaces, shows "Back is required" and saves nothing.
- **AC9:** A 200-character front or back is saved. A 201-character front shows "Front must be 200 characters or fewer", a 201-character back shows "Back must be 200 characters or fewer", and neither is saved.
- **AC10:** Spaces at the start and end of a deck name, front or back are removed before checking length and saving.
- **AC11:** When a card is rejected, the text already typed stays in the form.
- **AC12:** The card list on the deck page is in the order the cards were added, oldest first.

### Studying
- **AC13:** Clicking "Study" on a deck with no cards shows "Add a card first" and does not start a session.
- **AC14:** A card shows only its front at first. The back, "Got it" and "Missed it" appear only after it is flipped.
- **AC15:** Clicking "Got it" on a card in box 2 moves it to box 3.
- **AC16:** Clicking "Got it" on a card in box 5 keeps it in box 5.
- **AC17:** Clicking "Missed it" on a card in box 4 moves it to box 1.
- **AC18:** Given cards in boxes 3, 1 and 2, the session shows them in the order box 1, box 2, box 3.
- **AC19:** Cards in the same box are shuffled when a session starts. The order does not change until that session ends.
- **AC20:** A deck with 3 cards shows exactly 3 cards, then "Session finished" with "Study again" and "Back to deck" buttons. A card marked "Missed it" does not come back in the same session.
- **AC21:** After answering 1 card and closing the tab, the deck page shows that card's new box number.
- **AC22:** Opening study mode again after leaving early starts a new session with every card in the deck.
- **AC23:** If saving an answer fails, an error appears and the same card stays on screen so the student can try again.
- **AC24:** All screens can be used at a width of 375 pixels without scrolling sideways.

## Leitner Rules

1. There are five boxes, numbered 1 to 5. Every new card starts in box 1.
2. "Got it" moves a card up exactly one box. A card in box 5 stays in box 5.
3. "Missed it" moves a card to box 1, whichever box it was in.
4. A session contains every card in the deck, each exactly once.
5. Cards appear from the lowest box to the highest, using the box each card was in when the session started.
6. Cards in the same box are shuffled at the start of each session.
7. The order is fixed once the session starts. Moving a card to a new box affects only later sessions.
8. Each new box is saved straight after the click. There is no resume: leaving and returning starts a new session.

## Data Model

**decks**

| Column | Type | Rules |
|---|---|---|
| id | uuid | Primary key, generated automatically |
| name | text | Required, 1 to 80 characters |
| created_at | timestamp with time zone | Defaults to now |

**cards**

| Column | Type | Rules |
|---|---|---|
| id | uuid | Primary key, generated automatically |
| deck_id | uuid | Required, points to a deck; cards are removed if their deck is removed |
| front | text | Required, 1 to 200 characters |
| back | text | Required, 1 to 200 characters |
| box | integer | Required, 1 to 5, defaults to 1 |
| created_at | timestamp with time zone | Defaults to now |

Sessions are not stored. Row level security is on for both tables with no public rules, so only the server can read or write them.

## Implementation Decisions

- **Stack:** Next.js (App Router, TypeScript), Tailwind and Supabase Postgres, deployed on Vercel.
- **Screens:** a home page (deck list and create form), a deck page (add-card form, "Study" button and card list), and a study page.
- **Leitner module:** plain functions with no database or screen code. One takes a card's box and whether the answer was right, and returns the new box. One takes a deck's cards and returns the session order. The source of randomness can be passed in, so tests can control the shuffle.
- **Validation module:** plain functions that check a deck name, or a card's front and back. They return either the trimmed values or the error messages.
- **Server-side checks:** the server always validates input, even if the browser has already done so. The database limits are a second safety net.
- **Database access:** only server code talks to Supabase, using `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from the environment. The secret key never reaches the browser.
- **Moving a card:** the browser sends the card and whether it was "Got it" or "Missed it". The server works out the new box using the Leitner module, so the browser can't choose a box.
- **Double clicks:** the answer buttons are disabled while an answer is being saved, so one answer can't move a card twice.
- **Shared data:** all visitors share the same decks, cards and box numbers. One person's answers change the boxes everyone sees.

## Testing Decisions

- A good test checks what a function returns for a given input, not how it works inside.
- All automated tests go through two seams: the **Leitner module** and the **validation module**. They use Vitest and need no database or browser.
- The minimum tests are:
  1. A card in box 2 answered correctly moves to box 3.
  2. A card in box 5 answered correctly stays in box 5.
  3. A card in box 4 answered wrong goes to box 1.
  4. Given cards in boxes 3, 1 and 2, the next card is the box-1 card.
  5. A card with an empty front is rejected with "Front is required".
  6. A card with a 201-character back is rejected.
- Further tests cover the shuffle (only cards in the same box change places, and every card appears exactly once), text with only spaces, the exact 80 and 200 character limits, and deck names.
- Saving to Supabase, the screens and the phone layout are checked by hand using the acceptance criteria.
- There are no earlier tests to copy, because this is a new project.

## Out of Scope

- Login, accounts, private decks or sharing controls
- Editing or deleting decks (deleting a deck is an optional stretch goal)
- Editing or deleting cards
- Images, rich text, import or export
- Statistics pages, charts, streaks or reminders
- Scheduling cards by date, or hiding cards that aren't due
- Resuming an unfinished session
- Checking typed answers
- AI features, paid services, or any API key besides Supabase

## Further Notes

- This is a 2-hour build. If time runs short, cut features, not tests, commits or deployment.
- Because every card appears in every session, a card in a high box appears later in the session, not on fewer days. This is a deliberate trade-off to keep the app small.
- Anyone with the link can add decks and cards, so nothing private should be stored in the app.
