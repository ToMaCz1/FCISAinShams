/* Calculus 1 · Lecture 5 · Section 5 (Limits at Infinity & Continuity) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l5',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      infLim: 'Limits at ±∞ & horizontal asymptotes',
      cont: 'Continuity at a point & on intervals',
      ivt: 'Intermediate Value Theorem (sign change)'
    },
    q: {
      'S5.1': { level: 1, why: 'equal degrees → ratio of leading coefficients', type: 'infLim',
        ar: T`احسب النهايات عند اللانهاية للدوال كثيرة الحدود والكسرية.`,
        practice: {
          gen: R => { const a = R.pick([3, 6, 8, 9, 12]), b = R.pick([2, 3, 4]); return { a, b, ans: a / b }; },
          text: v => T`Evaluate $\lim_{x \to \infty} \dfrac{${v.a}x^2 + 5x - 1}{${v.b}x^2 + 7}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ () => T`Both numerator and denominator have degree 2.`, v => T`Divide top and bottom by $x^2$: leading ratio is $${v.a}/${v.b}$.`, v => T`Limit $= ${N(v.ans)}$.` ]
        } },
      'S5.2': { level: 2, why: 'remember √(x²) = +x as x → +∞ and −x as x → −∞', type: 'infLim',
        ar: T`أوجد خطوط التقارب الأفقية (Horizontal Asymptotes) للدوال المعطاة.`,
        practice: {
          gen: R => { const a = R.pick([6, 8, 10, 12]), r = R.pick([2, 3, 4, 5]); return { a, r, r2: r*r, pos: a/r, neg: -a/r }; },
          text: v => T`Find the two horizontal asymptotes $y_+$ (as $x \to +\infty$) and $y_-$ (as $x \to -\infty$) of $f(x) = \dfrac{${v.a}x}{\sqrt{${v.r2}x^2 + 1}}$.`,
          parts: [ { label: 'y₊', unit: '', val: v => v.pos }, { label: 'y₋', unit: '', val: v => v.neg } ],
          hints: [ v => T`As $x \to +\infty$, $\sqrt{${v.r2}x^2} = +${v.r}x$; as $x \to -\infty$, $\sqrt{${v.r2}x^2} = -${v.r}x$.`, v => T`$y_+ = ${v.a}/${v.r}$, $y_- = -${v.a}/${v.r}$.`, v => T`$y_+ = ${N(v.pos)}$, $y_- = ${N(v.neg)}$.` ]
        } },
      'S5.3': { level: 2, why: 'set f(a) = lim_{x→a} f(x) to make a piecewise function continuous', type: 'cont',
        ar: T`تحقق من استمرارية الدالة عند النقطة a باستخدام شروط الاستمرارية الثلاثة.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 5]); return { a, a2: a*a, k: 2*a }; },
          text: v => T`Find $k$ so that $f(x) = \dfrac{x^2 - ${v.a2}}{x - ${v.a}}$ ($x \ne ${v.a}$) and $f(${v.a}) = k$ is continuous at $x = ${v.a}$.`,
          parts: [ { label: 'k', unit: '', val: v => v.k } ],
          hints: [ v => T`Continuity requires $k = \lim_{x\to ${v.a}} \dfrac{x^2 - ${v.a2}}{x - ${v.a}}$.`, v => T`Factor $(x - ${v.a})(x + ${v.a})/(x - ${v.a}) = x + ${v.a}$.`, v => T`$k = ${v.a} + ${v.a} = ${v.k}$.` ]
        } },
      'S5.4': { level: 2, why: 'even root √(ax² − b) requires ax² − b ≥ 0', type: 'cont',
        ar: T`حدد فترات الاستمرارية للدوال الكسرية والجذرية.`,
        practice: {
          gen: R => { const r = R.pick([2, 3, 4, 5]), a = R.pick([2, 3]); return { r, a, b: a*r*r }; },
          text: v => T`For $f(x) = \sqrt{${v.a}x^2 - ${v.b}}$, the continuity interval is $(-\infty, -c] \cup [c, \infty)$. Find $c$.`,
          parts: [ { label: 'c', unit: '', val: v => v.r } ],
          hints: [ v => T`Require $${v.a}x^2 - ${v.b} \ge 0$.`, v => T`$x^2 \ge ${v.b}/${v.a} = ${v.r*v.r}$.`, v => T`$c = ${v.r}$.` ]
        } },
      'S5.5': { level: 1, why: 'evaluate f(a) and f(b) to check for a sign change (IVT)', type: 'ivt',
        ar: T`استخدم نظرية القيمة المتوسطة (IVT) لإثبات وجود جذر للمعادلة في الفترة المعطاة.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4]), c = R.pick([1, 2]); return { a, c, fm1: -a - 1 - c, f1: a + 1 - c }; },
          text: v => T`For $f(x) = ${v.a}x^3 + x - ${v.c}$ on $[-1, 1]$, compute (a) $f(-1)$ and (b) $f(1)$ to check the IVT sign change.`,
          parts: [ { label: 'f(−1)', unit: '', val: v => v.fm1 }, { label: 'f(1)', unit: '', val: v => v.f1 } ],
          hints: [ () => T`Substitute $x = -1$ and $x = 1$ into $f(x)$.`, v => T`$f(-1) = ${v.fm1} < 0$ and $f(1) = ${v.f1} > 0$.`, v => T`Opposite signs ⇒ root in $(-1, 1)$ by IVT.` ]
        } }
    },
    cards: [
      { type: 'infLim', attach: 'S5.2', title: 'Horizontal asymptotes: degree & √x² rules',
        keywords: [ ['deg(P) = deg(Q)', 'y = a_m / b_n'], ['√(x²)', '|x| = -x \\text{ as } x\\to -\\infty'] ],
        givens: [ ['f(x)', '\\frac{3x^2 - 7}{x^2 + 5x}', '', 'deg 2 / deg 2'] ],
        diagram: '',
        choose: { prompt: 'When deg(numerator) > deg(denominator) for a rational function, what is the horizontal asymptote?', correct: 'B',
                  options: [ ['A', 'y = 0', ''], ['B', 'No horizontal asymptote (limit is ±∞)', ''] ],
                  why: 'y = 0 happens when deg(num) < deg(den). When deg(num) > deg(den), the function grows to ±∞.' },
        steps: [
          ['Compare degrees', '3x^2 / x^2 \\text{ has equal degrees } (2 = 2)'],
          ['Take leading ratio', '\\lim_{x\\to\\pm\\infty} f(x) = 3/1 = 3 \\implies \\text{HA: } y = 3']
        ] },
      { type: 'cont', attach: 'S5.3', title: '3-step continuity checklist',
        keywords: [ ['continuous at a', '\\lim_{x\\to a} f(x) = f(a)'], ['hole', '\\text{removable discontinuity}'] ],
        givens: [ ['f(x)', '\\frac{x^2-x-2}{x-2}', '', 'x ≠ 2'], ['f(2)', '3', '', ''] ],
        diagram: '',
        choose: { prompt: 'If lim_{x→2} f(x) = 3 and f(2) = 3, is f continuous at x = 2?', correct: 'A',
                  options: [ ['A', 'Yes — all 3 conditions hold', ''], ['B', 'No — denominator was 0 before factoring', ''] ],
                  why: 'Because f(2) is defined separately as 3 and matches the limit 3, the hole is filled and f is continuous at 2.' },
        steps: [
          ['Check f(2)', 'f(2) = 3\\text{ (defined)}'],
          ['Find limit', '\\lim_{x\\to 2}\\frac{(x-2)(x+1)}{x-2} = 3'],
          ['Compare', '\\lim_{x\\to 2} f(x) = 3 = f(2) \\implies \\text{continuous}']
        ] }
    ]
  };
})();
