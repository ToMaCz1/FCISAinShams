---
name: fcis-physics1
description: Subject profile for Physics 1 (PHY1, Year 1 · 1st term, FCIS Ain Shams). Use together with fcis-lesson whenever making or fixing a Physics 1 lecture page, e.g. "make Physics lecture 3".
---

# Physics 1 (PHY1): subject profile

Always use this together with **`skills/fcis-lesson/SKILL.md`**, which has the build steps and rules. This file only holds what is specific to Physics 1.

## Basics
- **Code / year:** PHY1 · Year 1 · 1st term. Home-page key: `"1:PHY1"` in `assets/catalog.js`.
- **Folder in the repo:** `physics/` · course data `physics/course.js` · lectures `physics/lecture-NN/`.
- **Reference lecture (copy its structure):** `physics/lecture-01/index.html`. This is Lecture 1 in the final course layout (the old `physics/demo/` address now forwards there).
- **Doctors:** Dr. Salsabil Amin, Dr. Amr Mahmoud, Dr. Assem Abdel Nabi.
- **Textbook:** Serway & Jewett, *Physics for Scientists and Engineers*, 6th ed.

## Where the files are (Google Drive)
- **This year's course folder** "[BSC 121] Physics1_Fall26_For Students": `1VE7rWFg0Os2H7_0MJ8xlr8L03h6lNmhE`
  - `Lectures/` → `G1_G2_CSEC_SWE_DMM` (`1yG3tRUAoRBmUOVmyY0ZJVhHVZXcKi4qd`): one folder per lecture. Slides come "with notes" and "without notes"; prefer **with notes**.
  - `Tutorials/` (`1EE3_NsI5YcHxh70nGimbe8b8ndWEO-JT`): "Physics I tutorial N.pdf" and "Physics I tutorial N answer.pdf". The answer sheets are **handwritten scans**.
  - `Resources/Test Banks/` (`16HGV8JT9jy2wAW-NWJhp9w2URoKySG2D`): `TB_chapterN.pdf` + `TB_chapterN_Answers.pdf` (book MCQs, **by chapter**).
  - `Labs/`: lab-course files (not used on lecture pages).
- **Recordings:** this year's folder has **no videos**. The doctor's previous-year folder (`171JrYz1g929R58stafTYD6w9jXT-Q4ff`) and shared files have 2024/2025 recordings. Match them **by chapter**, not by lecture number (last year's numbering is shifted), and label them with their year.
- **Past exams:** none found in the Drive yet (2026-12-08). Ask the user where they are; never invent them.
- Lecture slides are **typed**, so extract their text. Tutorial sheets are typed too. Answer sheets are handwritten (transcribed in `fcis-notes/physics/tutorial-NN-answers.md`; handwritten slide notes in `lecture-NN-notes.md`).
- The Drive connector's text of a deck stops at about slide 42 and garbles math symbols; read the remaining slides in the built-in browser's Drive viewer (see `fcis-lesson` §1).

## Lecture ↔ chapter map (2026–27)
| Lecture | Chapter | Topic | Test bank |
|---|---|---|---|
| 1 | Ch. 2 | Motion in One Dimension | Ch. 2 |
| 2 | Ch. 3 | Vectors | Ch. 3 |
| 3 | Ch. 4 | Motion in Two Dimensions | Ch. 4 |
| 4 | Ch. 5 | The Laws of Motion | Ch. 5 |
| 5 | Ch. 4 | Circular motion (Ch. 4) + Revision | Ch. 4 |
| 6 | Ch. 6 | Circular Motion | — |
| 7–9 | Ch. 7–9 | Not uploaded yet (course roadmap: Work & Energy, Potential Energy, Momentum & Collisions) | — |

`physics/course.js` already holds every file ID found so far. Update it as new files appear.

## Physics conventions (use them consistently)
- Up = +, so free fall is $a_y = -g = -9.8$ m/s² (the lecture uses 9.8, not 9.81).
- Displacement $\Delta x = x_f - x_i$; the 4 kinematic equations are numbered 1–4 as in Lecture 1 (the "what's missing" table).
- Show vectors with $\vec r$; components $v_x$, $v_y$. Signs carry direction: "negative = the − direction", **never** "slowing down".
- Colour meaning in visuals: x / v_x white, v / v_y red, a amber, full vector grey.

## Practicals and animations that fit Physics
- Existing: `pathDistance`, `tangentSlope`, `equationPicker`, `freeFall`, `vectorComponents` (drag a vector: x/y parts, r, the calculator's tan⁻¹ and the quadrant fix), `vectorAdd` (drag A and B head-to-tail, A + B or A − B, presets) and the shared `sorter` (labs); `distanceDisplacement`, `constantAcceleration`, `quadrantAngle` (a vector visits the 4 quadrants with the slide-11 numbers), `headToTail` (the dog example), `dotAngle` (A·B = AB cos θ as B turns) (animations).
- The vector helpers in `labs.js` (`plane`, `gvec`, `vlab`, `compLines`, `thetaArc`, `ptLabel`, `angleStory`) are ready for L3 (2-D motion): reuse them for velocity components and projectiles.
- Likely next (build once, reuse):
  - L3/L5: projectile ($v_x$ constant, $v_y$ goes to 0 then negative, $a$ = −g) and uniform circular motion ($a_c$ toward the centre).
  - L4: forces and free-body diagrams, an incline with friction.
  - L6: banked curves and tension in circles.
- Pause at the key moments; the caption bar under the drawing states the fact (e.g. "At max height: v_y = 0 and y = max"). Use numbers (the lecture's, or simple ones) and show the working in the caption.

## Tutorial learning support (see fcis-lesson §4b)
- **Physics difficulty rule:**
  - **Easy:** one formula, with values straight from the question.
  - **Medium:** 2–3 steps: find an in-between value first, choose the equation, or a sign or unit step (e.g. cm → m).
  - **Hard:** stages or two objects (meeting), a quadratic, or derivatives.
  - **⏱ Long:** about 4 or more separate calculations.
- **Question types** (L1, extend per lecture): `direct` Direct kinematics · `freefall` Free fall up/down · `twostage` Two stages · `meeting` Meeting problem · `xt` x(t) → differentiate.
  L2 (vectors): `polar` Polar ↔ Cartesian · `distdisp` Distance vs displacement · `resultant` Add vectors by components · `compops` Component algebra · `magangle` |A ± B| and the angle · `dot` Dot product. For vectors, "Hard" also means several vectors with quadrant fixes or trig algebra.
  Angle answers in "Your turn" are always θ CCW from +x, 0°–360° (say so in the question text) and get `abs: 0.1`. Thinking-card key words come from the lecture's slide-45 phrases ("starts from rest" → $v_i = 0$, "stops" → $v_f = 0$, "freely falls" → $a = -g$, "max/min velocity" → $a = 0$).
- **Arabic wording:** acceleration is always **التسارع** (تسارع ثابت, تسارع الجاذبية, تسارعه/تسارعها), **never العجلة**. It is masculine, so write "التسارع ثابت" and "الثابت".
- **Glossary:** `physics/glossary.js` (one file for the whole course). Add the new terms of each lecture to it; don't make a new file. Use g = 9.8 in generators, like the lecture.
- **L1 data:** `physics/lecture-01/tutorial-data.js`. It has 15 generators and 5 cards (Q6 direct, Q12 free fall, Q8 two stages, Q9 meeting, Q3 x(t)).
- **L2 data:** `physics/lecture-02/tutorial-data.js`. 12 generators and 5 cards (Q1 polar, Q8 resultant, Q6 component algebra, Q7 |A ± B|, Q12 dot product). Vector Arabic terms: الضرب القياسي (dot, from the handwritten slide 39), الضرب الاتجاهي (cross, slide 44), المحصلة (resultant), عكس عقارب الساعة (CCW, slide 7).

## Lecture 1 decisions (keep the same style)
- 5 topics: Position, displacement & distance · Velocity & speed · Acceleration · Constant acceleration & the 4 equations · Free fall.
- Board examples (slides 15, 26), the 50 m building (40–43) and the keys example (44) sit in folded "＋" boxes with answer badges.
- Tutorial 1: all 15 problems solved step by step, as the last topic "Tutorial 1 · step by step". Q5's official method uses $x_f - x_i = v_f t - \tfrac12 a t^2$, which isn't one of the lecture's 4 equations, so it's explained in an AI box.
- Known board answers: slide 15 → Δx = 8 m, distance = 16 m (using the slide's numbers); slide 26 → 8 m/s, 4 m/s, 12 m/s², 18 m/s².

## Lecture 2 decisions (Vectors, Ch. 3)
- Slide numbers are those of **"Slides (with notes)"** (51 slides, the one in `course.js`). The "without notes" deck (49) has 2 fewer slides from slide 14 on (14–15 are extra copies of the compass slide).
- 5 topics: Vectors & coordinate systems (3–9) · The right angle: quadrants & directions (10–16) · Components, unit vectors & equal vectors (17–22) · Adding & subtracting (23–36) · Multiplying vectors (37–49; cross product slides 45–48 are marked "Read only" and sit in a folded box).
- Each topic has one quick check; slide 33's "It is your turn" MCQ is the topic-4 quick check.
- Tutorial 2: 12 problems. Q7 = the slide-28 example; Q10 = the slide-49 example. The sheet's textbook figures (Q5, Q8, Q9, Q10) are redrawn as small SVGs from the answer-sheet sketches (`figure.qfig`).
- Notes left: fix — slide 45 calls A×B = −B×A "commutative"; fix — Q12's official answer stops at C = 2î − 3ĵ (|C| = 3.61). Review — slide 8 drawings, slide 13 answers (worked out here), slide 41 θ ≈ 114° (added), Q3/Q8/Q9 rounding slips, Q7 method (half-angle) and notation, Q11 "(1)/(2)", Arabic terms, redrawn figures.
- Board answers: slide 12 → r = 4.30 m, θ = 216°; slide 25 → |R| = 4.5, θ = 333°; slide 26 → A = −î + 8ĵ; slide 28 → 1.15°; dog example → R = −7.9î + 0.6ĵ, 7.9 m, 175.7°; slide 41 → A·B = −12.
