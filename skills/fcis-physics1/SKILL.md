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
- The Drive connector's text of a deck is cut off (about slide 42 in L2, slide 28 in L3: it depends on the amount of text) and garbles math symbols; read the remaining slides in the built-in browser's Drive viewer (see `fcis-lesson` §1).

## Lecture ↔ chapter map (2026–27)
| Lecture | Chapter | Topic | Test bank |
|---|---|---|---|
| 1 | Ch. 2 | Motion in One Dimension | Ch. 2 |
| 2 | Ch. 3 | Vectors | Ch. 3 |
| 3 | Ch. 4 | Motion in Two Dimensions | Ch. 4 |
| 4 | Ch. 5 | The Laws of Motion (done: `physics/lecture-04/`) | Ch. 5 |
| 5 | Ch. 4 | Circular motion (Ch. 4) + Revision (done: `physics/lecture-05/`) | Ch. 4 |
| 6 | Ch. 6 | Newton's laws in circular motion (done: `physics/lecture-06/`; Tutorials 6 + 7) | none for Ch. 6 |
| 7 | Ch. 7 | Work and Energy (done: `physics/lecture-07/`; Tutorial 8) | Ch. 7 |
| 8 | Ch. 8 | Conservation of Energy (done: `physics/lecture-08/`; Tutorial 9) | Ch. 8 |
| 9 | Ch. 8 | Conservation of Energy (2) & Power (done: `physics/lecture-09/`; no Tutorial 10 yet) | Ch. 8 |

`physics/course.js` already holds every file ID found so far. Update it as new files appear.

## Physics conventions (use them consistently)
- Up = +, so free fall is $a_y = -g = -9.8$ m/s² (the lecture uses 9.8, not 9.81).
- Displacement $\Delta x = x_f - x_i$; the 4 kinematic equations are numbered 1–4 as in Lecture 1 (the "what's missing" table).
- Show vectors with $\vec r$; components $v_x$, $v_y$. Signs carry direction: "negative = the − direction", **never** "slowing down".
- Colour meaning in visuals: x / v_x white, v / v_y red, a amber, full vector grey.

## Practicals and animations that fit Physics
- Existing: `pathDistance`, `tangentSlope`, `equationPicker`, `freeFall`, `vectorComponents` (drag a vector: x/y parts, r, the calculator's tan⁻¹ and the quadrant fix), `vectorAdd` (drag A and B head-to-tail, A + B or A − B, presets), `projectile` (sliders v<sub>i</sub>, θ<sub>i</sub>, launch height; old paths stay faint; the caption says which formulas are allowed: symmetric / not symmetric / horizontal) and the shared `sorter` (labs); `distanceDisplacement`, `constantAcceleration`, `quadrantAngle` (a vector visits the 4 quadrants with the slide-11 numbers), `headToTail` (the dog example), `dotAngle` (A·B = AB cos θ as B turns), `projectile` (v<sub>xi</sub> = 10, v<sub>yi</sub> = 19.6 m/s: stops every second, the ball's white x-shadow and red y-shadow share one clock, top at 2 s, lands at 4 s, R = 40 m) (animations).
- The vector helpers in `labs.js` (`plane`, `gvec`, `vlab`, `compLines`, `thetaArc`, `ptLabel`, `angleStory`, `gridStep`) work for any 2-D drawing.
- Likely next (build once, reuse):
  - L5 (done): see "Lecture 5 decisions" below. Circular helpers in `labs.js`: `cpt` (point on a circle), `cdir` (unit vector at an angle), `ring`, `ballAt`, `tipLabel`, `rightMark`.
  - L6 (done): see "Lecture 6 decisions" below.
- **L4 (laws of motion) components:** animations `freeBody` (a 2 kg block: mg, n, F = 16 N, f = 6 N appear one at a time, then ΣF = 10 N (white) and a = 5 m/s² (amber), then F = f → ΣF = 0, a = 0), `elevator` (10 kg on a scale in a lift: n = 98 / 118 / 98 / 78 N; the lift moves on the left, the FBD on the right changes only at stops; a dashed tick marks the length of mg), `pulley` (4 kg on a smooth table + 1 kg hanging: FBD 1, FBD 2, add → a = 1.96 m/s², T = 7.84 N); practicals `netForce` (F₁, F₂, m, starting velocity; the camera follows the block so the floor marks show the speed) and `incline` (θ, μ, m; mg sinθ white, mg cosθ red, n, f, a; "friction can hold it" case; mass cancels). Force arrows: up/down forces grey, forces along the motion white, ΣF white and thicker, a amber. Keep every force to ONE scale (N → px) inside a drawing; when the arrows get too short, change the numbers rather than the scale (L4 changed F = 10 → 16 N for this).
- Pause at the key moments; the caption bar under the drawing states the fact (e.g. "At max height: v_y = 0 and y = max"). Use numbers (the lecture's, or simple ones) and show the working in the caption.

## Tutorial learning support (see fcis-lesson §4b)
- **Physics difficulty rule:**
  - **Easy:** one formula, with values straight from the question.
  - **Medium:** 2–3 steps: find an in-between value first, choose the equation, or a sign or unit step (e.g. cm → m).
  - **Hard:** stages or two objects (meeting), a quadratic, or derivatives.
  - **⏱ Long:** about 4 or more separate calculations.
- **Question types** (L1, extend per lecture): `direct` Direct kinematics · `freefall` Free fall up/down · `twostage` Two stages · `meeting` Meeting problem · `xt` x(t) → differentiate.
  L2 (vectors): `polar` Polar ↔ Cartesian · `distdisp` Distance vs displacement · `resultant` Add vectors by components · `compops` Component algebra · `magangle` |A ± B| and the angle · `dot` Dot product. For vectors, "Hard" also means several vectors with quadrant fixes or trig algebra.
  L3 (2-D motion): `rt` r(t) → differentiate · `kin2d` 2-D constant acceleration · `proj` Projectile landing below the launch · `target` Projectile through a given point (incl. two objects meeting) · `range` Range & max-height formulas · `twostage` Two stages.
  Angle answers in "Your turn" are always θ CCW from +x, 0°–360° (say so in the question text) and get `abs: 0.1`. Thinking-card key words come from the lecture's slide-45 phrases ("starts from rest" → $v_i = 0$, "stops" → $v_f = 0$, "freely falls" → $a = -g$, "max/min velocity" → $a = 0$).
- **Arabic wording:** acceleration is always **التسارع** (تسارع ثابت, تسارع الجاذبية, تسارعه/تسارعها), **never العجلة**. It is masculine, so write "التسارع ثابت" and "الثابت".
- **Glossary:** `physics/glossary.js` (one file for the whole course). Add the new terms of each lecture to it; don't make a new file. Use g = 9.8 in generators, like the lecture.
- **L1 data:** `physics/lecture-01/tutorial-data.js`. It has 15 generators and 5 cards (Q6 direct, Q12 free fall, Q8 two stages, Q9 meeting, Q3 x(t)).
- **L2 data:** `physics/lecture-02/tutorial-data.js`. 12 generators and 5 cards (Q1 polar, Q8 resultant, Q6 component algebra, Q7 |A ± B|, Q12 dot product). Vector Arabic terms: الضرب القياسي (dot, from the handwritten slide 39), الضرب الاتجاهي (cross, slide 44), المحصلة (resultant), عكس عقارب الساعة (CCW, slide 7).
  L4 (laws of motion): `netF` Net force ↔ acceleration (vectors) · `rtF` x(t), y(t) → a → net force · `equil` Equilibrium of a knot · `elevator` Apparent weight in an elevator · `connected` Connected bodies (string & pulley) · `inclineF` Incline with friction & a push. L4 difficulty: a simple pair of connected bodies (no friction, no incline) is Medium; with an incline or friction, or two unknowns solved together with trig, it is Hard.
- **L4 data:** `physics/lecture-04/tutorial-data.js`. 9 generators and 5 cards (Q1 netF, Q3 equil, Q4 elevator, Q6 connected, Q8 inclineF). Arabic terms: القوة المحصلة (net force), مخطط الجسم الحر (free-body diagram), الاتزان (equilibrium), القوة العمودية / رد الفعل العمودي (normal force), الاحتكاك السكوني / الحركي, الشد (tension), بكرة (pulley), قوة التلامس (contact force), ميزان زنبركي (spring scale).
  L5 (circular motion): `total` a_t + a_c → total · `vecSplit` total a in î, ĵ → radial part → speed · `ucm` revolutions per second → ω → a_c · `angSplit` total a at an angle from the radius → a cos θ, a sin θ, v · `release` string breaks → projectile → speed → a_c.
  L6 (Ch. 6): `fricC` friction is the centripetal force · `conical` conical pendulum · `twoString` two strings, two unknowns · `dipHill` bottom of a dip / top of a hill (limit n = 0) · `ropeAngle` a rope at an angle (T − mg cos θ = mv²/r, a_t = g sin θ). Revision (Tutorial 6): `meeting`, `twostage`, `kin2d`, `inclineProj` incline then projectile, `wallFric` smallest/largest push.
- **L6 data:** `physics/lecture-06/tutorial-data.js`. Keys are the badges '6.1'…'6.5' and '7.1'…'7.5' (two sheets on one page). 10 generators, 7 cards (6.2, 6.5, 7.1–7.5). Arabic terms: القوة المركزية (centripetal force), البندول المخروطي, منحنى مائل (banked), منعطف أفقي (flat curve), قرص دوّار (turntable), أعلى نقطة, منخفض (dip).
- **L5 data:** `physics/lecture-05/tutorial-data.js`. 5 generators and 5 cards (one per question). Arabic terms: التسارع المركزي (centripetal), التسارع المماسي (tangential), التسارع القطري (radial), التسارع الكلي, الحركة الدائرية المنتظمة / غير المنتظمة, الزمن الدوري (period), التردد (frequency), السرعة الزاوية (angular velocity), دورات (revolutions).
- **L3 data:** `physics/lecture-03/tutorial-data.js`. 9 generators and 5 cards (Q2 kin2d, Q4 proj, Q6 target, Q7 range, Q9 two stages). 2-D Arabic terms: المقذوف (projectile), المدى الأفقي (range; the handwritten slide 13 writes "range المدى"), زمن الطيران (time of flight), زاوية القذف (angle of projection), معادلة المسار (path equation).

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

## Lecture 3 decisions (Motion in Two Dimensions, Ch. 4)
- Slide numbers are those of **"Slides (with notes)"** (32 slides, `1euI-rOcTASTEajT_tE9_pAVisWzadZM_`, now in `course.js`). The "without notes" deck (`13vivwBIQiZ5ZNuTVVRyWiR4J9oZtHsul`) has fewer pages: don't quote its numbers. The lecture folder also has "Lecture 3 extra Problems.mp4" (`video2`, "Extra problems (video)"); its recording shortcut points to the same 2024 video.
- The Drive connector's text stops at slide 28 here. Slides 13–16 are **board** slides (the derivations are only in the handwriting, `fcis-notes/physics/lecture-03-notes.md`).
- 5 topics: Position, velocity & acceleration in 2D (2–6) · The kinematic equations in 2D (7–10: fish example, slide-10 max-x example) · Projectile motion: two motions, one clock (11–14, 17–18 + path equation) · Max height, range & time of flight (15–16, 19–20, 26) · Other projectile types & worked examples (21–31: cliff stone, netball, ski jump in folded boxes).
- Tutorial 3: 9 problems. Figures for Q4, Q5, Q6 (P4.54), Q9 redrawn as small SVGs.
- Notes left: **fix** — slides 18/22 write V<sub>yf</sub> = V<sub>i</sub> − gt (should be v<sub>yi</sub> − gt); slide 29 "tan 5°" and 0.7 + 1.8 = 2.53 (y is 0.73); Q6's official intermediates (10 tan 40° = 7.27, cos² 40° = 0.65; really 8.39 and 0.587; the final 10.7 m/s is right). **Review** — slide 8 angle 339.4° and slide 9 r<sub>f</sub> = 360î − 72.8ĵ m (worked out here), slide 27 "42 × 0.86", slide 29/30 handwriting roundings, Q2's mislabelled parts on the answer sheet, Q3/Q5 rounding (11.27 m, 2.09 s), Q4 down = + on the sheet, Q7 "why the smaller angle", Q9 notation slips, Arabic terms, redrawn figures.
- (L3 board answers below.)

## Lecture 4 decisions (The Laws of Motion, Ch. 5)
- Slides (with notes) `1PZdtdHwM4EQYnIF-migwXa7ULc6aAHd_`, 41 pages; quote the **viewer's page numbers**. Up to page 29 they equal the printed slide numbers; from page 30 the printed number is one higher (page 30 prints "31"). The `fcis-notes` transcription uses page numbers too. The "without notes" deck is `1EMgg5gISeyfntYq8Gx71zLrHeDGchTcG` (not in course.js). The connector's text stops at page 39; pages 25–41 were read in the Drive viewer.
- 6 topics: Forces & FBDs (3–5) · Newton's laws: equilibrium or acceleration? (6–11) · Normal force & the elevator (12–15, 30) · Friction: smooth, rough & inclined (16–20, 31, 36) · Tension: strings & pulleys (21–29) · Contact force & forces as vectors (32–40). 12 quick-check questions in 6 quick checks, 7 tips.
- Tutorial 4: 9 problems; figures for Q3, Q5–Q9 redrawn. Notes: **fix** — slide 26 brackets missing in "M₂g sinθ − m₁a + m₁g" and "t = 2 s" (the question says 4 s; 14.28 = 3.57 × 4); Q1 "375 m/s" (37.5); Q2 "37.5 m/s²" (37.36; final 112 N right); Q6 T = 26.14 N (26.74, as on slide 26). **Review** — slide 19 "f3", worked-out results for slides 28 (T₁ ≈ 30.0 N, T₂ ≈ 24.2 N), 29 (T₁ ≈ 0.60 mg, T₂ ≈ 0.80 mg), 30 (48.2 N, 31.8 N), 38 (1.75 m/s², 31.0°), 39 (29.1 N); Q1 angle rounding; Q8 "horizontal" label / μk unused; Arabic terms; redrawn figures.
- L3 board answers: slide 4 → Δr = 3î + 6ĵ m; slide 8 → a = 0.8î − 0.3ĵ m/s²; slide 9 → v = 24î − 6.5ĵ m/s, 344.8°; slide 10 → 20.1 m; slide 26 → 53.1°; slides 27–28 → h ≈ 51.8 m, H ≈ 67.5 m, |v<sub>A</sub>| ≈ 27.4 m/s; slide 29 → 2.53 m &lt; 3 m; slides 30–31 → d = 43.2 m, 27.4 m/s at 290.7°.

## Lecture 5 decisions (Circular Motion, Ch. 4 + Revision)
- Two decks, one page: Part 1 (circular motion, `18nfHeEBZJbThWnPX00pGgh6gpnqWssSw`, 23 pages) is topics 1–5; Part 2 (revision, `1sygHkcP1EplfnsYqLtUUrj52LAcBdFs-`, 12 pages) is topic 6 "Revision (Part 2): worked problems", with each of its 7 examples in a folded box saying which lecture it revises. Quote **viewer page numbers**: in Part 1, pages 1–19 equal the printed numbers, then page 20 prints "21", 21 → "22", 22 → "24", 23 → "25". The connector's text of Part 1 stops around page 21 and garbles all the maths; read the pages as images (see `fcis-lesson` §1, image PDFs).
- 6 topics: Uniform circular motion (2–6, 9) · Centripetal acceleration (7–8) · Period, frequency & ω (10–12) · Non-uniform: a_t and a_c (13–17) · Worked examples (18–22) · Revision (Part 2). 12 quick-check questions in 6 quick checks, 7 tips.
- **Tutorial 5:** this year's Tutorials folder has no Tutorial 5 (2026-12-11). The 2025 "Physics I tutorial 5 answer.pdf" (`14WOiHpVvsXyb0froam2KJhF3t2DnM5up`, in the 2025 folder `1CMpcbCj-GKhX2FqjwpZ65Cj6ztxMWXiM`) has the questions printed on it; it is used and labelled "(2025)", with a review note. Swap in this year's sheet when it appears. Q4 = lecture page 19 (Example 2).
- Components: animations `circular` (r = 5 m, v = 10 m/s: v tangent; a quarter turn later same speed, new direction; a_c = 20 m/s² to the centre; cut the string → it leaves along the tangent) and `tangentRadial` (r = 5 m: speeds up 2 → 5 m/s, a_t = 3; a_c = 5; total 5.83; constant speed → a = a_c; slows 5 → 2 m/s, a_t opposite v, a_c = 0.8); practicals `circular` (v, r sliders → a_c, T, f, ω; the caption compares with the last setting: v × 2 → a_c × 4) and `accelPoint` (slide 20: CW/CCW, speeding up/slowing down, point A–D → a = … î + … ĵ). Both accelerations are amber; a_t is drawn just outside v (offset along the radius) so the two arrows never sit on top of each other, and labelled with `vlab` on the outer side.
- Notes: **fix** — Tutorial 5 Q1 "a<sub>t</sub> = 6 m/s²" (0.600; its own 1 m/s² and 53.1° use 0.6). **Review** — page 11 "F" for the frequency, page 13 board label a_c (likely a_t), page 22 "aligns with the velocity" (a_t is opposite: slowing down), revision page 5 handwriting 45 s vs 46 s, revision page 9 "??" (13.5 m worked out here), Tutorial 5 source (2025), Q2 projection explained + a_t added, Q5 down = +, Arabic terms, redrawn figures.
- Board answers: page 11 → 4.1 m/s² up; 12 → 1.6 m/s² west; 18 → 1.4855 m/s²; 19 → a_c 12.99, a_t 7.5, v 5.699; 21 → B, r = 9 m, (0, −9); 22 → 320 m. Revision: V₂ = V₁/√2; 40.9 m; 46 s; 0; 3.34 m/s and 309.1°; 13.5 m; 24.84 N.

## Lecture 6 decisions (Newton's laws in circular motion, Ch. 6)
- Slides (with notes) `1cviJBUM_Xo3fQauFiRixILhLjvVhEvNe`, 44 pages; quote **viewer page numbers**. Pages 1–41 equal the printed numbers; page 42 prints "43", page 43 prints "44". The problems are numbered 1–7, 9, 10 (no Problem 8). The connector's text stops at page 37; pages 37–44 were read in the Drive viewer (`innerText` works: the deck is typed). Banked curve (39–41) is marked "read only" in the handwriting → a folded box.
- 5 topics: ΣF = mv²/r and "F_c is not a new force" (3–16) · horizontal circle + conical pendulum (17–22) · vertical circles: loop, roller coaster, Ferris wheel, v_min = √(gr) (23–30) · ball on a rope at any angle (31–34, 43) · flat and banked curves (35–42). 10 quick-check questions in 5 quick checks, 6 tips.
- **Two tutorials on one page.** This year's Tutorial 6 (`1g5A_…`) is a *revision* sheet (Ch. 2, 4, 5: meeting, rocket, fish = L3 slides 8–9, incline P5.101, wall P5.66). Tutorial 7 (`10XW7u9-…`) is the Ch. 6 sheet, so it was moved from Lecture 7 to Lecture 6 in `course.js` (`tutorial2`). Sections `#t-tutorial6` and `#t-tutorial`; question badges "6.1…" and "7.1…". **Lecture 7 (Work & Energy) has no tutorial in course.js now:** look for Tutorial 8 when it appears.
- **No answer sheets** for Tutorials 6 and 7 anywhere in the Drive (this year or 2025, checked 2026-12-11): all answers were worked out here (they match the textbook's known answers: 15 s/30 m/s/225 m; 1.52 km, 36.1 s; 0.0850; 108 N/56.2 N; 2.49 × 10⁴ N, 12.1 m/s; 20.6 N, 3.35, 32.0, 32.2 m/s² at 5.98°) and each sheet has a review note. Check them when answers are uploaded.
- Components: animations `whoPulls` (three scenes, one at a time: string T = 8 N top view · flat curve f = 7840 N rear view · banked curve n sin θ, θ = 20° → 13.4 m/s; FBD first, then ΣF white to the centre) and `verticalCircle` (10 kg, r = 10 m, 14 m/s: bottom n = 294 N, top upside down n = 98 N, then v_min = 9.9 m/s with n = 0, then 7 m/s → falls). Practicals `conical` (θ, L, m → r, T, v, period; mass cancels), `vcircle` (bottom / top sitting on it / top upside down; v, r, m → n; n < 0 → leaves the seat or the track) and `flatCurve` (v, r, μ, m; needed mv²/r vs max μmg bars; too fast → slides off along the tangent). Helpers `dashLine`, `toCentre`, `lerp`.
- Notes: **review** — slide 22 empty solution box (handwriting used), slide 27 "minimize centripetal forces" wording, slide 32 θ reference, slide 34 "v = 8 m/s" in the givens (it is T = 8 N), page 42 handwriting uses F_t for the total, problem numbering (no 8), Tutorials 6/7 have no answer sheets, redrawn figures, Arabic terms.
- Board answers: Problem 1 → 216 N; 2 → 787 N, 0.857 m/s²; 3 → 49 N down; 4 → 8100 N; 5 → 292 N; 6 → 6.5 N; 7 → 13.4 m/s; 9 → 215 N; 10 → 8.88 N.

## Lecture 7 decisions (Work and Energy, Ch. 7)
- Slides (with notes) `1Tn4qTeZKG2jYyaw4-ShFxVmeBtbwoJmf`, 33 pages; viewer pages equal the printed slide numbers. Recording (2025) `15NRw7sWCeVTMwZFKXTFws9hkllcrT_GB`. Test bank Ch. 7 (`1hj-E0Lj4YNaW0tVeyKLxIoIQWTJ5sOTd`) + answers (`1YXfXRBvxXaQJmTfWcKopVX7KaQYx7i2m`).
- 5 topics: Work by a constant force (2–7, 11) · Work done by gravity: horizontal, vertical & incline (8–10) · Work by a varying force: area & integration (12–17) · Hooke's law & work done by a spring (18–22) · Kinetic energy & the Work–Kinetic Energy Theorem (23–32; slide 25 proof marked "read only" → folded box). 10 quick-check questions in 5 quick checks, 5 tips.
- **Tutorial 8** (`1OAGXbviLh7O0-pgH-IxO9-6fUjncTENR`) + official handwritten answers (`18yrUEBkGsdv0gAEZksauUu8QJ8LPuced`): 9 problems. Figures for Q5, Q6 redrawn. Question types: `constW`, `springW`, `vecKE`, `wke`, `springRamp`, `fricLoop`. 9 generators, 5 cards (Q2, Q3, Q4, Q7, Q8).
- Components: animations `workAngle` (10 N over 4 m at 0°, 60°, 90°, 180° showing F cos θ and W bar) and `workKE` (2 kg block: +6 N pull over 2 m raises K 4 → 16 J; −6 N friction over 2 m lowers K 16 → 4 J); practicals `workArea` (Example 3 signed area + Example 4 trapezoid, drag x_i and x_f) and `springWork` (k, x_i, x_f → F_s = −kx, W_s = ½k(x_i² − x_f²), defaults match Example 5).
- Notes: **fix** (1) — Tutorial 8 Q7(e) official answer stops at K_f = 159.5 J without solving for speed v_f = 5.65 m/s. **Review** (6) — slide 26 Example 6 blank solution worked out here (1.20 J, 5.00 m/s, 6.30 J); Q2(b) 36.86° vs 36.87°; Q5 official flips both sides' signs (same 23.6 J); Q8 sketch writes 20° and x_f² − x_i² (answers use 60° and match); Q9(c) rounded μ = 0.15 → 2.3 vs 2.29 rev; redrawn figures; Arabic terms.
- Board answers: Ex 1 → 31.9 J, 0, 0, 31.9 J; Ex 2 → 175 J; Ex 3 → −26 J; Ex 4 → 30 J; Ex 5 → 1.2 J; Ex 6 → 1.20 J, 5.00 m/s, 6.30 J; Ex 7 → −68 J; Ex 8 → 0.6 m/s; Ex 9 → −3.3 J.

## Lecture 8 decisions (Conservation of Energy, Ch. 8)
- Slides (with notes) `1glpu5Tps4zJFGY689tl5GUpj5zyCQcck`, 34 pages (title slide prints "Lecture 9" from 2025 numbering). Recording (2025) `1bgo9UWIoeE-tGW7s4VIE12zBUTBGb8pz`. Test bank Ch. 8 (`1CxTFS9BsqCkHqclQ5ZgytUsvReCEkfCf`) + answers (`1N4Uo4IVJPIJVxv8se9tjZ7M8yOEDCNZA`).
- 4 lecture topics + Tutorial 9: Energy & PE ($U_g, U_s$, 3–10) · Systems & conservative vs. non-conservative forces (11–13) · Isolated systems $E_i = E_f$ (14, 16–18, 21–22, 24–27, 32–33) · Non-isolated systems $E_f - E_i = (F - f)s$ (15–16, 19–20, 23, 28–31). 8 quick-check questions in 4 quick checks, 5 tips.
- **Tutorial 9** (`1DLUqvc9h6CwP3egq7d5txvM9iFC7h42U`) + official handwritten answers (`1QrH6BMJIrWG-tU_nLLS7U2DCY066-lle`): 10 problems (Q10 = Lecture 8 Problem 7). Figures for Q2, Q4, Q6, Q7, Q9 redrawn. 10 generators, 6 thinking cards (Q2, Q4, Q5, Q6, Q7, Q9).
- Components: animation `energySwap` (2 kg ball on smooth U-track, $h = 5$ m, live $K, U_g, E$ bars); practicals `pendulumEnergy` ($L, \theta, m \to h, U_g, v_B$, defaults match Problem 3) and `rampFriction` ($f, h, m$ on $30^\circ$ ramp + floor, defaults match Problem 2).
- Notes: **review** — Slide 27 Problem 6 $V_B^2 = (\dots)^{1/2}$ slip; Tutorial 9 Q2(a) $V^2$ typo and Q2(b) missing on official sheet (worked out here: $5.00$ m); Q7(a) missing square visually; redrawn figures; Arabic terms.
- Board answers: P1 → 12 J; P2 → 2.54 m/s, 1.93 m; P3 → 54°; P4 → 15 J; P5 → 0.22 m; P6 → 2.2 m/s; P7 → 0.71 m/s; P8 → −8 J; P9 → 953 N/m, 19.7 m/s.
