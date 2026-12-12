---
name: fcis-ics
description: Subject profile for Intro to Computer Science (ICS, "Introduction to Computers", Year 1 · 1st term, FCIS Ain Shams). Use together with fcis-lesson whenever making or fixing an ICS lecture page, e.g. "make ICS lecture 2".
---

# Intro to Computer Science (ICS): subject profile

Always use this together with **`skills/fcis-lesson/SKILL.md`**, which has the build steps and rules. This file only holds what is specific to ICS.

## Basics
- **Code / year:** ICS · Year 1 · 1st term. Home-page key: `"1:ICS"` in `assets/catalog.js`.
- **Folder in the repo:** `ics/` · course data `ics/course.js` · lectures `ics/lecture-NN/`.
- **Reference lecture (copy its structure):** `ics/lecture-01/index.html` (course layout: sidebar + central Drive viewer + concise topics + "step by step").
- **Doctors (2026–27):** Dr. Naglaa Fathy, Dr. Doaa Mahmoud, Dr. Mohamed Ali. Same lectures and labs for all groups G1–G4.
- **Marks:** final 50 · midterm 15 · lab quiz 15 · practical exam 20. Lecture attendance is required.
- **Books:** *Understanding Computers: Today and Tomorrow* 15th ed. (optional) · Savitch, *Problem Solving with C++*.

## Where the files are (Google Drive)
Batch Drive → First Year 26-27 → First Semester → "Introduction to compute science " (`1lcNE7-U4yBOjhQ191HDil3_bYS7t7XtG`, the name really has that typo). It holds only a **shortcut** "[Students Intro'26]" to the real course folder (`10_OR5l-B_jmeeMr_reaRuzMu1g-dh_Ug`):
- `Lectures/` (`1urGZVE2SCkxYI78CvMBVLFUu9rwQjHhM`): "[Intro'26] Lecture N_….pdf", **typed**: extract the text with pypdf. Image-only slides (diagrams, photos) must be read as images (the Read tool on the PDF with `pages`).
- `Lectures with Notes/` (`1RbeiRP_OP6fQRG4CPT2S53R3VyDWO3bE`): L2–L10 with the doctor's **handwriting** (L2's file has no `_NOTES` in its name). **Lecture 1 has no notes version.** Linked as `slides2` "Slides (with notes)".
- `Lectures Recording/` (`1RdKGvPXJjInkiiqAsYdjtNCPKE88Y0sz`): L1–L10, all from 2026 → "Recording (2026)". (L2's recording is named .pdf but is an mp4.)
- `Labs/` (`1ZgYLlJBogqGfYYP8llSzJ8oWjCe6vkfX`): Labs 1–9, typed **pptx** (Lab 9 is .ppsx). **Lab numbers don't match lecture numbers:** Lab 1 Word + Drive + Gmail · Lab 2 Excel & PowerPoint (+ recording) · Lab 3 data representation · Lab 4 flowcharts & pseudocode · Lab 5 C++ variables & decisions · Lab 6 decisions · Labs 7–8 loops · Lab 9 "The Finale". Extract pptx text from the slide XML (or python-pptx).
- `Sheets/` (`1JN5tJqp-4nryBp0u42WMgqi3HPShYi-D`): Sheet 1 Numbering Systems (questions + answers) · Sheet 2 Algorithms (**answers only**, no question sheet in the Drive).
- `Midterm/`: only **Midterm 2024** (`1ygjKrZb53KcYRDo4PircdeeDgfdQd3Gv`), **no answers**. Q1 = 5 MCQs on Lecture 1; Q2 = number systems (L2–L3: 2's complement, decimal→hex, hex addition, hex→binary, binary subtraction).
- A "Summaries" folder sits next to the course folder (`1TYz9AaoDU8qOnA4HwtLt9eu2oKIh07Tb`); not explored.
- **`ics/course.js` holds every file ID found so far (2026-12-09).** Update it as new files appear.
- Download without sign-in: `https://drive.usercontent.google.com/download?id=<id>&export=download&confirm=t` (into its own empty folder). Extract with pypdf (`fcis-study-hub/.venv-manim/Scripts/python.exe -I`, `sys.stdout.reconfigure(encoding="utf-8")`).

## Handwritten notes: already transcribed
- **`fcis-notes\ics\lecture-02-notes.md` … `lecture-10-notes.md`** (next to `fcis-study-hub\`, on the owner's PC; index in `ics\INDEX.md`). Faithful transcriptions by Antigravity of the doctor's handwriting on the "with notes" slides, as `## Slide N` sections. **Use these; don't re-read the handwritten PDFs.** Combine them with the typed text of the plain slides.
- Every `[note: …]` in them must be checked and turned into a `note fix` / `note rev` at that spot (rule 8 in fcis-lesson). Known: L3 slide 5, L10 slides 6 and 25.
- Need a re-check? Write it in `fcis-notes\_handoff\to-antigravity.md` and tell the user.

## Lecture ↔ material map (2026–27)
| Lecture | Topic | Sheet / lab that fits | Past exam |
|---|---|---|---|
| 1 | Computer fundamentals | (Lab 1 = Word, not on topic) | Midterm 2024 Q1 |
| 2 | Data representation P1 (number systems) | Sheet 1 · Lab 3 | Midterm 2024 Q2 |
| 3 | Data representation P2 | Sheet 1 · Lab 3 | Midterm 2024 Q2 |
| 4 | Problem solving P1 (flowcharts, algorithms) | Sheet 2 answers · Lab 4 | — |
| 5 | Problem solving P2 | Sheet 2 answers · Lab 4 | — |
| 6 | Introduction to C++ | Lab 5 | — |
| 7–8 | Conditional statements P1–P2 | Labs 5–6 | — |
| 9–10 | Loops P1–P2 | Labs 7–8 | — |
Check each sheet question's topic against the lecture before using it (sheets cover two lectures).

## ICS conventions
- The last topic is "**… · step by step**": the sheet questions that fit the lecture, else the past-exam questions on it, plus short how-to steps from the matching lab. Midterm answers are ours (no key): always add a `note rev` "Answer missing steps" saying so, and quote the slide each answer comes from.
- Numbers in other bases: write the base as a subscript, $(10110)_2$, $(457)_{10}$, $(829)_{16}$; in HTML `(10110)<sub>2</sub>`. Show every division / multiplication step as the sheet does.
- Code (C++ lectures): `<pre><code>` blocks, keep the slide's variable names and output text exactly. Trace tables as `.cmp` tables (one row per step).
- Flowcharts: use the lecture's shapes and names (terminal, input/output, process, decision).
- **No amber** in ICS visuals (amber = acceleration only). Colours: the thing moving/being processed = white glow, the active component or answer = red, everything else grey.

## Practicals and animations that fit ICS
- Existing (in `assets/labs.js`, "Intro to Computer Science" block):
  - `Anim.clickToScreen`: 5 + 3 travels User → input → OS → app → RAM → CPU (fetch/decode/execute/store) → RAM/app → OS/display → screen. caption stops at OS, RAM, EXECUTE, STORE, screen.
  - `Lab.memoryLadder`: the CPU looks in cache → RAM → disk (fastest → slowest, no numbers); data found on disk is copied into RAM and cache; Power off erases RAM + cache, Power on runs BIOS → OS into RAM. Option `ask: [{label, item}]`.
  - `Lab.sorter`: generic "put each item in the right group" quiz. `presets: [{label, how, bins:[…], items:[[text, binIndex, why?], …]}]`. Reuse it for flowchart symbols, data types, valid/invalid identifiers, etc.
  - Helpers `box()` and `chip()` for labelled nodes/pills.
- Likely next (build once, reuse):
  - L2–L3: base converter (binary/decimal/hex, showing the repeated-division and place-value steps), bit/byte visualiser, 2's complement and binary addition/subtraction step-through.
  - L4–L5: flowchart step-through (a token walks the shapes, decisions light up true/false).
  - L6–L10: tiny C++ tracer (step through lines, a variables table updates; `if` branches and loop iterations highlighted).
- Caption stops (key moments): a carry/borrow, the sign bit, the remainder that becomes a digit, a decision going true/false, a loop condition becoming false, a variable changing.

## Status: all ICS lectures are done (2026-12-12)
Lectures 1–10 are built and published. Lecture 10 (Loops · Part 2) is the last one; new work on ICS is fixes and checker notes only.

## Lecture 1 decisions (keep the same style)
- 6 topics + step by step: What computers do (10–13) · Hardware: the five blocks (14–19, 26–30) · Memory & storage (20–25) · Software (31–35) · From your click to the screen (36–40) · Types of computers & choosing a laptop (41–48) · Midterm Q1 + Lab 1 · step by step.
- Course info (slides 2–7) goes in one `rule-note` line. Blocks, memory types, the instruction cycle and the computer types are tables. Examples (restaurant data, 2 + 5, core counts, motherboard parts, RAM contents for 5 + 3, laptop tips) sit in folded boxes. One AI box: what an SSD is.
- Practicals: 1 sorter (hardware blocks), 2 memoryLadder, 3 sorter (software types); the clickToScreen animation sits beside the 7 click-to-screen steps.
- Notes on the page (all review notes, no corrections): slide 14 draws main memory inside the CPU · slides 21/22 disagree on where the cache is · Midterm 2024 has no answer key · Midterm Q1.3 has two fitting answers (utility / system) · Lab 1 slide 7's Word dates/version look doubtful.
