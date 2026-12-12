---
name: fcis-ps
description: Subject profile for Probability & Statistics (P&S, BSC123, Year 1 · 1st term, FCIS Ain Shams). Use together with fcis-lesson whenever making or fixing a P&S lecture page, e.g. "make P&S lecture 2".
---

# Probability & Statistics (P&S): subject profile

Always use this together with **`skills/fcis-lesson/SKILL.md`**, which has the build steps and rules. This file only holds what is specific to P&S.

## Basics
- **Code / year:** P&S (course code BSC123) · Year 1 · 1st term. Home-page key: `"1:P&S"` in `assets/catalog.js`.
- **Folder in the repo:** `ps/` · course data `ps/course.js` · lectures `ps/lecture-NN/`.
- **Reference lecture (copy its structure):** `ps/lecture-01/index.html` (course layout: sidebar + central Drive viewer + concise topics + "Section N · step by step").
- **Doctor:** Dr. Soad Bakry. **TAs** (sections): Radwa Reda and team.
- **Textbook:** Walpole et al., *Probability and Statistics for Engineers and Scientists*, 9th ed. Total marks: 100.

## Where the files are (Google Drive)
Batch Drive → First Year 26-27 → First Semester → "probability and statistics " → shortcut to the course folder
**"Probability and Statistics --- Mainstream --- Fall 2026"** (`1CbmbkQQfIyjHrPCqfSwgvYWbuB7I6OJe`).
- `Lectures/` (`1GEyj6-iH9rfhpuz9MlbvIa_I40rPsVJl`): "Lecture N.pdf", typed, so extract the text. **Only Lecture 5 has a recording** ("Lecture 5 Recording.mp4"). Never invent one for other lectures.
- `Sections/` (`1Unn6yTcnQnRDSyFt0xkdjUxCkZOWbys3`): one folder per section. These are the course's tutorials.
  - Sections 1–3: a typed **"_PPT"** (questions **and** answers on the same slides) plus **"Dr.soad Handwritten"** scans (CamScanner, no text layer). Use the PPT as the official answers. Link the handwritten file as `answers`, and don't transcribe it unless the user asks.
  - Sections 4–8: one PDF each.
- `Previous Midterm Exams/`: Fall 2024 (A) and Fall 2025, **with no answers**. They're in `pastExams`.
- `Assignment/`: Probability Assignment (1), which covers counting → Bayes → random variables → expectation.
- `Book/`: the Walpole PDF.
- The Drive search connector is flaky: `or` across several `parentId`s returns nothing, and pages get cut off. List one folder per call and follow `nextPageToken`.
- The files download without sign-in: `https://drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`. Extract the text with pypdf (`fcis-study-hub/.venv-manim/Scripts/python.exe -I`, and call `sys.stdout.reconfigure(encoding="utf-8")` because the slides use math-italic Unicode letters).

## Lecture ↔ book ↔ section map (Fall 2026)
| Lecture | Book sections | Topic | Section(s) |
|---|---|---|---|
| 1 | 2.1–2.2 | Sample space & events | S1 |
| 2 | 2.3–2.4 | Counting sample points, probability of an event | S2 (Counting I), S3 (Counting II) |
| 3 | 2.4–2.7 | Probability, conditional probability, Bayes | S4 (Probability of events) |
| 4 | 2.6–2.7, 3.1–3.3 | Bayes' rule + intro to random variables | S5 (Conditional + Bayes) |
| 5 | Ch. 3 | Random variables & probability distributions | S6 (+ recording) |
| 6 | Ch. 4 | Mathematical expectation (mean, variance) | S7 |
| 7 | Ch. 5 | Discrete distributions (Bernoulli, binomial, Poisson) | S8 |
| 8 | Ch. 6 | Normal distribution | — |
| 9 | Ch. 6 | Uniform distribution | — |
| 10 | 3.4 | Joint probability distributions | — |

Sections are matched **by topic, not by number** (they lag behind the lectures). `ps/course.js` holds every file ID found so far (2026-12-08); update it as new files appear. When a lecture has two sections, `course.js` supports the extra keys `tutorial2` / `answers2`.

## P&S conventions
- Book exercise numbers (2.1, 2.4, …) are the problem labels in the "Section N · step by step" topic (`<span class="tq-n">2.4</span>`).
- Notation as in the slides: $S$, events as capital letters, complement $A'$ (also $A^c$, $\bar A$), $A \cap B$, $A \cup B$, $A - B$, empty set $\varnothing$. Read "|" as "such that".
- Dice pairs are $(x, y)$ with x = first/green die, y = second/red die.
- **Long sets wrap badly in KaTeX** and push the page wider than a phone screen. Write any set longer than about 40 characters as plain text, `<span class="set">E = {(1,1), (1,2), …}</span>`, with a space after every comma. Keep KaTeX for short sets and formulas.
- **No amber** in P&S visuals: amber means acceleration/rate only. Colours: S = grey frame, A = white, B = red, result = red fill.
- The official section sheets have typos. Where the sheet is clearly wrong, give the correct answer with a one-line muted note saying the sheet differs. Where it's only doubtful, keep the sheet's answer and explain the doubt in a closed AI box. Always tell the user which ones you changed.

## Practicals and animations that fit P&S
- Existing (in `assets/labs.js`):
  - `Lab.diceGrid`: 6×6 two-dice outcomes. The rule buttons light up an event, with a complement toggle. Options: `rules: [[htmlLabel, "js expr in x,y"]]`, `rule`, `complement`.
  - `Lab.vennDie`: S = {1..6}. Pick A, B and ∩ / ∪ / ′ / −. It detects mutually exclusive events. Options: `events: [[label,[…]]]`, `a`, `b`, `op`.
  - `Anim.treeDiagram`: coin → coin/die tree, ending with "each path = one outcome".
  - `Anim.vennOps`: disjoint → overlap (∩) → union → complement.
  - `Lab.countSlots` (L2): interactive slot counter for multiplication rule, permutations, and combinations.
  - `Lab.bayesTree` (L4): 2-cause probability tree → Total Probability $P(D)$ → Bayes reversal $P(C \mid D)$.
  - `Lab.discreteDist` (L7): interactive Binomial $B(n, p)$ &amp; Poisson $(\lambda)$ PMF bar chart with mean line $\mu$ and highlighted bar $P(X = k)$.
  - `Lab.normalCurve` (L8): interactive $N(\mu, \sigma)$ bell curve with $z$-scores and shaded area $P(a < X < b)$.
- **Heading rule:** never place inline KaTeX (`$...$`) inside `<h2>` — `section.topic h2` uses `display: flex; gap: 12px`, which splits inline KaTeX into separate flex items and causes mobile overflow. Use plain text/Unicode in `<h2>`.
- **All 10 P&S lectures (L1–L10) and Sections 1–8 are complete.** Course-wide Arabic glossary lives in `ps/glossary.js`.
- Caption stops (key moments): a set becomes empty (mutually exclusive), all branches are counted, probabilities add to 1, the mean sits at the peak.

## Lecture 1 decisions (keep the same style)
- 4 topics + section: Random experiment & sample space · Events · Complement · Intersection, union & mutually exclusive (plus difference A − B from Section 1) · Section 1 · step by step.
- The course overview slides (2–9: book, marks, chapter list) go in one `rule-note` line above the topics, not in a topic of their own.
- The trees on slides 15–16 and the long listings on slides 22 and 25 sit in folded "＋" boxes with answer badges. The die examples on slides 27, 30 and 32 sit in one table.
- Past-exam questions that fit the lecture go in an amber AI box ("Exam practice", e.g. Midterm 2025 Q2, the sample-space part), because there are no official answers.
- Section 1: 2.1, 2.4, 2.8, 2.5, 2.9, 2.6, 2.7, 2.10, 2.11, 2.12, 2.18, all solved.
  - Sheet typos noted on the page: 2.9(e) is printed as "A′∩B" but means A ∪ B; 2.10(b) lists all 8 outcomes, but the answer is {SSS, SSN, SNS, NSS}; 2.12(c) is labelled "A ∪ B" but means A ∩ B.
  - 2.18(d): the sheet says "mutually exclusive". We keep that, with an AI box explaining the doubt.
