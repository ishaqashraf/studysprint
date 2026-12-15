# 03: Study a deck with Leitner boxes

**What to build:** A student clicks "Study" on a deck and goes through every card once, lowest box first. They see the front, flip the card, and click "Got it" or "Missed it". Each answer moves the card to its new box and saves straight away. The session ends with a "Session finished" screen.

**Blocked by:** 02 (Add cards to a deck)

**Status:** ready-for-agent

**PRD:** `.scratch/studysprint/spec.md` (see "Leitner Rules")

- [ ] Clicking "Study" on a deck with no cards shows "Add a card first" and does not start a session (AC13)
- [ ] Only the front shows at first; the back, "Got it" and "Missed it" appear after flipping (AC14)
- [ ] "Got it" moves a box 2 card to box 3 (AC15)
- [ ] "Got it" keeps a box 5 card in box 5 (AC16)
- [ ] "Missed it" moves a box 4 card to box 1 (AC17)
- [ ] Cards in boxes 3, 1 and 2 appear in the order box 1, box 2, box 3 (AC18)
- [ ] Cards in the same box are shuffled when a session starts, and the order stays fixed until it ends (AC19)
- [ ] Each card appears exactly once, then "Session finished" shows with "Study again" and "Back to deck" buttons (AC20)
- [ ] After answering one card and closing the tab, the deck page shows that card's new box (AC21)
- [ ] Opening study mode again after leaving early starts a new session with every card (AC22)
- [ ] If saving an answer fails, an error appears and the same card stays on screen (AC23)
- [ ] The answer buttons are disabled while an answer is being saved
- [ ] Tests, written first, cover moving up, staying in box 5, going back to box 1, box order, and the shuffle
