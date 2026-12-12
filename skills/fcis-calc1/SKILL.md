---
name: fcis-calc1
description: Subject profile for Calculus 1 (CAL1, Year 1 · 1st term, FCIS Ain Shams). Use together with fcis-lesson whenever making or fixing a Calculus 1 lecture page, e.g. "make Calculus lecture 2".
---

# Calculus 1 (CAL1): subject profile

Always use this together with **`skills/fcis-lesson/SKILL.md`**, which has the build steps and rules. This file only holds what is specific to Calculus 1.

## Basics
- **Code / year:** CAL1 · Year 1 · 1st term. Home-page key: `"1:CAL1"` in `assets/catalog.js`.
- **Folder in the repo:** `calc1/` · course data `calc1/course.js` · lectures `calc1/lecture-NN/`.
- **Reference lecture (copy its structure):** `calc1/lecture-01/index.html` (course layout: sidebar + central Drive viewer + concise topics + "Section N · step by step").
- **Doctors:** Dr. Doaa Ezzat, Dr. Esraa Abdelraouf, Dr. Salsabil Mohammed.
- **Textbook:** *Calculus*, 3rd edition. Marks: final 60 · midterm 15 · assignments 20 · quizzes 5.

## Where the files are (Google Drive)
Batch Drive → First Year 26-27 → First Semester → "calculus 1" (`1-UJJ1hVrkKcQyH8jXLPf6O_GKHeZ-VRn`). It holds only a **shortcut** to the real course folder
**"Calculus I_Students2026-2027"** (`1mBcT_XoLk2z7BNAPh-SHzhN92PA_ELep`):
- `Lectures/` (`1JRMEiN-9EukQ3GzRagd4wBySDzXyNjBP`): "Calculus 1 -Lecture N.pdf", **typed**, so extract the text. Lectures 3, 6 and 9 sit in their own subfolders. Lecture 3's subfolder also has the **2026 recordings** (Part 1 trig, Part 2 inverse trig).
- `Sections/` (`1X4aOGyvz-ZRIrPwqn0-8XUCsd2K0_Xeg`): Sections 1–2 have a subfolder with a typed **pptx** (the questions) + a **handwritten PDF** (the TA's worked solutions). Sections 3–9 are handwritten PDFs only. There are **no separate answer sheets**: the handwritten PDF is the official answer.
- `Records/` (`1fZoo4IM1LcL6jOKNdMvaiQVIywowqWrh`): lecture recordings 1–9 (Lecture 4 in `Lec4/` as Part 1 + Part 2). File dates are 2023, so they are labelled **"Recording (earlier year)"**.
- `Sec Records/` (`1b2JedoSLZJVSPFPhTwko2I69dhlAYRv5`): section recordings, only Sections 2 and 3. (Section 3's recording isn't linked yet: Lecture 3 already uses `video` and `video2`.)
- `Midterm exam 27/`: one midterm PDF, **no answers** → `pastExams`. `Assignment/`: Assignment 27 → `extras`. `Book/`: "Math 2 book.pdf" + SOLUTIONS.pdf (not linked; unclear if they are this course's book).
- **`calc1/course.js` holds every file ID found so far (2026-12-09).** Update it as new files appear.
- Download without sign-in: `https://drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`. Extract with pypdf (`fcis-study-hub/.venv-manim/Scripts/python.exe -I`, `sys.stdout.reconfigure(encoding="utf-8")`). Slides with figures or worked examples are images: read those pages as images (Lecture 1: slides 4, 23, 25–26, 31–35).

## Handwritten sections: already transcribed
- **`fcis-notes\calc1\section-01.md` … `section-09.md`** (next to `fcis-study-hub\`, on the owner's PC; index in `calc1\INDEX.md`). Faithful transcriptions by Antigravity (Arabic explanations + the maths, `[?]` = 0). **Use these; don't re-read the handwritten PDFs.**
- Every `[note: …]` in them flags a slip in the handwriting: check it and turn it into a `note fix` / `note rev` at that spot on the page (rule 8 in fcis-lesson). Known notes: S3 p11, S4 p5/p7, S5 p1/p2/p6, S6 p1/p3, S7 p7/p8/p10/p11, S8 p8 (inc/dec intervals swapped), S9 p1.
- Need a re-check? Write it in `fcis-notes\_handoff\to-antigravity.md` and tell the user.

## Lecture ↔ chapter ↔ section map (2026–27)
| Lecture | Ch. | Topic | Section |
|---|---|---|---|
| 1 | 1.1 | Inequalities, functions, domain & range | S1 |
| 2 | 1 | Representing functions | S2 (+ recording) |
| 3 | 1 | Trigonometric & inverse trig functions | S3 (+ recording) |
| 4 | 2 | Limits: definitions, laws & techniques | S4 |
| 5 | 2 | Limits at infinity | S5 |
| 6 | 3 | The derivative & rules of differentiation | S6 |
| 7 | 3 | Chain rule, implicit & logarithmic derivatives | S7 |
| 8 | 4 | Maxima, minima & what derivatives tell us | S8 |
| 9 | 4 | Symmetry & graphing functions | S9 |

Sections match lectures **by number** for Section 1 (checked). For the others, check the section's topic against the lecture before using it.

## Calculus conventions
- Intervals as in the slides: $(a,b)$, $[a,b]$, $[a,\infty)$, $\mathbb R - \{2\}$, $\{u : u \ne 1\}$. On number lines: **filled dot = included**, **open dot = not included**.
- Inequality solutions end with $x \in \dots$ in an answer badge. Sign-chart tests list "value → true/false" per interval, like the section.
- Keep the slide's own variable names ($t$, $u$, $z$, $w$ in the book examples).
- Section problems are labelled as on the sheet: "[1] Inequalities" Q1–Q7, "[2] Vertical line test", "[3] Domain and range" (numbering restarts per part).
- **No amber** in Calculus visuals (amber = acceleration only). Colours: graph = white, the thing being tested (vertical line, test point, range bar, true interval) = red, domain bar = white/grey.

## Practicals and animations that fit Calculus
- Existing (in `assets/labs.js`, "Calculus 1" block):
  - `Lab.signChart`: test-the-intervals number line. `presets: [{label, f:"js in x", op:"<|<=|>|>=", roots:[…], holes:[…], x:[min,max], ans}]`.
  - `Lab.verticalLine`: drag a vertical line, count hits. `presets: [{label, x:"js in t", y:"js in t", t:[t0,t1], win:[xmin,xmax,ymin,ymax]}]` (parametric, so non-functions work; write 2π as 6.2832).
  - `Lab.domainRange`: graph in a window with a domain bar (white) and range bar (red), holes and asymptotes. `presets: [{label, f:"js in x", win:[…], dom, ran, asym:[…]}]`.
  - `Anim.functionMachine`: inputs → f(x) = x² → outputs; stops at "each input gets one output", "two inputs can share an output", "one input with two outputs is NOT a function".
  - Physics' `Lab.tangentSlope` (any `x(t)`, tangent + secant) fits the derivative lectures (L6–L8).
  - `Lab.transformGraph` (L2): interactive $y = c\,f(a(x-b)) + d$ vs. base $f(x) \in \{x^2, |x|, \sqrt{x}, x^3\}$.
  - `Lab.unitCircle` (L3): interactive unit circle $(\cos\theta, \sin\theta)$ + live sine wave.
  - `Anim.limitApproach` (L4): one-sided walkers approaching a hole + moved dot at $x = 1$ ($\lim = 2 \ne f(1) = 3$) and a jump at $x = 3$ ($4 \ne 1 \implies \text{DNE}$).
  - `Lab.limitExplorer` (L4): drag $\Delta x = x - a$ across $0/0$ rational/conjugate holes and a piecewise jump.
  - `Anim.squeeze` (L4): pinches $g(x) = x^2 \sin(1/x)$ inside the funnel $-x^2 \le g(x) \le +x^2$ down to $L = 0$.
  - `Lab.asymptoteCheck` (L4): sign check $\text{nonzero}/0^\pm = \pm\infty$ and cancelled hole vs vertical asymptote.
  - `Anim.powerRule` (L6): reused with `data-opts='{"v":"x"}'`.
- **All 9 Calculus 1 lectures (L1–L9) and Sections 1–9 are complete.** Course-wide Arabic glossary lives in `calc1/glossary.js`. Never place inline KaTeX (`$...$`) inside `<h2>` (causes mobile flex overflow).
- Caption stops (key moments): a sign change at a root, a hole/denominator = 0, 2+ hits on one vertical line, the left and right limits agree or differ, $f' = 0$ at a max/min.

## Lecture 1 decisions (keep the same style)
- 5 topics + section: Calculus, number sets & symbols (3–13) · Inequality rules: linear & absolute value (14–19) · Quadratic inequalities: test the intervals (15, 20–21) · Functions & the vertical line test (22–30) · Finding domain & range (31–35) · Section 1 · step by step.
- Course info (slide 2) goes in one `rule-note` line. "Why calculus?" (slides 4–7) goes in a folded box. The sets, symbols and intervals are tables.
- Examples 1–3 and the slide 31–35 examples sit in folded "＋" boxes with answer badges. Section tips (factoring signs, denominator zeros never included, read D left→right and R bottom→top, p/q rule) appear as bullets marked "(Section 1)".
- The 4 section VLT graphs are copied as "Section graph 1–4" presets in Practical 2.
- Notes on the page (all review notes, no corrections):
  - Section 1 p1: the sheet writes $\mathbb R = \{Q, Z, N\}$; we use the lecture's wording.
  - Section 1 p8: heading "Quadratic" but $3x^4 - 10$ (answer correct).
  - Section 1 p9: Range $= \mathbb R$ for $(x+1)/((x+2)(x-3))$ given without steps; the check is in an AI box.
