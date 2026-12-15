# 02: Add cards to a deck

**What to build:** A student opens a deck, adds a card with a front and a back, and sees it in the deck's card list with its box number. Cards that break the rules are rejected with a clear message, and the student keeps what they typed.

**Blocked by:** 01 (Create and list decks)

**Status:** ready-for-agent

**PRD:** `.scratch/studysprint/spec.md`

- [ ] Clicking a deck on the home page opens its deck page
- [ ] Saving a valid card shows its front, back and "Box 1" in the card list, and it is still there after a refresh (AC6)
- [ ] An empty front, or only spaces, shows "Front is required" and saves nothing (AC7)
- [ ] An empty back, or only spaces, shows "Back is required" and saves nothing (AC8)
- [ ] A 200-character front or back is saved; 201 characters shows "Front must be 200 characters or fewer" or "Back must be 200 characters or fewer" and saves nothing (AC9)
- [ ] Spaces at the start and end of the front and back are removed before checking and saving (AC10)
- [ ] When a card is rejected, the text already typed stays in the form (AC11)
- [ ] The card list shows the oldest card first (AC12)
- [ ] Tests, written first, include: an empty front is rejected with "Front is required", and a 201-character back is rejected
