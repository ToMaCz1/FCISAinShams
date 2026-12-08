# Changelog

Every change is made on its own branch and explained here before it is merged into `main`.

## Branch `live-animations` (2026-12-08)

**What changed**
- **GIFs removed. All visuals are now live animations** drawn by the page itself (`assets/labs.js`). They stay sharp at any size, are tiny to load, can be paused with a click, and enlarge with ⤢.
- **New animation `constantAcceleration`** (Lecture 1, section 9) replaces the old GIF:
  - A cart slows down, stops and comes back.
  - Its x–t, v–t and a–t graphs draw themselves at the same time, with a red tangent on x–t (its slope is v).
  - It pauses with KEY POINT cards at the start, at the turnaround (v = 0, x = max) and back at the start (x = 0, v < 0).
- **`distanceDisplacement`** (section 2) now sits next to its paragraph, and the "A vs B" comparison was removed.
- Animations keep real speed on slow devices, and the graph animation is taller on phones.
- The `media/` GIF folder is no longer uploaded.
- `AGENTS.md` updated: no GIFs, the list of available animations, and the **team rule** (branch + changelog + pull request, never straight to `main`).
- New `CHANGELOG.md` (this file).

**What to check**
- Lecture 1 → sections 2 and 9: the animations play, pause on click, and enlarge with ⤢.
- On a phone: the animations sit below their paragraphs and are readable.

## `main`: first upload (2026-12-08)
- Physics 1 · Lecture 1 page, using the shared template (`assets/lesson.css`, `lesson.js`), the lab library (`labs.js`), Math basics (`mathbasics.js`), the Google Drive slides panel, focus mode and Math help.
- `AGENTS.md`: the format and rules guide for anyone (or any AI agent) working on the site.
