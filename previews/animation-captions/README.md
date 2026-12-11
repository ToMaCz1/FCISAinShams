# Preview: animation titles, captions and "What's going on" (NOT live)

Status: **mockup only, waiting for the user's approval (2026-12-11).** Nothing in the real site's `assets/` was changed.
This folder uses its own patched copy of `assets/labs.js` and `assets/lesson.css`, taken from `main` at `a58084d`.

Open `index.html` (all examples), `physics.html` (only the physics animation), or `contact.html` (still frames of each pause in the physics animation, plus a phone-width frame).

## What changes compared with `main`
1. **Title + "what you're watching" line above every animation.** It comes from the new attributes `data-title` and `data-what` on `<div data-anim>`. The `⤢ Enlarge` button sits in that header.
2. **The KEY POINT card is gone from the canvas.** `keyCard()` now sends its text to a thin caption bar under the canvas (`.anim-cap`): no label, a red line on the left, fading in at each stop. It never covers the drawing. The space the card used is given back to the drawing (`vennOps`, `treeDiagram`).
3. **Practicals:** a "What's going on" box at the top (new attribute `data-what` on `<div data-lab>`). The verdict box loses its "KEY POINT" tag and uses the same caption style.
4. **diceGrid** draws real dice faces on the edges ("1st die (x)" rows, "2nd die (y)" columns) instead of bare numbers.
5. **constantAcceleration rewritten with numbers** (the user asked for this). v₀ = +10 m/s and a = −5 m/s². It pauses at t = 0, 1, 2, 3 and 4 s, with captions that show the working out ("After 1 s: v = 10 − 5 = 5 m/s …"). It also shows:
   - live readouts of t, x, v, speed and a;
   - a v arrow whose length and label follow the value;
   - a mark on the track for every second (the gaps shrink, then grow);
   - a v–t graph with an amber "−5" step each second, plus an x–t graph.

## Open questions for the user
- Should every physics animation use numbers like this? Proposed rule: the lecture's own values when it gives them, otherwise simple values. The old rule said "no numbers unless from the lecture".
- Should the practical "What's going on" box always be open, or folded?

When approved: move the changes into the real `assets/labs.js` and `assets/lesson.css`, then add `data-title`/`data-what` to every animation and practical in all 4 subjects. Update AGENTS.md and the skills ("captions sit under the canvas, never on it"; every visual has a title and a what-line), add a CHANGELOG entry, and delete this `previews/` folder.
