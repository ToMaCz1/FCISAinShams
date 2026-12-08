# Changelog

Every change is made on its own branch and explained here before it is merged into `main`.

## Branch `lab1-simpler` (2026-12-08)

**What changed:** Lab 1 (distance vs displacement) was redesigned to be simpler and clearer.
- **Three trip buttons:** "Straight trip", "There and back" and "Back and forth". One click shows each case.
- **The path:** one red arrow per leg, each on its own row and labelled with just its length (e.g. "5 m"). The old staircase lines and the long |x<sub>B</sub> − x<sub>A</sub>| labels are gone.
- **The points** are just A, B, C and D under the number line. Letters that are too close no longer overlap.
- **Displacement:** one white arrow under the line, labelled "Δx = … m".
- **The results show the working:** "Distance = 4 + 5 + 4 = 13 m" and "Δx = 15 − 2 = 13 m".
- **A RESULT box explains the outcome in words:** equal when the path never turns back; distance is bigger when it turns back; Δx = 0 when it ends where it started.
- The sliders are labelled "A start", "B", "C" and "D end", with the position shown as "x = 5 m".

**Also on this branch (second commit):**
- **"Labs" are now called "Practicals"** on the page: the boxes say **PRACTICAL 1–4**, and the header says "4 practicals". (The code still calls them labs.)
- **Practicals are collapsed by default,** so they don't take up the screen. Click the header or **Try it ▾** to open one, and **Close ▴** to fold it back. The drawings resize when opened.
- Scrollbars on wide formulas are now thin and dark (they were bright white on phones).
- `AGENTS.md` updated: practicals naming and the collapsed-by-default rule.

**What to check:** Lecture 1 → all four Practical boxes start closed. Open Practical 1, click the three trip buttons, then drag the sliders.

## Branch `live-animations` (2026-12-08, merged)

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
