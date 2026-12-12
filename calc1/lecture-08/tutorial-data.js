/* Calculus 1 · Lecture 8 · Section 8 (Maxima, Minima & Derivatives) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l8',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      absExt: 'Absolute max & min on closed [a, b]',
      firstDeriv: 'Critical points & First Derivative Test',
      concav: 'Concavity & inflection points (f\'\' = 0)'
    },
    q: {
      'S8.1': { level: 1, why: 'check critical points in (a, b) AND both endpoints a, b', type: 'absExt',
        ar: T`أوجد النقاط الحرجة والقيم العظمى والصغرى المطلقة على الفترة المغلقة.`,
        practice: {
          gen: R => { const c = R.pick([4, 6, 8, 10]), b = R.pick([3, 4]), a = -2; const f = x => x*x - c; return { a, b, c, mx: Math.max(f(a), f(0), f(b)), mn: Math.min(f(a), f(0), f(b)) }; },
          text: v => T`Find the (a) absolute maximum and (b) absolute minimum of $f(x) = x^2 - ${v.c}$ on $[${v.a}, ${v.b}]$.`,
          parts: [ { label: '(a) Max', unit: '', val: v => v.mx }, { label: '(b) Min', unit: '', val: v => v.mn } ],
          hints: [ () => T`$f'(x) = 2x = 0 \implies$ critical point $x = 0$.`, v => T`Evaluate $f(${v.a}),\ f(0),\ f(${v.b})$.`, v => T`Abs max $= ${v.mx}$, Abs min $= ${v.mn}$.` ]
        } },
      'S8.2': { level: 1, why: 'solve f\'(x) = 0 to find where a parabola turns', type: 'firstDeriv',
        ar: T`أوجد فترات التزايد والتناقص والقيم القصوى المحلية.`,
        practice: {
          gen: R => { const b = R.pick([2, 4, 6, 8]), c = R.int(5, 15); return { b, c, x0: -b / 2 }; },
          text: v => T`Find the $x$-value of the local maximum of $f(x) = ${v.c} - ${v.b}x - x^2$.`,
          parts: [ { label: 'x', unit: '', val: v => v.x0 } ],
          hints: [ v => T`$f'(x) = -${v.b} - 2x = 0$.`, v => T`Solve $-2x = ${v.b}$.`, v => T`Local max at $x = ${v.x0}$ ($f'$ changes $+ \to -$).` ]
        } },
      'S8.3': { level: 2, why: 'critical points include BOTH f\'(x) = 0 and f\'(x) DNE', type: 'firstDeriv',
        ar: T`استخدم اختبار المشتقة الأولى لإيجاد فترات التزايد والتناقص والقيم القصوى.`,
        practice: {
          gen: R => { const k = R.pick([2, 3, 4]), a = -k - 1, b = k + 1; return { k, a, b, mn: -k*k }; },
          text: v => T`For $f(x) = x^2 - ${v.k*v.k}$ on $[${v.a}, ${v.b}]$, find the absolute minimum value.`,
          parts: [ { label: 'Abs min', unit: '', val: v => v.mn } ],
          hints: [ () => T`Critical point $x = 0$; $f'(x) < 0$ left of $0$, $f'(x) > 0$ right of $0$.`, () => T`Evaluate at $x = 0$.`, v => T`Abs min $= f(0) = ${v.mn}$.` ]
        } },
      'S8.4': { level: 2, why: 'solve f\'\'(x) = 0 and check for a sign change to locate the inflection point', type: 'concav',
        ar: T`ناقش التقعر لأعلى ولأسفل وأوجد نقاط الانقلاب باستخدام المشتقة الثانية.`,
        practice: {
          gen: R => { const a = R.pick([1, 2]), k = R.pick([1, 2, 3]); const b = 3*a*k; return { a, b, x0: k }; },
          text: v => T`Find the $x$-coordinate of the inflection point of $f(x) = ${v.a}x^3 - ${v.b}x^2 + 5$.`,
          parts: [ { label: 'x', unit: '', val: v => v.x0 } ],
          hints: [ v => T`$f'(x) = ${3*v.a}x^2 - ${2*v.b}x$, $f''(x) = ${6*v.a}x - ${2*v.b}$.`, () => T`Set $f''(x) = 0$ and check sign change.`, v => T`Inflection point at $x = ${v.x0}$.` ]
        } }
    },
    cards: [
      { type: 'absExt', attach: 'S8.1', title: 'Closed-interval absolute extrema',
        keywords: [ ['closed [a, b]', 'check CPs + endpoints'], ['critical point', 'f\'(c) = 0 \\text{ or DNE}'] ],
        givens: [ ['f(x)', '1 - x^{2/3}', '', 'on [−1, 8]'], ['f\'(x)', '-\\frac{2}{3x^{1/3}}', '', 'DNE at x = 0'] ],
        diagram: '',
        choose: { prompt: 'Which x-values must you plug into f(x) to find Abs Max & Abs Min on [−1, 8]?', correct: 'A',
                  options: [ ['A', 'x = −1, 0, and 8', ''], ['B', 'Only x = −1 and 8', ''] ],
                  why: 'Always include every interior critical point (including where f\' is undefined, like x = 0) plus both endpoints.' },
        steps: [
          ['List candidates', 'x = -1,\\ 0,\\ 8'],
          ['Evaluate f(x)', 'f(-1)=0,\\ f(0)=1,\\ f(8)=-3'],
          ['Pick largest & smallest', '\\text{Abs max} = 1,\\quad \\text{Abs min} = -3']
        ] },
      { type: 'concav', attach: 'S8.4', title: 'Concavity & inflection points',
        keywords: [ ['concave up', 'f\'\'(x) > 0'], ['inflection point', 'f\'\' \\text{ changes sign}'] ],
        givens: [ ['f(x)', 'x^4 - 2x^3 + 1', '', ''], ['f\'\'(x)', '12x(x - 1)', '', 'zeros at 0, 1'] ],
        diagram: '',
        choose: { prompt: 'What is the sign of f\'\'(x) = 12x(x − 1) on (0, 1)?', correct: 'B',
                  options: [ ['A', 'Positive (concave up)', ''], ['B', 'Negative (concave down)', ''] ],
                  why: 'At x = 0.5, 12(0.5)(−0.5) = −3 < 0, so f is concave down on (0, 1).' },
        steps: [
          ['Find f\'\'(x) = 0', '12x(x-1)=0 \\implies x = 0,\\ 1'],
          ['Sign chart of f\'\'', '+ \\text{ on } (-\\infty,0),\\ - \\text{ on } (0,1),\\ + \\text{ on } (1,\\infty)'],
          ['Inflection points', '(0, 1) \\text{ and } (1, 0)']
        ] }
    ]
  };
})();
