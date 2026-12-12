# Changelog

Every change is explained here (newest first), so everyone knows what happened.

## 2026-12-12 · Intro to CS Lecture 10: Loops (Part 2), the last ICS lecture
- **New page** `ics/lecture-10/`: 5 topics (break, continue, prime test, least common multiple, nested loops) + 18 slide exercises step by step, with Arabic questions, 3 thinking cards and Your-turn generators.
- **New visuals** in `assets/labs.js`: `Anim.nestedLoop` and `Lab.jumpCompare` (break against continue).
- Added glossary words, the lecture to `ics/course.js` and `assets/catalog.js`, and marked all ICS lectures done in the ICS skill.
- **To check:** correction notes for slides 16/25 (the code calls 1 prime), 22 (missing `;`), 23 (`For`), 25 (extra `;`), 28 (commas in `for`) and two slips in the doctor's handwriting (slides 6, 25). Review notes (🔍) for the answers the slides don't print (169, 19 iterations), slides 26–27 (sample text differs) and `void main`.

## 2026-12-12 · Intro to CS Lecture 9: Loops (Part 1)
- **New page** `ics/lecture-09/`: 5 topics (while, infinite loops, loops that solve problems, do … while, for) + 15 slide exercises solved step by step, with Arabic questions, 3 thinking cards and Your-turn generators.
- **New visuals** in `assets/labs.js`: `Anim.forCycle` and `Lab.loopCompare` (while against do … while).
- **Fix** in `assets/thinkcard.js`: the "Up = + · origin marked" caption now shows only on Physics drawings; a card with no picture says so instead. Physics pages are unchanged.
- Added loop words to `ics/glossary.js`, and the lecture to `ics/course.js` and `assets/catalog.js`.
- **To check:** correction notes for slide 12 (missing `;`) and slide 27 (repeated `<<`, curly quote). Review notes (🔍) for slides 26–27 and 36, and for the answers the slides don't print (11 years, 2550, 2027025).

## `main` · Intro to CS · Lecture 8 (Conditional Statements · Part 2) (2026-12-12)
**Why:** adds Lecture 8: `++` / `--`, the `? :` operator, leap year and precedence, nested `if` traps, Boolean values, and all slide exercises step by step (19 questions).
- New in `assets/labs.js`: `Anim.prePost` (`A = ++B` against `A = B++`) and `Lab.leapYear`.
- Added `tutorial-data.js`, glossary words, course and catalog entries.
- Fix note: slides 13 and 15 have a curly quote inside the code; the page uses straight quotes.
- Review note: slide 31 asks what happens without `default` and prints no answer; ours uses Lecture 7.

**What to check:** open Intro to CS Lecture 8; try the animation, the leap-year practical and Q11.

## `main` · Intro to CS · Lecture 7 (Conditional Statements · Part 1) (2026-12-12)
**Why:** adds Lecture 7: error types, if / if … else, logical operators, the else if ladder with `pow`, `switch`, and all slide exercises step by step (17 questions).
- New in `assets/labs.js`: `Anim.switchFall` (with and without `break`) and `Lab.ifLadder` (ladder vs separate ifs).
- Added `tutorial-data.js`, glossary words, course and catalog entries.
- Fix note: slide 9's solution ends with `+ 12`; it should be `+ 32`.
- No answer sheet exists for this lecture; review notes mark the steps that are ours.

**What to check:** open Intro to CS Lecture 7; in Review mode (🔍) read the notes, especially Q17 (slide 53, the slides give no answers).

## `main` · Calculus 1 Lecture 4: real step-by-step solutions (2026-12-12)
- Section 4 solutions rewritten one small step at a time, saying why (same answers).
- Two tips added; the text above the animations and practicals shortened to one sentence.

**What to check:** open Calculus 1 Lecture 4, Section 4, and open any Solution.

## `main` · Intro to CS · Lecture 6 (Introduction to C++) (2026-12-12)
**Why:** Adds Lecture 6 of Intro to Computer Science covering the C++ build pipeline, program structure, escape sequences, data types, identifier rules, scope, arithmetic/precedence, `cin`, and compound assignment.
- **New page `ics/lecture-06/index.html` + `tutorial-data.js`**: 4 topics + slide exercises Q1–Q4 step by step, a quick check per topic, 2 `Solve it with me` cards, 4 `Your turn` generators (integer division/modulus, precedence, compound assignment, input/output), and 10 Arabic glossary terms.
- **New showreel animation `Anim.cppBuild`** (Topic 01): animates Slides 6–7's build pipeline (`.cpp` → `.obj` → `.exe` → RAM/CPU).
- **Hands-on practical `PRACTICAL 1` (`Lab.sorter`)** (Topic 03): 2-preset sorter for Slide 30's Valid vs. Invalid Identifiers and Slide 22's Basic C++ Data Types.

**What to check:** https://fcis-ultimate.github.io/ics/lecture-06/ — watch `Anim.cppBuild`, sort identifiers & types in Practical 1, try `Your turn`, and check 375 px mobile layout.

**Checked against the slides (Claude):** added slides 35, 37–38 and 40, the quality standard for solutions (now rule 10 in `skills/fcis-lesson`), and one review note on `void main()` (slide 11). There is no sheet or answer key for this lecture. Lab 5 is not included.

## `main` · Intro to CS · Lecture 5 (Problem Solving · Part 2 · Loops) + Sheet 2 Part B (2026-12-12)
**Why:** Adds Lecture 5 of Intro to Computer Science covering repetition structures (counter vs. sentinel, `WHILE`, `DO–WHILE`, `FOR`, infinite-loop traps, loop selection) and Sheet 2 Part B (Q5–Q7).
- **New page `ics/lecture-05/index.html` + `tutorial-data.js`**: 5 topics, 2 `Solve it with me` cards, 3 `Your turn` generators (sentinel squares, minimum of $n$, odd product), and 8 Arabic glossary terms.
- **New showreel animation `Anim.loopTrace`** (Topic 02): animates Notes Slide 9's step-by-step `WHILE x <= 3` trace table (`Init` → `1st` → `2nd` → `3rd` → `Exit` → `PRINT 6`).
- **New hands-on practical `Lab.loopStepper`** (Topic 04 · `PRACTICAL 1`): interactive tracer switching between `Sum 1..N`, `Odd product 1..N` (Sheet 2 Q7), and `WHILE vs DO–WHILE` at `x = 0`.

**What to check:** https://fcis-ultimate.github.io/ics/lecture-05/ — watch `Anim.loopTrace`, test `Lab.loopStepper` at `x = 0`, try `Your turn`, and check 375 px mobile layout.

## `main` · Intro to CS · Lecture 4 (Problem Solving · Part 1) + Sheet 2 Part A (2026-12-12)
**Why:** Adds Lecture 4 of Intro to Computer Science covering problem-solving steps, flowcharts, pseudocode, Sequence, Selection (`IF–ELSE`, `IF–ELSE IF` ladder, Nested `IF`), and Sheet 2 Part A (Q1–Q4).
- **New page `ics/lecture-04/index.html` + `tutorial-data.js`**: 6 topics, 2 `Solve it with me` cards, 6 `Your turn` generators, 10 Arabic glossary terms, and 2 `.note.fix` notes (Slide 43 stray `WRITE Big`; Sheet 2 Q3 strict `<` tie edge case).
- **New showreel animation `Anim.flowchartTrace`** (Topic 04): traces Slide 35's temperature `IF – ELSE IF` ladder for `temp = 20`, highlighting the first true branch and showing the bypassed lower branches.
- **Hands-on practical `PRACTICAL 1` (`Lab.sorter`)** (Topic 02): interactive flowchart-shape sorter (Terminal, Input/Output, Process, Decision).

**What to check:** https://fcis-ultimate.github.io/ics/lecture-04/ — sort the flowchart shapes in Practical 1, watch `Anim.flowchartTrace`, try `Your turn`, and check 375 px mobile layout.

## `main` · Intro to CS · Lecture 3 (Data Representation · Part 2) + Sheet 1 (Q4–Q8) (2026-12-12)
**Why:** Adds Lecture 3 of Intro to Computer Science with full coverage of binary/hex addition, sign-magnitude, 2's complement, 2's complement subtraction, Sheet 1 Q4–Q8, live visuals, and 7 practice generators.
- **New page `ics/lecture-03/index.html` + `tutorial-data.js`**: 6 topics, 2 `Solve it with me` cards, 7 `Your turn` generators (binary/hex addition, sign-magnitude, 2's complement, subtraction), and 2 source-typo notes (`Notes Slide 5` `1/2 = 1 r 1` → `0 r 1`; `Sheet 1 answers p. 9` `(00101)₂` → `(00111)₂`).
- **New showreel animation `Anim.twosCompFlip`** (Topic 04): animates Slide 11's right-to-left 2's complement rule on $+6 = (0110)_2 \to -6 = (1010)_2$ with negative-weight verification.
- **New hands-on practical `Lab.twosCompSub`** (Topic 05 · `PRACTICAL 1`): interactive 5-bit $A - B$ calculator using $A + \text{2's comp}(B)$, showing extra-carry discard for positive results vs. no-carry negative results.
- **Updated `ics/glossary.js`, `ics/course.js`, `assets/catalog.js`**: added 8 Lecture 3 Arabic glossary terms and registered Lecture 3 in the course sidebar and catalog.

**What to check:** https://fcis-ultimate.github.io/ics/lecture-03/ — watch `Anim.twosCompFlip`, test `Lab.twosCompSub` presets (`5 − 9`, `11 − 5`), try `Your turn`, and check 375 px mobile layout.

## `main` · P&S Lecture 10 · Live animation & practical backfill (2026-12-12)
**Why:** Completes visual backfills across **all 10 P&S lectures (L1–L10)** — meaning Physics 1 (L1–L9), Calculus 1 (L1–L9), P&S (L1–L10), and Intro to CS (L1–L2) all meet the ≥1 animation + ≥1 practical requirement!
- **New showreel animation `Anim.marginalSum`** (Topic 02): sums Slide 8–18's ballpoint pens joint table across rows for $g(x)$, down columns for $h(y)$, and tests independence at cell $(2, 2)$.
- **New hands-on practical `Lab.jointTableLab`** (Topic 02 · `PRACTICAL 1`): toggle independent vs. dependent $2 \times 2$ tables and click any cell $(x, y)$ to inspect $f(y \mid x)$ and $g(x)h(y)$.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-10/ — watch `Anim.marginalSum`, open Practical 1, and check 375 px mobile layout.

## `main` · P&S Lecture 9 · Live animation & practical backfill (2026-12-12)
**Why:** Adds `Anim.memorylessExp` and `Lab.unifExpLab` to P&S Lecture 9 (Uniform & Exponential Distributions).
- **New showreel animation `Anim.memorylessExp`** (Topic 03): slices off $[0, 1]$ from $\text{Exp}(1)$ and rescales the remaining tail back onto the original $e^{-x}$ curve to show the memoryless property visually.
- **New hands-on practical `Lab.unifExpLab`** (Topic 03 · `PRACTICAL 1`): switch between Uniform $U(2, 8)$ rectangle areas and Exponential $\text{Exp}(\lambda)$ survival tails.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-09/ — watch `Anim.memorylessExp`, open Practical 1, and check 375 px mobile layout.

## `main` · P&S Lecture 8 · Live animation backfill (2026-12-12)
**Why:** Adds `Anim.zStandardize` to P&S Lecture 8 (Normal Distribution) alongside its existing `Lab.normalCurve` practical.
- **New showreel animation `Anim.zStandardize`** (Topic 02): shifts and rescales $X \sim N(50, 10^2)$ onto $Z \sim N(0, 1)$ while keeping the shaded area $P(X < 60) = P(Z < 1.00) = 0.8413$ invariant.
- Upgraded `Lab.normalCurve` with `PRACTICAL 1` numbering and a `Predict first` / `Reveal` prompt.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-08/ — watch `Anim.zStandardize` in Topic 2 and check 375 px mobile layout.

## `main` · P&S Lecture 7 · Live animation backfill (2026-12-12)
**Why:** Adds `Anim.binomialFormula` to P&S Lecture 7 alongside its existing `Lab.discreteDist` practical.
- **New showreel animation `Anim.binomialFormula`** (Topic 02): animates Slide 16's shock test ($n=4, p=3/4, x=2$) building all $\binom{4}{2} = 6$ patterns of weight $9/256$ to reach $27/128 \approx 0.2109$.
- Upgraded `Lab.discreteDist` with `PRACTICAL 1` numbering and a `Predict first` / `Reveal` prompt.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-07/ — watch `Anim.binomialFormula` in Topic 2 and check 375 px mobile layout.

## `main` · P&S Lecture 6 · Live animation & practical backfill (2026-12-12)
**Why:** Adds `Anim.balanceMean` and `Lab.linearShiftVar` to P&S Lecture 6 (Mathematical Expectation).
- **New showreel animation `Anim.balanceMean`** (Topic 01): animates Slides 5–7's 2-coin-toss balance beam ($p = 0.5 \to 0.25 \to 0.75$) showing $\mu = E(X)$ as the fulcrum.
- **New hands-on practical `Lab.linearShiftVar`** (Topic 02 · `PRACTICAL 1`): interactive $Y = aX + b$ explorer demonstrating $E(aX+b) = aE(X)+b$ and $\text{Var}(aX+b) = a^2\text{Var}(X)$.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-06/ — watch `Anim.balanceMean`, open Practical 1, and check 375 px mobile layout.

## `main` · P&S Lecture 5 · Live animation & practical backfill (2026-12-12)
**Why:** Adds `Anim.pmfToCdf` and `Lab.pdfArea` to P&S Lecture 5 (Random Variables & Probability Distributions).
- **New showreel animation `Anim.pmfToCdf`** (Topic 02): stacks Slide 18's PMF bars ($1/7, 4/7, 2/7$) into the cumulative staircase $F(x)$ climbing to $1$.
- **New hands-on practical `Lab.pdfArea`** (Topic 03 · `PRACTICAL 1`): interactive area explorer for $f(x) = x^2/3$ (Slide 26) and $f(x) = 3x^2$ (Slide 34).

**What to check:** https://fcis-ultimate.github.io/ps/lecture-05/ — watch `Anim.pmfToCdf`, open Practical 1, and check 375 px mobile layout.

## `main` · P&S Lecture 4 · Live animation backfill (2026-12-12)
**Why:** Adds `Anim.condShrink` to P&S Lecture 4 alongside its existing `Lab.bayesTree` practical.
- **New showreel animation `Anim.condShrink`** (Topic 01): animates Slide 9's employment table ($900 \to 600$ Employed, $460$ Male) to show why $P(M \mid E) = 460/600$.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-04/ — watch `Anim.condShrink` in Topic 1 and check 375 px mobile layout.

## `main` · P&S Lecture 3 · Live animation backfill (2026-12-12)
**Why:** Adds `Anim.additiveRule` to P&S Lecture 3 alongside its existing `Lab.vennDie` practical.
- **New showreel animation `Anim.additiveRule`** (Topic 02): animates Slide 31–32's job-offer Venn diagram ($P(A)=0.8, P(B)=0.6, P(A\cap B)=0.5$) showing why $0.8 + 0.6$ double-counts the overlap and must subtract $0.5$ once.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-03/ — watch `Anim.additiveRule` in Topic 2 and check 375 px mobile layout.

## `main` · P&S Lecture 2 · Live animation backfill (2026-12-12)
**Why:** Adds `Anim.permVsComb` to P&S Lecture 2 (Counting Sample Points) alongside its existing `Lab.countSlots` practical.
- **New showreel animation `Anim.permVsComb`** (Topic 04): fills 3 ordered slots ($5 \times 4 \times 3 = 60$) and collapses the $3! = 6$ orderings of $\{A, B, C\}$ into 1 unordered team ($60 / 3! = 10$).

**What to check:** https://fcis-ultimate.github.io/ps/lecture-02/ — watch `Anim.permVsComb` in Topic 4 and check 375 px mobile layout.

## `main` · Intro to CS Lecture 2 · Live animation backfill (2026-12-12)
**Why:** Adds `Anim.binaryDivision` to Intro to CS Lecture 2 alongside its existing `Lab.baseConverter` practical.
- **New showreel animation `Anim.binaryDivision`** (Topic 02): animates Slide 16's repeated division by 2 on $(13)_{10} \to (1101)_2$, showing remainders recorded top-down and read bottom-to-top.

**What to check:** https://fcis-ultimate.github.io/ics/lecture-02/ — watch `Anim.binaryDivision` in Topic 2 and check 375 px mobile layout.

## `main` · Physics 1 Lecture 9 · Live animation backfill (2026-12-12)
**Why:** Completes visual requirements across **all 9 Physics 1 lectures (L1–L9)**! Adds `Anim.frictionBars` to Lecture 9 alongside its existing `Lab.powerLift` practical.
- **New showreel animation `Anim.frictionBars`** (Topic 04): animates Example 5 (6.0 kg block pulled 3.0 m by 12 N against $f_k = 8.82\text{ N}$), showing live energy bars splitting $W_F = 36\text{ J}$ into $\Delta E_{\text{int}} = 26.5\text{ J}$ (warmth) + $K_f = 9.5\text{ J}$ ($v_f = 1.8\text{ m/s}$).

**What to check:** https://fcis-ultimate.github.io/physics/lecture-09/ — watch `Anim.frictionBars` in Topic 4, open Practical 1 (`Lab.powerLift`) in Topic 5, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 9 · Live animation & practical backfill (2026-12-12)
**Why:** Completes the visual backfill for **all 9 Calculus 1 lectures (L1–L9)**! Adds a L'Hôpital zoom animation and a slant-asymptote/symmetry practical to Lecture 9.
- **New showreel animation `Anim.lhopitalZoom`** (Topic 03): zooms 12× into $(0, 0)$ on $(3x - \sin x)/x$ to show why the $0/0$ ratio becomes the slope ratio $f'(0)/g'(0) = 2/1$.
- **New hands-on practical `Lab.slantAsymptote`** (Topic 02 · `PRACTICAL 1`): explores Section 9's rational curves ($x^2/(x+1)$, $2x^2/(x^2-1)$, $x^3/(x^2-1)$) and watches the vertical gap to the slant/horizontal asymptote shrink to 0.
- Fixed raw `a_m / b_n` in Topic 2 quick-check explanation into proper KaTeX subscripts.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-09/ — watch `Anim.lhopitalZoom`, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 8 · Live animations & practical backfill (2026-12-12)
**Why:** Adds MVT & concavity animations plus a First/Second Derivative sign explorer to Calculus 1 Lecture 8.
- **2 new showreel animations** in `assets/labs.js` + `calc1/lecture-08/index.html`:
  - **`Anim.mvtParallel`** (Topic 02): slides a line parallel to the secant of $y = x^2$ on $[1, 3]$ until it touches tangentially at $c = 2$.
  - **`Anim.concavityInflect`** (Topic 04): rides a red tangent along $f(x) = x^3/3 - x$ through local max ($x = -1$), inflection point ($x = 0$), and local min ($x = 1$).
- **1 new hands-on practical `Lab.curveSignTest`** (Topic 04 · `PRACTICAL 1`): drag $x$ on 3 Section 8 curves to read live $f'(x)$ (inc/dec) and $f''(x)$ (CU/CD).

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-08/ — watch both animations, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 7 · Live animation & practical backfill (2026-12-12)
**Why:** Adds a multi-layer Chain Rule animation and an interactive implicit-curve tangent practical to Calculus 1 Lecture 7.
- **New showreel animation `Anim.chainPeel`** (Topic 01): peels the 3 nested layers of $\tan^3(4x)$ outside-in (Slide 12), building $3\tan^2(4x)\cdot\sec^2(4x)\cdot 4 = 12\tan^2(4x)\sec^2(4x)$.
- **New hands-on practical `Lab.implicitCircle`** (Topic 02 · `PRACTICAL 1`): slide $\theta$ around $x^2 + y^2 = 1$ (Slide 16) and $x^4 + y^4 = 2$ (Section 7 p. 4) to watch $y'$ compute tangent slopes on closed implicit curves.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-07/ — watch `Anim.chainPeel`, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 6 · Live animation & practical backfill (2026-12-12)
**Why:** Adds a secant-to-tangent animation and an interactive tangent/differentiability practical to Calculus 1 Lecture 6 alongside its existing `Anim.powerRule`.
- **New showreel animation `Anim.secantToTangent`** (Topic 01): slides $Q(1+h, (1+h)^2)$ toward $P(1, 1)$ on $y = x^2$ as $h \to 0$, rotating the red secant line into the tangent line of slope $f'(1) = 2$.
- **New hands-on practical `Lab.derivativeExplorer`** (Topic 01 · `PRACTICAL 1`): slide $x$ across 4 presets (`3x² − 12x + 8`, `x² − 5`, `sin x`, and `|x|`) to see live tangent lines, horizontal tangents, and the sharp corner where $|x|$ fails to be differentiable.
- Cleaned two raw `lim_{x→0}` strings in quick-check explanations into proper KaTeX subscripts.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-06/ — watch `Anim.secantToTangent` and `Anim.powerRule`, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 5 · Live animations & practical backfill (2026-12-12)
**Why:** Adds live animations and a hands-on practical to Calculus 1 Lecture 5 (Limits at Infinity & Continuity).
- **2 new showreel animations** in `assets/labs.js` + `calc1/lecture-05/index.html`:
  - **`Anim.twoAsymptotes`** (Topic 01): shows how an even root flips sign between $x \to +\infty$ ($y = +2$) and $x \to -\infty$ ($y = -2$), producing two distinct horizontal asymptotes.
  - **`Anim.ivtCrossing`** (Topic 04): traces $f(x) = 2x^3 + x - 2$ from $f(-1) = -5$ to $f(1) = +1$, highlighting the guaranteed IVT root $c \approx 0.84 \in (-1, 1)$.
- **1 new hands-on practical** in `assets/labs.js` + `calc1/lecture-05/index.html`:
  - **`Lab.continuityCheck`** (Topic 02 · `PRACTICAL 1`): tests all 3 continuity conditions across 4 Section 5 presets (removable, continuous, jump, infinite) with `Predict first` / `Reveal`.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-05/ — watch both animations, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 3 · Live animations backfill (2026-12-12)
**Why:** Adds live animations to Calculus 1 Lecture 3 (Trigonometric & Inverse Trig Functions) alongside its existing `Lab.unitCircle` practical.
- **2 new showreel animations** in `assets/labs.js` + `calc1/lecture-03/index.html`:
  - **`Anim.inverseTrigSlice`** (Topic 03): Horizontal Line Test on $y = \sin x$, domain restriction to $[-\pi/2, \pi/2]$, and Slide 19's trap $\sin^{-1}(\sin(3\pi/4)) = \pi/4$.
  - **`Anim.rightTriangleTrig`** (Topic 04): step-by-step right-triangle method for $\sin(\tan^{-1} x) = x/\sqrt{1+x^2}$ (Slide 26).
- Upgraded `Lab.unitCircle` with `PRACTICAL 1` numbering and a `Predict first` / `Reveal` prompt.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-03/ — watch both animations reach their caption stops, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 2 · Live animations backfill (2026-12-12)
**Why:** Adds live animations to Calculus 1 Lecture 2 (Representing Functions) alongside its existing `Lab.transformGraph` practical.
- **2 new showreel animations** in `assets/labs.js` + `calc1/lecture-02/index.html`:
  - **`Anim.compositePipe`** (Topic 03): two-stage pipeline $x \to g(x) = \sqrt{x} \to f(u) = u^2 - 16$ illustrating the Slides 40–41 domain trap ($x = -4$ blocked at the inner gate, so $D_{f\circ g} = [0, \infty)$).
  - **`Anim.transformSteps`** (Topic 04): builds $y = -(x - 2)^2 + 3$ step by step from $y = x^2$ (shift right 2 → reflect across $x$-axis → shift up 3).
- Upgraded `Lab.transformGraph` on Lecture 2 with `PRACTICAL 1` numbering and a `Predict first` / `Reveal` prompt; fixed raw subscript in Topic 3 quick-check explanation.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-02/ — watch both animations reach their caption stops, open Practical 1, and check 375 px mobile layout.

## `main` · Calculus 1 Lecture 4 · Live animations & practicals backfill (2026-12-12)
**Why:** First single-lecture visual backfill for review (`build-lectures.md` · "Visuals are REQUIRED"). Gives every topic in Calculus 1 Lecture 4 (Limits: Definitions, Laws & Techniques) its own focused visual in the Soft Slate white/grey/coral-red palette (no amber).
- **2 new showreel animations** in `assets/labs.js` + `calc1/lecture-04/index.html`:
  - **`Anim.limitApproach`** (Topic 01 · Limits & one-sided limits): one walker at a time approaches $x = 1$ from left and right to an open hole at $y = 2$ (ignoring the moved dot $f(1) = 3$), then approaches $x = 3$ where left $\to 4$ and right $\to 1$ (jump $\implies$ DNE). 5 caption stops (`01 / 05` … `05 / 05`).
  - **`Anim.squeeze`** (Topic 03 · Squeeze Theorem): builds the outer parabola funnel $-x^2 \le g(x) \le +x^2$, draws the rapid oscillation $g(x) = x^2\sin(1/x)$ inside it, and pinches the vertical gap shut to $L = 0$ as $x \to 0$. 4 caption stops (`01 / 04` … `04 / 04`).
- **2 new hands-on practicals** in `assets/labs.js` + `calc1/lecture-04/index.html`:
  - **`Lab.limitExplorer`** (Topic 02 · `PRACTICAL 1`): slide $\Delta x = x - a$ across $0$ on three $0/0$ rational/conjugate limits from the slides/Section 4 plus the Slide 24–25 piecewise jump, with `Predict first` / `Reveal`, live left/right numeric approach readout, and open-hole highlight at $x = a$.
  - **`Lab.asymptoteCheck`** (Topic 04 · `PRACTICAL 2`): test denominator zeros across 4 rational presets from Slides 39–43 & Section 4 (`(2−5x)/(x−3)`, `(x²−4x+3)/(x²−1)`, `(x−5)/(x²−25)`, `(x−2)/(x−1)³`) to compare $\text{nonzero}/0^\pm = \pm\infty$ vertical asymptotes against $0/0$ cancelled holes.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-04/ — watch `Anim.limitApproach` (Topic 1) and `Anim.squeeze` (Topic 3), open Practical 1 (Topic 2) and Practical 2 (Topic 4), and check mobile width (375 px).

## `main` · Intro to CS Lecture 2 (Data Representation · Part 1) + Sheet 1 (Q1–Q3) (2026-12-12)
**Why:** First numbering-systems lecture in Intro to Computer Science. Covers bits/bytes & storage units (KB–TB), Decimal/Binary/Hexadecimal conversions, 4-bit grouping (Hex ↔ Binary), ASCII text encoding, 24-bit RGB pixels, and solves Sheet 1 Q1–Q3.
- **New page `ics/lecture-02/`**, course layout: 5 lecture topics + **Sheet 1 (Q1–Q3, all 14 conversions)** solved step by step.
- **New interactive lab `Lab.baseConverter`** in `assets/labs.js`: drag the decimal slider or click any bit box to flip bits and see live 4-bit nibbles, hex digits, weights, and repeated-division steps.
- **New course glossary `ics/glossary.js`** (18 terms) and **exact string-checker support (`p.check`)** in `assets/practice.js` for binary/hex inputs.
- **Sheet 1 learning support** (`ics/lecture-02/tutorial-data.js`): difficulty badges, Arabic summaries, 6 "Solve it with me" cards, and 6 "Your turn" generators (each tested 2000× in Node, 0 errors).
- `ics/course.js` and `assets/catalog.js` updated.

**What to check:** https://fcis-ultimate.github.io/ics/lecture-02/?review=1 — click bits in the Base Converter lab, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 9 (Symmetry, Graphing & L'Hôpital's Rule) + Section 9 (2026-12-12)
**Why:** Final Calculus 1 lecture in sequence! Completes all 9 Calculus 1 lectures &amp; Sections 1–9 for Year 1 · Term 1. Covers Ch. 4.4 &amp; 4.7 (even/odd symmetry, 9-step curve sketching, slant asymptotes, L'Hôpital's Rule for $0/0, \infty/\infty, 0\cdot\infty, \infty-\infty$) and solves Section 9.
- **New page `calc1/lecture-09/`**, course layout: 4 lecture topics + **Section 9 (all 5 problem sets)** solved step by step. 4 quick checks.
- **Section 9 learning support** (`calc1/lecture-09/tutorial-data.js` + `calc1/glossary.js` +5 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S9.3, S9.5), and 5 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js`, `assets/catalog.js`, and `skills/fcis-calc1/SKILL.md` updated.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-09/?review=1 — answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 8 (Maxima, Minima & What Derivatives Tell Us) + Section 8 (2026-12-12)
**Why:** Next Calculus 1 lecture in sequence. Covers Ch. 4.1–4.3 (absolute/local extrema, critical points, Mean Value Theorem, First &amp; Second Derivative Tests, concavity &amp; inflection points) and solves Section 8.
- **New page `calc1/lecture-08/`**, course layout: 4 lecture topics + **Section 8 (all 4 problem sets)** solved step by step. 4 quick checks.
- **Section 8 learning support** (`calc1/lecture-08/tutorial-data.js` + `calc1/glossary.js` +9 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S8.1, S8.4), and 4 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js` and `assets/catalog.js` updated.
- Notes: **correction note** (1) — Section 8 p. 8 item (1) ($x^2 + 3$ on $[-3, 2]$) swaps the increasing and decreasing intervals in the summary lines below its sign chart.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-08/?review=1 — answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 7 (Chain Rule, Implicit & Logarithmic Derivatives) + Section 7 (2026-12-12)
**Why:** Next Calculus 1 lecture in sequence. Covers Ch. 3.7–3.9 (Chain Rule, implicit differentiation, exponential &amp; log derivatives, tower functions &amp; logarithmic differentiation) and solves Section 7.
- **New page `calc1/lecture-07/`**, course layout: 4 lecture topics + **Section 7 (all 5 problem sets)** solved step by step. 4 quick checks.
- **Section 7 learning support** (`calc1/lecture-07/tutorial-data.js` + `calc1/glossary.js` +3 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S7.2, S7.5), and 5 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js` and `assets/catalog.js` updated.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-07/?review=1 — answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 6 (The Derivative & Rules of Differentiation) + Section 6 (2026-12-12)
**Why:** Next Calculus 1 lecture in sequence. Covers Ch. 3.1–3.5 (limit definition, tangent lines, differentiability, power/product/quotient rules, trig limits &amp; trig derivatives) and solves Section 6.
- **New page `calc1/lecture-06/`**, course layout: 4 lecture topics (with `powerRule` animation) + **Section 6 (all 5 problem sets)** solved step by step. 4 quick checks.
- **Section 6 learning support** (`calc1/lecture-06/tutorial-data.js` + `calc1/glossary.js` +5 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S6.1, S6.3), and 5 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js` and `assets/catalog.js` updated.
- Notes: **correction note** (1) — Section 6 p. 1 writes `Continuity ⇒ Differentiability` instead of the true direction `Differentiability ⇒ Continuity` (Theorem 3.1, Slide 13).

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-06/?review=1 — watch the power rule animation, answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 5 (Limits at Infinity & Continuity) + Section 5 (2026-12-12)
**Why:** Next Calculus 1 lecture in sequence. Covers Ch. 2.5–2.6 (limits at ±∞, horizontal asymptotes, continuity checklist, discontinuities, root intervals, IVT) and solves Section 5.
- **New page `calc1/lecture-05/`**, course layout: 4 lecture topics + **Section 5 (all 5 problem sets)** solved step by step. 4 quick checks.
- **Section 5 learning support** (`calc1/lecture-05/tutorial-data.js` + `calc1/glossary.js` +5 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S5.2, S5.3), and 5 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js` and `assets/catalog.js` updated.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-05/?review=1 — answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 4 (Limits: Definitions, Laws & Techniques) + Section 4 (2026-12-12)
**Why:** Next Calculus 1 lecture in sequence. Covers Ch. 2.2–2.4 (one-sided &amp; two-sided limits, limit laws, 0/0 factoring &amp; conjugates, Squeeze Theorem, infinite limits &amp; vertical asymptotes) and solves Section 4.
- **New page `calc1/lecture-04/`**, course layout: 4 lecture topics + **Section 4 (all 6 problem sets)** solved step by step. 4 quick checks.
- **Section 4 learning support** (`calc1/lecture-04/tutorial-data.js` + `calc1/glossary.js` +6 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S4.4, S4.6), and 6 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js` and `assets/catalog.js` updated.
- Notes: **correction note** (1) — Section 4 p. 7 item (2) swaps $+\infty$ and $-\infty$ for $\frac{\cos x}{x(x+2)}$ as $x \to -2^\pm$ (since $\cos(-2) < 0$, $\lim_{-2^-} = -\infty$ and $\lim_{-2^+} = +\infty$).

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-04/?review=1 — answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 3 (Trigonometric & Inverse Trig Functions) + Section 3 (2026-12-12)
**Why:** Next Calculus 1 lecture in sequence. Covers Ch. 1.4 (radian measure, unit circle, trig identities, domains/ranges/periods, inverse trig, right-triangle simplifications) and solves Section 3.
- **New page `calc1/lecture-03/`**, course layout: 4 lecture topics + **Section 3 (all 6 problem sets)** solved step by step. 4 quick checks.
- **New interactive practical `unitCircle`** in `assets/labs.js`: drag $\theta$ on the unit circle to see $(\cos\theta, \sin\theta)$ and the sine wave update live (white/red/grey palette, no amber).
- **Section 3 learning support** (`calc1/lecture-03/tutorial-data.js` + `calc1/glossary.js` +7 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (S3.3, S3.6), and 6 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `calc1/course.js` and `assets/catalog.js` updated.
- Notes: 1 **review note** on Section 3 p. 11 item (2) writing $\pi/2$ instead of $x/2$ on the final line while giving the right answer $\sqrt{4-x^2}/2$.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-03/?review=1 — drag $\theta$ in the Unit Circle Explorer, answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · Calculus 1 Lecture 2 (Representing Functions) + Section 2 (2026-12-12)
**Why:** First new Calculus 1 lecture in sequence. Covers Ch. 1.2 (function families, exponentials &amp; logarithms, composite functions &amp; domains, graph transformations) and solves Section 2.
- **New page `calc1/lecture-02/`**, course layout: 4 lecture topics + **Section 2 (all 6 problem sets)** solved step by step. 4 quick checks.
- **New interactive practical `transformGraph`** in `assets/labs.js`: pick a base curve ($x^2, |x|, \sqrt{x}, x^3$) and drag $a, b, c, d$ to see $y = c\,f(a(x-b)) + d$ transform live (white/red/grey palette, no amber).
- **New course-wide Arabic glossary `calc1/glossary.js`** (21 terms) + **Section 2 learning support** (`calc1/lecture-02/tutorial-data.js`: 6 generators tested 2000× in Node, 1 "Solve it with me" card on composite domains).
- `calc1/course.js` and `assets/catalog.js` updated.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-02/?review=1 — test the Graph Transformations Explorer, answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · P&S Lecture 10 (Joint Probability Distributions) (2026-12-12)
**Why:** Final P&S lecture in sequence! Completes all 10 Probability &amp; Statistics lectures for Year 1 · Term 1. Covers Ch. 3.4 (joint PMF &amp; PDF, marginal distributions $g(x)$ &amp; $h(y)$, conditional distributions, statistical independence; no tutorial sheet in Drive).
- **New page `ps/lecture-10/`**, course layout: 4 topics (joint PMF &amp; PDF · marginal distributions · conditional distributions · statistical independence). 4 quick checks, 7 worked slide examples.
- `ps/course.js`, `ps/glossary.js` (+4 terms), `assets/catalog.js`, and `skills/fcis-ps/SKILL.md` updated.
- Notes: **correction note** (1) — Slides 34–35 print $X_3 > 3$ and $\int_3^\infty e^{-x}\,dx$ (which gives $0.0137$) while printing the textbook answer $0.0372$ (which corresponds to $X_3 > 2$, Walpole Ex 3.21).

**What to check:** https://fcis-ultimate.github.io/ps/lecture-10/?review=1 — answer a quick check, try `عربي`, and check the mobile layout.

## `main` · P&S Lecture 9 (Uniform & Exponential Distributions) (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 6 continuous Uniform $U(a, b)$ and Exponential $\text{Exp}(\lambda)$ distributions plus the memoryless property (no tutorial sheet in Drive).
- **New page `ps/lecture-09/`**, course layout: 4 topics (continuous uniform · worked uniform examples incl. bus arrival · exponential distribution · memoryless property &amp; lamp examples). 4 quick checks, 5 worked slide examples.
- `ps/course.js`, `ps/glossary.js` (+3 terms), and `assets/catalog.js` updated.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-09/?review=1 — answer a quick check, try `عربي`, and check the mobile layout.

## `main` · P&S Lecture 8 (Normal Distribution) (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 6 (normal curve $N(x; \mu, \sigma)$, $Z$-score standardisation, $Z$-table rules, reverse lookup, and all 7 worked slide questions).
- **New page `ps/lecture-08/`**, course layout: 4 topics (normal curve · standardising to $Z$ · reverse lookup · worked applications). 3 quick checks, 7 worked slide questions (no tutorial sheet in Drive).
- **New interactive practical `normalCurve`** in `assets/labs.js`: sliders for $\mu, \sigma, a, b$ draw the bell curve, shade $P(a < X < b)$ in red, and compute $z_1, z_2$, left/right tails, and interval probability live (white/red/grey palette, no amber).
- `ps/course.js`, `ps/glossary.js` (+3 terms), and `assets/catalog.js` updated.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-08/?review=1 — drag the $\mu, \sigma, a, b$ sliders in the Normal Curve Explorer, answer a quick check, and check the mobile layout.

## `main` · P&S Lecture 7 (Some Discrete Probability Distributions) + Section 8 (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 5 (Bernoulli process &amp; distribution, Binomial distribution, Poisson distribution &amp; process) and solves Section 8.
- **New page `ps/lecture-07/`**, course layout: 3 lecture topics (Bernoulli · Binomial · Poisson &amp; Poisson process) + **Section 8 (12 exercises)** solved step by step. 3 quick checks.
- **New interactive practical `discreteDist`** in `assets/labs.js`: switches between Binomial $B(n, p)$ and Poisson $(\lambda)$ PMF bar charts with live mean line $\mu$, highlighted bar $P(X = k)$, and tail probabilities (white/red/grey palette, no amber).
- **Tutorial learning support** (`ps/lecture-07/tutorial-data.js` + `ps/glossary.js` +7 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (5.15, 5.60), and 12 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `ps/course.js` (with real Slides + Section 8 links) and `assets/catalog.js` updated.
- Notes: **correction note** (1) — Section 8 Ex 5.7(b) writes `0.071` instead of `0.0171` for $P(X < 10)$ with $n=20, p=0.7$. Also 2 **review notes** — Ex 5.15 swaps $0.6$ and $0.4$ in formula lines while final numbers match $p = 0.4$; Ex 5.60(a) writes `1 − P(X ≤ 6)` on an intermediate line while evaluating $P(X \le 6) = 0.0458$.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-07/?review=1 — switch between Binomial and Poisson in the explorer, answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · P&S Lecture 6 (Mathematical Expectation) + Section 7 (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 4.1–4.3 (mean $E(X)$ &amp; $E(g(X))$, variance &amp; standard deviation, linear combinations) and solves Section 7.
- **New page `ps/lecture-06/`**, course layout: 3 lecture topics (mean of a random variable · variance &amp; standard deviation · linear combinations) + **Section 7 (9 exercises)** solved step by step. 3 quick checks.
- **Tutorial learning support** (`ps/lecture-06/tutorial-data.js` + `ps/glossary.js` +6 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards, and 9 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `ps/course.js` (with real Slides + Section 7 links) and `assets/catalog.js` updated.
- Notes: **correction notes** (2) — Section 7 Ex 4.17 writes $f(-3) = 1/16$ (typo for $1/6$, making $\sum f(x) = 43/48 \neq 1$; with $1/6$, $E[(2X+1)^2] = 209$); Section 7 Ex 4.46 computes $\text{Var}(X^2) = 0.0922$ and stops before multiplying by $9$ for $\sigma_{g(X)}^2 = 9\text{Var}(X^2) = 0.83$. Also 1 **review note** on Slide 52 swapping $E(X^2)$ and $E(X)$ in the displayed subtraction while still writing the right result $0.6375$.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-06/?review=1 — answer a quick check, try `عربي` and `Your turn`, and check the mobile layout.

## `main` · P&S Lecture 5 (Random Variables & Probability Distributions) + Section 6 (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 3.1–3.3 (discrete/continuous random variables, PMF, PDF, CDF) and solves Section 6.
- **New page `ps/lecture-05/`**, course layout: 4 lecture topics (discrete vs. continuous random variables · discrete PMF · continuous PDF · cumulative distribution function CDF) + **Section 6 (11 exercises)** solved step by step. 4 quick checks, 1 tip.
- **Tutorial learning support** (`ps/lecture-05/tutorial-data.js` + `ps/glossary.js` +8 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (3.30, 3.12), and 11 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `ps/course.js` (with real Recording + Slides + Section 6 links) and `assets/catalog.js` updated.
- Notes: **review notes** (3) — Slide 17 &amp; Section 6 p.1 write $0 \le f(x) \le 1$ for a continuous PDF (true condition is $f(x) \ge 0$); Section 6 Ex 3.5(a) writes $16$ instead of $13$ on one line while still summing to $30 \Rightarrow c = 1/30$; Ex 3.25 swaps numerators of $f(20)$ and $f(30)$ (both $= 1/5$).

**What to check:** https://fcis-ultimate.github.io/ps/lecture-05/?review=1 — answer a quick check, try `عربي` and `Your turn` on 3.30, and check the mobile layout.

## `main` · P&S Lecture 4 (Conditional Probability & Bayes' Rule) + Section 5 (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 2.6–2.7 (conditional probability, independence, product rule, total probability &amp; Bayes' rule) and solves Section 5.
- **New page `ps/lecture-04/`**, course layout: 3 lecture topics (conditional probability &amp; independence · product rule &amp; two-stage trees · total probability &amp; Bayes' rule with `bayesTree` practical) + **Section 5 (9 exercises)** solved step by step. 4 quick-check questions in 3 quick checks, 1 tip.
- **Tutorial learning support** (`ps/lecture-04/tutorial-data.js` + `ps/glossary.js` +10 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (2.103, 2.86), and 9 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- **New in `assets/labs.js`:** practical `bayesTree` (2-branch probability tree showing $P(C \cap D)$, $P(C' \cap D)$, total $P(D)$, and Bayes reversal $P(C \mid D)$; defaults match Section 5 Ex 2.101/2.103).
- `ps/course.js`, `assets/catalog.js`, and `AGENTS.md` updated.
- Notes: **review note** (1) — Section 5 Ex 2.102 swaps the labels of $P(L_i)$ and $P(R \mid L_i)$ in the handwritten notes (products and final answers $0.27$ and $0.111$ are unchanged).

**What to check:** https://fcis-ultimate.github.io/ps/lecture-04/?review=1 — open Practical 1 (`bayesTree`), answer a quick check, try `عربي` and `Your turn` on 2.103.

## `main` · P&S Lecture 3 (Probability of an Event & Additive Rules) + Section 4 (2026-12-12)
**Why:** Next P&S lecture in sequence. Covers Ch. 2.4–2.5 (probability rules, Venn identities, sampling with &amp; without replacement) and solves Section 4.
- **New page `ps/lecture-03/`**, course layout: 3 lecture topics (probability $P(A) = n/N$ &amp; loaded die · additive rules &amp; Venn identities with `vennDie` practical · sampling with &amp; without replacement) + **Section 4 (6 exercises)** solved step by step. 5 quick-check questions in 3 quick checks, 1 tip.
- **Tutorial learning support** (`ps/lecture-03/tutorial-data.js` + `ps/glossary.js` +11 terms): difficulty badges, Arabic translations, 2 "Solve it with me" cards (2.65, 2.62), and 6 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- `ps/course.js` and `assets/catalog.js` updated.
- Notes: **correction** (1) — Section 4 Ex 2.63(a) writes the right formula $\frac{\binom{4}{3}\binom{48}{2}}{\binom{52}{5}}$ but evaluates it as $0.000905$ (true value $0.001736$).

**What to check:** https://fcis-ultimate.github.io/ps/lecture-03/?review=1 — open Practical 1 (`vennDie`), try `عربي` and `Your turn` on 2.65, and check the Ex 2.63(a) correction note.

## `main` · P&S Lecture 2 (Counting Sample Points) + Sections 2 & 3 (2026-12-12)
**Why:** First remaining P&S lecture after completing all 9 Physics 1 lectures. Covers Counting Sample Points (Ch. 2.3) and solves both Section 2 (Counting I) and Section 3 (Counting II).
- **New page `ps/lecture-02/`**, course layout: 4 topics (multiplication rule · permutations without &amp; with repetition · circular permutations · combinations &amp; multinomial coefficients) + **Section 2 (5 exercises)** and **Section 3 (13 exercises)** solved step by step. 7 quick-check questions in 4 quick checks, 2 tips.
- **Tutorial learning support** (`ps/lecture-02/tutorial-data.js` + new course-wide `ps/glossary.js`): difficulty badges, Arabic translations, 3 "Solve it with me" cards (2.32, 2.45, 2.26), and 18 "Your turn" generators (each tested 2000× in Node, 0 NaNs).
- **New in `assets/labs.js`:** practical `countSlots` (visual slots for $nPr$, $n^r$, $nCr$, and circular $(n-1)!$, using P&S white/red/grey palette with no amber).
- `ps/course.js`, `assets/catalog.js`, and `AGENTS.md` updated.
- Notes: **corrections** (2) — Section 2 Ex 2.30 multiplies $9 \times 2 = 18$ (should be $2^9 = 512$); Section 3 Ex 2.34(b) writes $6! = 5040$ (should be $720$). **Review notes** (2) — Slide 39 typo "selecting 5 from 2"; Section 3 Ex 2.40 treats 5 starting basketball positions as unordered $\binom{8}{5} = 56$ vs ordered ${}_8P_5 = 6720$.

**What to check:** https://fcis-ultimate.github.io/ps/lecture-02/?review=1 — open Practical 1 (`countSlots`) in topic 4, try `عربي` and `Your turn` on 2.32, and check the two correction notes.

## `main` · Physics 1 Lecture 9 (Conservation of Energy (2) & Power, Ch. 8) (2026-12-12)
**Why:** Completes all 9 Physics 1 lectures. Covers Dr. Amr Mahmoud's 68-slide Conservation of Energy (Part 2) &amp; Power deck (no Tutorial 10 in Drive yet; links to Tutorial 9 on Lecture 8).
- **New page `physics/lecture-09/`**, course layout: 5 topics (energy transfers &amp; full system equation · isolated vs. nonisolated &amp; the 8 problem-solving hints · isolated system examples · kinetic friction &amp; internal energy $\Delta E_{\text{int}} = f_k d$ · Power: $P = dE/dt = \vec F \cdot \vec v$, Watts, hp, kWh) with all 10 worked examples in folded boxes, 10 quick-check questions across 5 quick checks, and 3 tips.
- **New in `assets/labs.js`:** practical `powerLift` (elevator lifted at constant speed $v$ against $Mg$ and friction $f \to T = Mg + f$ and $P = Tv$ in W, kW and hp; defaults match Example 10: $1800$ kg, $4000$ N, $3.0$ m/s $\to 21\,640$ N, $64.92$ kW = $87.0$ hp).
- `physics/course.js` (Lecture 9 page, topics, 68-slide deck, Ch. 8 test bank + answers), `assets/catalog.js`, `physics/glossary.js` (+6 terms: الطاقة الداخلية, القدرة, وات, حصان ميكانيكي, كيلووات·ساعة), `AGENTS.md`, and `skills/fcis-physics1/SKILL.md` updated.
- Notes: **review notes** (3) — Slides 11/16/18 minor handwriting slips; Slide 38 $(0 - 0.1)^2$ slip (fixed on slide 39); Slide 64 handwritten $4509$ N vs $4502$ N ($175 \times 746 / 29$).

**What to check:** https://fcis-ultimate.github.io/physics/lecture-09/?review=1 — open Practical 1 (`powerLift`) in topic 5, answer a quick check, turn on عربي, and check mobile layout at 375 px.

## `main` · Physics 1 Lecture 8 (Conservation of Energy, Ch. 8) + Tutorial 9 (2026-12-12)
**Why:** Lecture 8 (Conservation of Energy) was the next Physics lecture, paired with Tutorial 9 (Ch. 8).
- **New page `physics/lecture-08/`**, course layout: 4 lecture topics (energy &amp; potential energy $U_g, U_s$ · systems &amp; conservative vs. non-conservative forces · isolated systems $E_i = E_f$ · non-isolated systems $E_f - E_i = (F - f)s$) with all 9 lecture problems in folded boxes, 8 quick-check questions in 4 quick checks, and 5 tips.
- **Tutorial 9 solved step by step** (10 problems, Q10 = Lecture 8 Problem 7) matching the official handwritten answer sheet, with direct Drive links to both sheets.
- **Tutorial learning support** (`physics/lecture-08/tutorial-data.js`): difficulty badges, Arabic translations, 6 "Solve it with me" cards (Q2, Q4, Q5, Q6, Q7, Q9) and 10 "Your turn" generators (each run 2000 times, no NaN). 20 new words/phrases in `physics/glossary.js` (طاقة الوضع, الطاقة الميكانيكية, حفظ الطاقة, نظام معزول, قوة محافظة/غير محافظة; التسارع rule kept).
- **New in `assets/labs.js`:** animation `energySwap` (2 kg ball on a smooth U-track from $h = 5$ m with live $K, U_g, E$ bars); practicals `pendulumEnergy` ($L, \theta, m \to h, U_g, v_B$, defaulting to Problem 3) and `rampFriction` ($f, h, m$ on a 30° ramp + floor, defaulting to Problem 2).
- `physics/course.js` (Lecture 8 page, topics, 2025 recording, slides with notes, Tutorial 9 + answers, Ch. 8 test bank + answers), `assets/catalog.js`, `AGENTS.md`, and `skills/fcis-physics1/SKILL.md` updated.
- Notes: **review notes** (5) — Slide 27 Problem 6 $V_B^2 = (\dots)^{1/2}$ slip; Tutorial 9 Q2(a) $V^2$ typo &amp; Q2(b) omitted on official sheet (worked out here: $5.00$ m); Q7(a) missing square visually; redrawn figures (Q2, Q4, Q6, Q7, Q9); Arabic terms.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-08/?review=1 — watch `energySwap` in topic 3, open Practicals 1 and 2, answer a quick check, turn on عربي, and try "Your turn" on Q2.

## `main` · Physics 1 Lecture 7 (Work and Energy, Ch. 7) + L5 sheet link fix (2026-12-11)
**Why:** Lecture 7 (Work and Energy) was the next Physics lecture, paired with Tutorial 8 (since Tutorial 7 is the Ch. 6 sheet on Lecture 6). Also finishes the Lecture 5 broken "Tutorial 5 answers" link fix.
- **New page `physics/lecture-07/`**, course layout: 5 topics (work by a constant force $W = F\Delta r\cos\theta$ · work done by gravity: horizontal, vertical &amp; incline · work by a varying force: area &amp; integration · Hooke's law &amp; work done by a spring · kinetic energy &amp; the Work–Kinetic Energy Theorem, with the slide-25 "read only" proof folded) and all 9 lecture examples in folded boxes. 10 quick-check questions in 5 quick checks, 5 tips.
- **Tutorial 8 solved step by step** (9 problems) matching the official handwritten answer sheet, with direct Drive links to both sheets.
- **Tutorial learning support** (`physics/lecture-07/tutorial-data.js`): difficulty badges, Arabic translations, 5 "Solve it with me" cards (Q2, Q3, Q4, Q7, Q8) and 9 "Your turn" generators (each run 2000 times, no NaN; official numbers reproduce the official answers). 25 new words/phrases in `physics/glossary.js` (الشغل, الطاقة الحركية, قانون هوك, ثابت الزنبرك, قوة الإرجاع; التسارع rule kept).
- **New in `assets/labs.js`:** animations `workAngle` (10 N over 4 m at 0°, 60°, 90°, 180° showing $F\cos\theta$ and live Work bar) and `workKE` (2 kg block: +6 N pull raises $K$ from 4 to 16 J; −6 N friction lowers it back to 4 J); practicals `workArea` (Example 3 signed areas and Example 4 trapezoid, drag $x_i$ and $x_f$) and `springWork` ($k$, $x_i$, $x_f$ → $F_s = -kx$, $W_s = \tfrac12 k(x_i^2 - x_f^2)$, defaulting to Example 5).
- **Fix in `physics/lecture-05/index.html`:** replaced the broken `data-drive="answers"` `href="#"` link with the direct Drive link to Tutorial 5 answers (2025).
- `physics/course.js` (Lecture 7 page, topics, 2025 recording, slides with notes, Tutorial 8 + answers, Ch. 7 test bank + answers), `assets/catalog.js`, `AGENTS.md`, and `skills/fcis-physics1/SKILL.md` updated.
- Notes: **correction** (1) — Tutorial 8 Q7(e) official answer stops at $K_f = 159.5$ J without solving for the speed $v_f = 5.65$ m/s. **Review notes** (6) — slide 26 Example 6 blank solution worked out here (1.20 J, 5.00 m/s, 6.30 J); Q2(b) 36.86° vs 36.87°; Q5 official flips both sides' signs (same 23.6 J); Q8 sketch writes 20° and $x_f^2 - x_i^2$ (final answers use 60° and match); Q9(c) rounded $\mu = 0.15 \to 2.3$ vs 2.29 rev; redrawn figures (Q5, Q6); Arabic terms.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-07/?review=1 — watch the two animations (topics 1 and 5), open Practicals 1 and 2, answer a quick check, turn on عربي, try "Your turn" on Q7, and check the L5 Tutorial 5 answers link.

## `main` · Physics 1 Lecture 6 (Newton's Laws in Circular Motion, Ch. 6) (2026-12-11)
**Why:** Lecture 6 was the next Physics lecture. Its one big idea is "which real force points to the centre?", so the visuals always draw the free-body diagram first and then ΣF = mv²/r toward the centre.
- **New page `physics/lecture-06/`**, course layout: 5 topics (ΣF = mv²/r and "F<sub>c</sub> is not a new force" · horizontal circles and the conical pendulum · vertical circles: loop, roller coaster, Ferris wheel, minimum speed √(gr) · a ball on a rope at any angle · cars on flat and banked curves) with all 9 lecture problems in folded boxes. 10 quick-check questions in 5 quick checks, 6 tips.
- **Two tutorials solved step by step:** Tutorial 6 is a revision sheet (Lectures 1, 3, 4), Tutorial 7 is the Ch. 6 sheet. Tutorial 7 moved from Lecture 7 to Lecture 6 in `physics/course.js`. Neither has an answer sheet in the Drive yet, so every answer was worked out here (review notes say so).
- **Tutorial learning support** (`physics/lecture-06/tutorial-data.js`): difficulty badges, Arabic translations, 7 "Solve it with me" cards and 10 "Your turn" generators (each run 2000 times, no NaN; the sheet's numbers reproduce the page's answers; every hint/card line renders in KaTeX). 30 new words in `physics/glossary.js` (القوة المركزية, البندول المخروطي, منحنى مائل; التسارع rule kept).
- **New in `assets/labs.js`:** animations `whoPulls` (string → tension, flat curve → friction, banked curve → n sin θ; one scene at a time) and `verticalCircle` (bottom n = 294 N, top n = 98 N, v<sub>min</sub> = √(gr) with n = 0, then too slow → falls); practicals `conical`, `vcircle` (bottom / top sitting on it / top upside down → n, and when the rider leaves the seat) and `flatCurve` (needed vs available friction; too fast → slides off along the tangent).
- **Shared fixes:** `assets/difficulty.js` now puts badges on every tutorial section whose id starts with `t-tutorial` (a page can hold two sheets). `physics/glossary.js`: the "newton" symbol (kg·m/s²) threw a KaTeX error; fixed.
- `physics/course.js` (page, topics, slides with notes, Tutorial 7 as `tutorial2`), `assets/catalog.js`, `AGENTS.md` status, skills updated (L6 decisions and question types, two sheets on one page, direct sheet links, no answer sheet).
- Notes: **review notes** (10) — slide 22 solution box empty; slide 27 wording; slide 32 angle reference; slide 34 "v = 8 m/s" in the givens (it is T = 8 N); page 42 handwriting F<sub>t</sub> for the total; problem numbering (no Problem 8); Tutorials 6 and 7 have no answer sheets; redrawn figures; Arabic terms. No correction notes.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-06/?review=1 — watch the two animations (topics 1 and 3), open Practicals 1–3 (try "top, sitting on it" at r = 15 m above 12 m/s), answer a quick check, turn on عربي, try "Your turn" on 7.4, and look at it on a phone. Please check the worked answers of Tutorials 6 and 7.

## `main` · Physics 1 Lecture 5 (Circular Motion, Ch. 4 + Revision) (2026-12-11)
**Why:** Lecture 5 was the next Physics lecture. Uniform circular motion is its heart (same speed, turning velocity, a<sub>c</sub> to the centre), so it got two animations and two practicals. Its second deck (a revision before the midterm) became the last topic.
- **New page `physics/lecture-05/`**, course layout: 6 topics (uniform circular motion · centripetal acceleration a<sub>c</sub> = v²/r · period, frequency &amp; angular velocity · non-uniform motion: a<sub>t</sub> and a<sub>c</sub> · worked examples (train, a at an angle, A–D table, "which point?", find the radius) · Revision (Part 2): 7 worked problems from Lectures 1–4) + **"Tutorial 5 · step by step"** with all 5 problems solved. 12 quick-check questions in 6 quick checks, 7 tips.
- **Tutorial 5** is not in this year's Tutorials folder yet; the 2025 answer sheet (questions printed on it) is used, labelled "(2025)", with a review note. Final answers match it (one correction note).
- **Tutorial learning support** (`physics/lecture-05/tutorial-data.js`): difficulty badges, Arabic translations, 5 "Solve it with me" cards and 5 "Your turn" generators (each run 2000 times, no NaN; the official numbers reproduce the official answers; every hint/card line renders in KaTeX). 24 new words in `physics/glossary.js` (التسارع المركزي, التسارع المماسي; التسارع rule kept).
- **New in `assets/labs.js`:** animations `circular` (v tangent, same speed but a new direction after a quarter turn → a<sub>c</sub> = 20 m/s² to the centre; cut the string → it leaves along the tangent) and `tangentRadial` (speeding up: a<sub>t</sub>; then a<sub>c</sub>; then their sum; constant speed: a = a<sub>c</sub>; slowing down: a<sub>t</sub> opposite v); practicals `circular` (v and r → a<sub>c</sub>, T, f, ω, compared with the last setting) and `accelPoint` (CW/CCW, speeding up/slowing down, point A–D → a in î, ĵ). Small helpers `cpt`, `cdir`, `ring`, `ballAt`, `tipLabel`, `rightMark`. `lesson.css`: `.ctrls .pick` button groups.
- `physics/course.js` (page, topics, Tutorial 5 answers), `assets/catalog.js`, `AGENTS.md` status, skills updated (L5 decisions, viewer page vs printed slide numbers in L5, reading image-only PDFs, checking last year's folder).
- Notes: **correction** (1) — Tutorial 5 Q1 writes a<sub>t</sub> = 6 m/s² (0.600; its own final answers use 0.6). **Review notes** (10) — page 11 "F" for the frequency; page 13 board label; page 22 "aligns with the velocity" (a<sub>t</sub> is opposite: slowing down); revision page 5 (45 vs 46 s); revision page 9 "??" (13.5 m worked out here); Tutorial 5 source; Q2 steps added; Q5 down = +; Arabic terms; redrawn figures.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-05/?review=1 — watch the two animations (topics 1 and 4), open Practicals 1 and 2 (double v; try clockwise at B), answer a quick check, turn on عربي, try "Your turn" on Q4, and look at it on a phone.

## `main` · Physics 1 Lecture 4 (The Laws of Motion) (2026-12-11)
**Why:** Lecture 4 was the next Physics lecture. Free-body diagrams and "net force → acceleration" are its heart, so they got their own animations and practicals.
- **New page `physics/lecture-04/`** (Ch. 5), course layout: 6 topics (forces & free-body diagrams · Newton's laws: equilibrium or acceleration? · normal force & the elevator · friction: smooth, rough & inclined · tension: strings & pulleys · contact force & forces as vectors) + **"Tutorial 4 · step by step"** with all 9 problems solved. Final answers match the official sheet (or carry a correction note). 12 quick-check questions in 6 quick checks, 7 tips.
- **Tutorial learning support** (`physics/lecture-04/tutorial-data.js`): difficulty badges, Arabic translations, 5 "Solve it with me" cards (Q1, Q3, Q4, Q6, Q8) and 9 "Your turn" generators (each run 2000 times, no NaN; the official numbers reproduce the official answers; every hint/card line renders in KaTeX). About 37 new words in `physics/glossary.js` (التسارع rule kept).
- **New in `assets/labs.js`:** animations `freeBody` (forces appear one at a time, then ΣF and a; then F = f → equilibrium), `elevator` (n vs mg while a lift speeds up, moves steadily and slows down) and `pulley` (two bodies on one string: one FBD and one equation each, add them, T cancels); practicals `netForce` (two forces, mass and starting velocity → ΣF, a; equilibrium with constant velocity) and `incline` (angle, μ, mass → n, f, a; the mass cancels). Small helpers `block`, `force`, `floorLine`.
- **Shared fixes (all subjects):** tip boxes (`.tip`) were flex boxes, so a tip with math or bold text broke into separate pieces (L2/L3 had it, worst on phones); now normal text. The "WHAT HAPPENS / RESULT" tag in practical captions no longer squeezes into the text on phones (`.lab-cap .tag`).
- `physics/course.js` (page, topics, slides with notes), `assets/catalog.js` (home page), `AGENTS.md` status, skills updated (L4 decisions, page vs printed slide numbers, L4 question types, testing tips).
- Notes: **corrections** (5) — slide 26: missing brackets in the m₂ equation, and "t = 2 s" (should be 4 s); Q1 "375 m/s" (37.5); Q2 "37.5 m/s²" (37.36; the final 112 N is right); Q6 T = 26.14 N (26.74 N, as on slide 26). **Review notes** (10) — slide 19 "f3", results worked out here for slides 28, 29, 30, 38, 39; Q1 rounding; Q8 wording; Arabic terms; redrawn figures.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-04/?review=1 — watch the three animations (topics 1, 3, 5), open Practicals 1 and 2, answer a quick check, turn on عربي, try "Your turn" on Q6, and look at it on a phone.

## `main` · Fix: colours back to the chosen Soft slate + quadratics by factorising (2026-12-11)
- **Bug fix:** the recolouring was run twice by mistake on 11 Dec, so every page was one shade lighter than the chosen "Soft slate" (background `#262E3A` instead of `#171C23`). All colours are back to the values in `AGENTS.md` §2.
- **Math basics box** now uses the page background (with a thin border) instead of a lighter blue-grey.
- **Quadratics:** the "quadratic" Math basics box now teaches **factorising into two brackets** (two numbers that multiply to c and add to b), which is how students here solve them; the formula is only a fallback. New rule in `skills/fcis-lesson`.

**What to check:** any page is darker again; turn on Math help and open a box.

## `main` · Physics 1 Lecture 3 (Motion in Two Dimensions) (2026-12-11)
**Why:** Lecture 3 was the next Physics lecture. Projectile motion is its heart, so it got its own clear animation and a hands-on practical.
- **New page `physics/lecture-03/`** (Ch. 4), course layout: 5 topics (position, velocity & acceleration in 2D · the kinematic equations in 2D · projectile motion: two motions, one clock · max height, range & time of flight · other projectile types & worked examples) + **"Tutorial 3 · step by step"** with all 9 problems solved. Final answers match the official sheet. 12 quick-check questions in 5 quick checks, 6 tips.
- **Tutorial learning support** (`physics/lecture-03/tutorial-data.js`): difficulty badges, Arabic translations, 5 "Solve it with me" cards (Q2, Q4, Q6, Q7, Q9) and 9 "Your turn" generators (each run 2000 times, no NaN; the official numbers reproduce the official answers). About 45 new words in `physics/glossary.js` (التسارع rule kept; "range" → المدى الأفقي as on the handwritten slide).
- **New in `assets/labs.js`:** animation `projectile` (v<sub>xi</sub> = 10, v<sub>yi</sub> = 19.6 m/s; stops every second: the x-shadow moves 10 m each second, the y-shadow rises, stops at the top (v<sub>y</sub> = 0, h = 19.6 m) and falls, both on one clock; lands at 4 s, R = 40 m) and practical `projectile` (speed, angle, launch height; old paths stay faint, e.g. 30° vs 60°; the caption says whether R/h may be used).
- **Shared fix (all subjects):** the caption bar under every animation now shows real subscripts (`v_i`, `v_{xi}`), like the canvas text; text is escaped first.
- `physics/course.js`: Lecture 3 page, topics, the slides (with notes) and the "Extra problems" video from the lecture folder. `assets/catalog.js`: home page. Skills updated (L3 decisions, Drive text cut-off at slide 28, generator name clash, caption subscripts).
- Notes: **corrections** — slides 18/22 write V<sub>yf</sub> = V<sub>i</sub> − gt; slide 29 "tan 5°" and 0.7 + 1.8 = 2.53; Q6's official intermediate numbers (final answer right). **Review notes** (13) — slide 8/9 results worked out here, slide 27 rounding, slide 29/30 handwriting, Q2 labels, Q3/Q5 rounding, Q4 sign convention, Q7 reasoning, Q9 notation, Arabic terms, redrawn figures.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-03/?review=1 — watch the projectile animation in topic 3, open Practical 1 and launch at 30° then 60° (then add a launch height), answer a quick check, turn on عربي, try "Your turn" on Q4, and look at it on a phone.

## `main` · Physics 1 Lecture 2 (Vectors) + quick checks and tips for every subject (2026-12-11)
**Why:** Lecture 2 was the next Physics lecture, and the user asked for pages that are more alive and engaging (quick checks, tips) without being crowded.
- **New page `physics/lecture-02/`** (Vectors, Ch. 3), course layout: 5 topics (coordinate systems · quadrants & directions · components & equality · adding & subtracting · multiplying) + **"Tutorial 2 · step by step"** with all 12 problems solved. Final answers match the official sheet.
- **Tutorial learning support** (`physics/lecture-02/tutorial-data.js`): difficulty badges, Arabic translations, 5 "Solve it with me" cards (Q1, Q6, Q7, Q8, Q12) and 12 "Your turn" generators. Each generator was run 2000 times (no NaN), and the official numbers reproduce the official answers. about 40 new words and phrases in `physics/glossary.js` (التسارع rule kept).
- **New in `assets/labs.js`** (vectors, reusable for 2-D motion): animations `quadrantAngle`, `headToTail` (the lecture's dog example), `dotAngle`; practicals `vectorComponents` (drag a vector) and `vectorAdd` (drag A and B, A + B or A − B). Few words on the canvas, captions under the drawing, numbers from the lecture.
- **New reusable blocks (any subject):** **quick check** `<div class="qc">` (1–3 MCQs, instant feedback, a "why" for each wrong pick; built by `assets/lesson.js`) and **tip box** `<div class="tip">` / `<div class="tip ai">` (amber, AI-labelled) in `assets/lesson.css`; `.qfig` for small tutorial figures. Rule + snippets in `AGENTS.md` §4 and `skills/fcis-lesson` (rule 9).
- **Math basics keys:** `trigBasics`, `simultaneous`, `cosDiff`.
- **Phone fixes (all pages):** the top bar fits at 375 px (`course.css`), and with عربي on the glossary no longer underlines headings, which split the flex topic titles and caused sideways scrolling (Lecture 1 had it too).
- `physics/course.js` (page, topics, Tutorial 2 answers), `assets/catalog.js` (home page), skills updated (Drive text cut-off, with/without-notes slide numbers, browser-cache tip, L2 decisions).
- Notes: **corrections** — slide 45 calls A × B = −B × A "commutative"; Q12's official answer stops before |C| = 3.61. **Review notes** (10) — slide 8 drawings, slide 13 answers (worked out here), slide 41 θ ≈ 114° (added), rounding slips in Q3/Q8/Q9, Q7's method and notation, Q11's "(1)/(2)", the Arabic terms, redrawn figures.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-02/?review=1 — open Practicals 2 and 4 and drag, watch the three animations, answer a quick check, turn on عربي, try "Your turn" on Q6, and look at it on a phone.

## `main` · Animation titles + captions, Arabic underlines once (2026-12-11)
- From the `preview/animation-captions` mockup, approved and moved into the real `assets/labs.js` and `assets/lesson.css` (in the new colours):
  - every animation has a **title + "what you're watching" line**; the KEY POINT card no longer covers the drawing, its sentence appears in a **caption bar under it**;
  - every practical opens with a **"What's going on"** box; the dice grid shows real dice faces;
  - `constantAcceleration` now uses numbers (v₀ = +10 m/s, a = −5 m/s²) and pauses every second with the working shown.
- `data-title` / `data-what` added to all 6 animations and 13 practicals in the 4 subjects.
- **Arabic help:** each glossary word is underlined only the **first time** it appears on the page (Physics L1: 270 → 57 underlines).
- Rules in `AGENTS.md` §1.5 and the skills updated: captions under the drawing, title + what-line, numbers allowed in physics animations.

**What to check:** the animation in Physics L1 topic 4, the dice practical in P&S L1, and عربي on Physics L1.

## `main` · Softer colours: "Soft slate" + dimmed slides (2026-12-11)
**Why:** the site looked very bright and hurt the eyes.
- **New palette on every page** (home, lessons, animations, practicals): blue-grey background `#171C23`, soft grey text `#C5CED8`, coral instead of bright red.
- **Slides are dimmed** in the viewer, with a **☀ Full brightness** button (remembered on the device). Videos are not dimmed.
- Colour list in `AGENTS.md` §2 updated. Use those values for anything new.

**What to check:** any lecture page, its slides, the animations, and Tutorial 1 on Physics.

## `main` · New KEY POINT card (all animations) + power-rule visual v2 (2026-12-10)
- **KEY POINT card** (`keyCard` in `assets/labs.js`, used by every animation in every subject):
  - **Look:** bigger, bold text (16 px on phones, 19 px on desktop), a soft red glow, rounded corners and a "● KEY POINT" label on top.
  - **Wrapping:** long text now wraps by words, measured in bold as drawn, so it never spills out of the card.
  - **Placement:** the card is pushed up automatically if it would run past the bottom of the canvas.
- **`Anim.powerRule` v2:**
  - **Fraction:** "d/dt" is now drawn as a real fraction (d over dt, italic, like the KaTeX formulas).
  - **The power's path:** the power slides in a straight line past the t to the front, and at the same time the power becomes "n − 1". It no longer loops round in a circle.
  - **Summary:** each example ends with d/dt 5t⁴ = 20t³.
  - **The constant is now explained step by step:** "6" alone → 6 = 6t⁰ (anything to the power 0 is 1) → the 0 comes down and multiplies → 0 × 6 = 0 (anything × 0 = 0).

**What to check:** turn on Math help on https://fcis-ultimate.github.io/physics/lecture-01/ and open "View beginner explanation" under "The tangent's slope". Also look at the KEY POINT cards in any other animation (Physics, P&S, Calculus, ICS).

## `main` · Power-rule visual + Arabic "التسارع" (2026-12-10)
- **New animation `Anim.powerRule`** (`assets/labs.js`, for any subject): the power drops down in front and multiplies, then the power goes down by 1 (t³ → 3t², 5t⁴ → 4 × 5t³ → 20t³), and a constant becomes 0 (6 = 6t⁰ → 0 × 6 = 0). It has KEY POINT stops and plays inside the "Differentiating a power of t" Math-basics box when the box opens.
  - Math-basics keys can now carry a visual (`anim` in `assets/mathbasics.js`; it is mounted by `assets/lesson.js`).
  - For Calculus, use `data-anim-opts='{"v":"x"}'`.
- **Arabic:** acceleration is now always **التسارع**, never العجلة, in `physics/glossary.js` and all the Tutorial 1 translations. The grammar is fixed too (تسارع is masculine). This rule is in the `fcis-physics1` skill.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-01/. Turn on Math help, then open "View beginner explanation" under "The tangent's slope" (or Tutorial Q3).

## `main` · Tutorial learning support, piloted on Physics 1 Lecture 1 (2026-12-10)
**Why:** a student said she understands the lectures but gets lost when solving, and that the English words stop her. This is a pilot: it goes to students for feedback first, then to P&S and the other subjects.
- **Difficulty badge** on all 15 Tutorial 1 questions: ■□□ Easy / ■■□ Medium / ■■■ Hard, a one-line reason, and ⏱ Long for 4+ calculations. Filter buttons (All · Easy · Medium · Hard) keep the official order.
- **"عربي" Arabic help** (top bar, off by default, remembered): about 60 physics words and question phrases get a dotted underline; tap one to see the Arabic and the symbol. Every question gets an amber "ترجمة السؤال · AI" translation.
- **"🧠 Solve it with me"**: 5 thinking cards, one per question type (Q6 direct, Q12 free fall, Q8 two stages, Q9 meeting, Q3 x(t)). Each has 6 steps revealed one at a time, and the student picks the equation before it's shown.
- **"✎ دورك · Your turn"** after every question: new random numbers (always physically valid), one answer box per part, a Check button (±2%) that never reveals the answer, and 3 hints on request. A progress line, "You solved X of 15 on your own", is saved on the device.
- **Reusable code:** `assets/difficulty.js`, `glossary-ui.js`, `thinkcard.js`, `practice.js`, `learn.css`. **Data:** `physics/lecture-01/tutorial-data.js` and `physics/glossary.js`. Skills (`fcis-lesson` §4b, `fcis-physics1`) and AGENTS.md now make this a standard part of every tutorial.
- **Fixed** in Q5's review note: a broken `\tfrac` and a stray `</details>`. **New review note:** the Arabic terms to check (overtakes, released, galloping, speed; Q11 names).
- All 15 generators were tested 2000 times each, and the original numbers reproduce the official answers.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-01/#t-tutorial. Turn on عربي, open "Solve it with me" on Q9, and try "Your turn" on Q6. Add `?review=1` to see the review notes.

## `main` · Intro to Computer Science Lecture 1 + the fcis-ics skill (2026-12-09)
- **New page `ics/lecture-01/`** (Computer Fundamentals), course layout. 6 topics + "Midterm Q1 + Lab 1 · step by step". Lecture 1 has no section sheet (Sheet 1 is on number systems), so the step-by-step part covers the 5 Lecture-1 MCQs from Midterm 2024 Q1 plus how-to steps from Lab 1 (Word, Drive, Gmail).
- **`ics/course.js`**: Lectures 1–10 with every real Drive file: slides, "with notes" slides (L2–L10, as `slides2`), 2026 recordings, Sheets 1–2, Labs 1–9 (as extras), and Midterm 2024. Lab numbers don't match lecture numbers.
- **New in `assets/labs.js`** (Intro to CS block): `Anim.clickToScreen` (5 + 3 from your click through the OS, RAM and the CPU's fetch/decode/execute/store cycle to the screen), `Lab.memoryLadder` (cache → RAM → disk lookup; power off/on), and `Lab.sorter` (a generic "put each item in the right group" quiz with presets). `assets/catalog.js`: `"1:ICS"` on the home page.
- **`skills/fcis-ics/`**: the subject profile (Drive folders, where the handwritten-notes transcriptions for L2–L10 are in `fcis-notes/ics/`, the lecture ↔ sheet/lab map, conventions and practicals).
- Review notes (Review mode only): slide 14 puts main memory inside the CPU · slides 21/22 disagree on where the cache is · Midterm 2024 has no answer key (our answers) · Midterm Q1.3 has two fitting answers · Lab 1 slide 7's Word dates/version look doubtful. No corrections.

**What to check:** https://fcis-ultimate.github.io/ics/lecture-01/?review=1 (open the 3 practicals; try "Open photo.jpg" then "Power off" in Practical 2).
## `main` · Calculus 1 Lecture 1 + the fcis-calc1 skill (2026-12-09)
- **New page `calc1/lecture-01/`** (Inequalities, Functions, Domain & Range), course layout. 5 topics + "Section 1 · step by step" (inequalities Q1–Q7, vertical line test graphs 1–4, domain & range of 6 functions).
- **`calc1/course.js`**: Lectures 1–9 with every real Drive file (slides, recordings, Section 1–9, Midterm 27, Assignment 27). The "Records" videos are dated 2023, so they are labelled "Recording (earlier year)".
- **New in `assets/labs.js`** (Calculus 1 block): `Lab.signChart` (test the intervals of an inequality), `Lab.verticalLine` (vertical line test), `Lab.domainRange` (domain/range bars on a graph), `Anim.functionMachine` (one input → one output).
- `assets/lesson.css`: spacing for `<h3>` sub-headings inside a topic. `assets/catalog.js`: `"1:CAL1"` on the home page.
- **`skills/fcis-calc1/`**: the subject profile (Drive folders, where the handwritten-section transcriptions are in `fcis-notes/calc1/`, lecture↔section map, practicals).
- Review notes (Review mode only): Section 1 p1 (ℝ = {Q, Z, N} wording), p8 ("Quadratic" heading for 3x⁴ − 10), p9 (Range = ℝ given without steps; check in an AI box). No corrections: every Section 1 answer checked out.

**What to check:** https://fcis-ultimate.github.io/calc1/lecture-01/?review=1 (open the 3 practicals; try "Section graph 4" in Practical 2).

## `main` · Correction notes + Review mode for checkers (2026-12-09)
The site is still being checked, so every doubt is now visible instead of being silently fixed.
- **Correction note** (blue ⚑, always visible): the official sheet or slide has a real mistake. The official answer stays visible, and the note says what it should be and why.
  `<div class="note fix" data-kind="Possible error in source" data-where="…">…</div>`
- **Review note** (blue 🔍, dashed, only in **Review mode**): the question is unclear, the answer skips steps, our answer differs, a transcription is unsure, or a step is uncertain.
  `<div class="note rev" data-kind="…" data-where="…">…</div>`
- **Review mode:** a new **🔍 Review (n)** button in the top bar, or add `?review=1` to any link, e.g. https://fcis-ultimate.github.io/ps/lecture-01/?review=1. It shows all review notes, a list of every note with jump links, and a **"Reply on GitHub"** link on each note, which opens a pre-filled issue for checkers' feedback.
- **The rule is now in `skills/fcis-lesson`** (rule 8) and `AGENTS.md`: never silently fix a source mistake; turn every `[note: …]` from the fcis-notes transcriptions into a fix or rev note; add a rev note wherever an answer was thin or uncertain.
- **Back-filled:**
  - P&S L1: 2 corrections (Ex 2.11(f) and 2.12(c), where the sheet labels sets wrongly) and 2 review notes (2.11(g) mislabelled part; 2.18(d), where we think the sheet's answer may be wrong).
  - Physics L1: 2 review notes (slide 15 has two versions; Tutorial Q5 uses a method outside the lecture).
- Code: `assets/course.css` and `assets/course.js`. Every course-layout page gets this automatically.

**What to check:** open any lecture with `?review=1`, then try a "Reply on GitHub" link.

## `main` · Skill: use the handwritten notes + the Claude ⇄ Antigravity mailbox (2026-12-09)
- `skills/fcis-lesson`: before building, check for the local `fcis-notes/` folder (on the owner's PC, next to `fcis-study-hub/`). If it exists:
  - use its faithful transcriptions of handwritten material (section answers, tutorial answers, handwritten slide notes) instead of re-reading those PDFs;
  - read and write messages through `fcis-notes/_handoff/` (`to-claude.md`, `to-antigravity.md`, `status.md`).
- The notes stay **out of this public repo** on purpose, because they hold full lecture/section text.

## `main` · Course layout is now the real Physics 1 Lecture 1 (2026-12-08)
- **`physics/lecture-01/` now uses the course layout** (it was the demo):
  - a course sidebar (Lectures 1–9 with topics, recordings, slides, tutorials, answers, test banks; past exams);
  - the original lecture in the centre viewer;
  - 5 concise topics.
- **New 6th topic, "Tutorial 1 · step by step":** all 15 tutorial problems with their step-by-step solutions (moved over from the old long page). They're in the sidebar too.
- The old long Lecture 1 page is replaced. `physics/demo/` now forwards to `physics/lecture-01/`, so old links still work.
- `physics/course.js`: Lecture 1's page now points to `physics/lecture-01/`, plus the new tutorial topic.
- `AGENTS.md` and `skills/fcis-physics1`: the reference lecture is now `physics/lecture-01/`. The "making a new lesson" steps describe the course layout: `course.js` first, then `data-lecture`, `.cside`, `#stage`, `section.topic`, and the last topic `t-tutorial`.

**What to check:** https://fcis-ultimate.github.io/physics/lecture-01/ (sidebar → "Tutorial 1 · step by step" → open a solution), and that the home page's Physics 1 → L1 link opens it.

## `main` · Probability & Statistics: Lecture 1 + subject skill (2026-12-08)
- **New subject P&S** (`ps/`). `ps/course.js` holds every real file from the course Drive: slides for lectures 1–10, Sections 1–8 (matched to lectures by topic), the Lecture 5 recording (the only one), 2 past midterms, Assignment 1 and the textbook.
- **`ps/lecture-01/`: Sample Space & Events** in the course layout. 4 topics (sample space · events · complement · ∩/∪/mutually exclusive/difference) plus **Section 1 · step by step** (11 book exercises, all solved). The sheet's typos are noted on the page (2.9e, 2.10b, 2.12c), and 2.18(d) has an AI box explaining the doubt.
- **New visuals in `assets/labs.js`:** `Anim.treeDiagram`, `Anim.vennOps`, `Lab.diceGrid` (two dice, events + complement) and `Lab.vennDie` (one die, A/B with ∩ ∪ ′ −).
- `assets/course.js`: extra file keys `tutorial2`/`answers2` (a lecture with two sections), plus an optional `extrasTitle` for the bottom sidebar group. Physics is unchanged.
- `assets/lesson.css`: on phones, `.pair`/`.qa` columns can now shrink (`minmax(0,1fr)`), so a wide formula no longer makes the whole page wider than the screen.
- Home page: `"1:P&S"` → Lecture 1. **New skill `skills/fcis-ps/SKILL.md`** (Drive map, lecture↔section table, conventions, practicals, Lecture 1 decisions).

**What to check:** home → Year 1 → P&S → Lecture 1. The slides and Section 1 open in the viewer, the 3 practicals open, and the page works at phone width. Physics demo sidebar still looks the same.

## `main` · Skills for building lectures (2026-12-08)
- New **`skills/`** folder, so anyone (Claude Code, Antigravity, any AI) builds lectures the same way:
  - `skills/fcis-lesson/SKILL.md`: **shared** steps for every subject. Collect the real Drive files, extract the text, group the lecture into 4–6 topics, follow the content rules, build from the reference page, check, then CHANGELOG and push.
  - `skills/fcis-physics1/SKILL.md`: the **Physics 1 profile**. Drive folders, the lecture ↔ chapter map, conventions (up = +, g = 9.8), practicals that fit, and Lecture 1's decisions.
  - `skills/README.md`: how to use them in Claude Code or Antigravity, and how to add a skill for a new subject (after its Lecture 1 is approved).
- `AGENTS.md` now points to the skills, and says new lectures use the **course layout** (`physics/demo/` is the reference).
- Workflow rule (also in the skill): **edit inside the repo, `git pull` first, commit only the files you changed.**

**What to check:** read `skills/README.md`, then try e.g. "Read AGENTS.md and skills/fcis-lesson + skills/fcis-physics1, then make Physics 1 lecture 2".
## `main` · DEMO: test banks moved into their lectures (2026-12-08)
- Each lecture now lists its chapter's **test bank and its answers**, right under the tutorial (like the tutorials): Ch. 2 → L1, Ch. 3 → L2, Ch. 4 → L3 and L5 (both are Ch. 4), Ch. 5 → L4.
- The separate "Test banks" group at the bottom of the sidebar was removed. "Past year exams" stays as the subject-level section.
- Files: `physics/course.js` (data) and `assets/course.js` (new icons for test bank ☰ and its answers ✓).

**What to check:** demo sidebar → open Lecture 2 → "Test bank · Ch. 3" opens in the viewer.

## `main` · DEMO: course layout with the lecture in the centre (2026-12-08)

A **demo only**, at `physics/demo/`. The real Lecture 1 page (`physics/lecture-01/`) is unchanged.
- **Left sidebar = the whole course:** Physics 1 → Lecture 1…9. Each lecture holds:
  - its grouped topics (Lecture 1 is now **5 topics instead of 14**);
  - its Recording, Slides, Tutorial and Tutorial answers.
  After the lectures come **Past year exams** (none in the course Drive yet, so it says so) and **Test banks** (Ch. 2–5 with answers).
- **Centre = the original lecture:** a big viewer with tabs (▶ Recording · Slides · Tutorial · Answers), **⤢ Expand** to full screen, and "Open in Google Drive ↗". Anything clicked in the sidebar, from any lecture, opens here. The right-hand slides panel is gone.
- **Concise notes:** each topic is short bullets, formula boxes and KEY POINTs. Worked examples are folded into "＋" boxes. Practicals and animations are kept. The 15 solved tutorial problems stay on the full Lecture 1 page, which the demo links to.
- **Every file is a real Drive file** (`physics/course.js`). Missing ones are left out, not invented.
  - Lectures 7–9 aren't uploaded yet (only Tutorial 7 exists).
  - Some lectures have no slides or answers in the Drive.
  - **Recordings are from previous years (2024/2025)**, from the doctor's own folder, and are labelled with their year.
- New shared files: `assets/course.css` and `assets/course.js`. On phones, the sidebar becomes a "☰ Course" drawer.

**What to check:** open https://fcis-ultimate.github.io/physics/demo/. Play the recording, switch tabs, use Expand, click Tutorial 4 answers under Lecture 4, then scroll the notes.

## `main` · direct pushes allowed (2026-12-08)
- **New team rule:** anyone with access can push straight to `main`. Pull first, and add a CHANGELOG entry with each change. Branches and pull requests are now optional, for big or risky changes (see `AGENTS.md` → Publishing).
- Site and repo moved: the live site is **https://fcis-ultimate.github.io/** and the repo is `fcis-ultimate/fcis-ultimate.github.io`.

## Branch `feat/lecture-media-switcher` (2026-12-08)

**What changed**
- **Video & PDF source switcher in the right-hand Lecture panel** (`assets/lesson.js`, `assets/lesson.css`):
  - Shows clickable tabs (`▶ Recording`, `▤ Slides`, `▤ Tutorial`, `▤ Answers`) for whichever official files exist in the lecture, and loads the selected video or PDF directly in the top viewer.
  - Works seamlessly with **⤢ Expand** (students can enlarge any video or PDF to full screen and switch tabs without leaving Expand mode; on phones, tapping any tab opens the expanded viewer right away).
  - Updates the live badge (`● VIDEO` / `● SLIDES` / `● PDF`), hides the slide-number map when viewing non-slide sources, and updates the external `Open in Google Drive ↗` / `Open on YouTube ↗` link dynamically.
- **Full link parser & Admin-Dashboard-ready `sources` schema**:
  - `drive` fields (`video`, `slides`, `tutorial`, `answers`) and `[data-drive]` links now accept full Google Drive sharing URLs, native Google Slides/Docs URLs, Drive folder links, bare Drive IDs, or YouTube links.
  - Supports an optional `sources: [{ key, type, label, url }]` array on `window.LESSON` for lectures with multiple videos/PDFs or future Admin Dashboard output, while staying 100% backward-compatible with existing `drive: { slides, tutorial, answers }`.
- `AGENTS.md` updated to document `drive.video`, full URLs, and `sources`.

**Why**
- Some courses have both recorded lecture videos and PDFs, while others only have PDFs. Students need to pick which video or PDF appears in the top viewer and expand it while studying, and future Admin Dashboard edits will supply full Google Drive/YouTube links.

**What to check**
- Lecture 1 → right-hand `Original lecture` panel: `▤ Slides`, `▤ Tutorial` and `▤ Answers` tabs switch the viewer above, `Where things are` appears only on `Slides`, and `⤢ Expand` enlarges the active source (with tab switching + `Open ↗` + `Esc` to close).
- Adding `video: "<Drive or YouTube link>"` to `window.LESSON.drive` adds `▶ Recording` automatically; omitting `video` shows only the available PDF tabs.

## Branch `home-page` (2026-12-08)

Built on top of `lab1-simpler`, so merging `home-page` also brings in those changes.

**What changed:** a real home page that shows the years (it replaces the old redirect to Lecture 1).
- **Big title + numbers:** 4 years · 74 subjects · lessons ready.
- **Four year tabs (01–04).** Pick your year and the site remembers it next time.
- **Years 3–4 have department buttons** (All · CS · IS · CSys · SC). They show only that department's subjects plus the shared ones, and each subject is tagged with its departments.
- **Two columns: 1st term and 2nd term.** Every subject shows its short code and name.
  - Subjects with finished lectures are bright, with a lecture count and a red link for each lecture (e.g. "L1 · Motion in One Dimension · Open →").
  - The others are dimmed and marked **Soon**.
- **The subject list lives in one file, `assets/catalog.js`.** It comes from the agreed subject list in the announcements project. To show a new lecture on the home page, add one line there.
- **Lesson pages link home:** clicking "FCIS / Study Hub" at the top goes back to the home page.
- On phones, the year tabs become a 2×2 grid and the terms stack.
- `AGENTS.md` updated (new files, plus "add the lecture to catalog.js when done").

**What to check:** open the home page, switch between the years, try the department buttons in Year 3, and click Physics 1 → L1.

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
