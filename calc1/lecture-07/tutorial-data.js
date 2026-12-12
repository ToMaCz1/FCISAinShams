/* Calculus 1 · Lecture 7 · Section 7 (Chain Rule, Implicit & Log Derivatives) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l7',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      chain: 'Chain Rule: outer\'(inner) · inner\'',
      imp: 'Implicit differentiation & slope at (x₀, y₀)',
      logexp: 'Exponential, logarithmic & tower derivatives'
    },
    q: {
      'S7.1': { level: 1, why: 'power chain rule: n u^(n−1) u\'', type: 'chain',
        ar: T`استخدم قاعدة السلسلة لإيجاد المشتقة dy/dx.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4]), b = R.pick([1, 2, 3]), n = R.pick([3, 4]); const u1 = a + b; return { a, b, n, ans: n * Math.pow(u1, n - 1) * a }; },
          text: v => T`Use the Chain Rule to find $f'(1)$ for $f(x) = (${v.a}x + ${v.b})^{${v.n}}$.`,
          parts: [ { label: "f'(1)", unit: '', val: v => v.ans } ],
          hints: [ v => T`$f'(x) = ${v.n}(${v.a}x + ${v.b})^{${v.n - 1}} \cdot ${v.a}$.`, v => T`Plug $x = 1$: $${v.n}(${v.a + v.b})^{${v.n - 1}}(${v.a})$.`, v => T`$f'(1) = ${v.ans}$.` ]
        } },
      'S7.2': { level: 2, why: 'differentiate x^n + y^n = c implicitly → y\' = −x^(n−1)/y^(n−1)', type: 'imp',
        ar: T`استخدم الاشتقاق الضمني لإيجاد y' وميل المماس عند النقطة المعطاة.`,
        practice: {
          gen: R => { const x0 = R.pick([1, 2, 3]), y0 = R.pick([-2, -1, 1, 2]); return { x0, y0, c: x0*x0 + y0*y0, m: -x0 / y0 }; },
          text: v => T`Use implicit differentiation on $x^2 + y^2 = ${v.c}$ to find the slope $y'$ at $(${v.x0}, ${v.y0})$.`,
          parts: [ { label: "y'", unit: '', val: v => v.m } ],
          hints: [ () => T`Differentiate: $2x + 2y\,y' = 0 \implies y' = -x/y$.`, v => T`Plug $x = ${v.x0},\ y = ${v.y0}$.`, v => T`$y' = -${v.x0}/(${v.y0}) = ${N(v.m)}$.` ]
        } },
      'S7.3': { level: 1, why: 'lim_{x→0} sin(ax)/(bx) = a/b', type: 'chain',
        ar: T`احسب النهايات المثلثية باستخدام lim (sin u)/u = 1.`,
        practice: {
          gen: R => { const a = R.pick([3, 4, 5, 6, 8]), b = R.pick([2, 3, 4, 5]); return { a, b, ans: a / b }; },
          text: v => T`Evaluate $\lim_{x \to 0} \dfrac{\sin(${v.a}x)}{${v.b}x}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ v => T`Rewrite as $\dfrac{${v.a}}{${v.b}} \cdot \dfrac{\sin(${v.a}x)}{${v.a}x}$.`, () => T`Use $\lim_{u\to 0}(\sin u)/u = 1$.`, v => T`Limit $= ${v.a}/${v.b} = ${N(v.ans)}$.` ]
        } },
      'S7.4': { level: 2, why: 'use (ln u)\' = u\'/u and evaluate at x = 1', type: 'logexp',
        ar: T`أوجد مشتقة الدوال الأسية واللوغاريتمية.`,
        practice: {
          gen: R => { const n = R.pick([2, 3, 4, 5]), c = R.pick([1, 2, 3]); return { n, c, ans: n / (1 + c) }; },
          text: v => T`Find $f'(1)$ for $f(x) = \ln(x^{${v.n}} + ${v.c})$.`,
          parts: [ { label: "f'(1)", unit: '', val: v => v.ans } ],
          hints: [ v => T`$f'(x) = \dfrac{${v.n}x^{${v.n-1}}}{x^{${v.n}} + ${v.c}}$.`, v => T`Plug $x = 1$: $${v.n} / (1 + ${v.c})$.`, v => T`$f'(1) = ${N(v.ans)}$.` ]
        } },
      'S7.5': { level: 3, why: 'take ln of y = x^(k x) → y\' = k x^(k x)(ln x + 1)', type: 'logexp',
        ar: T`استخدم الاشتقاق اللوغاريتمي للدوال الأسية المركبة (Tower Functions).`,
        practice: {
          gen: R => { const k = R.pick([2, 3, 5, 10]); return { k, ans: k }; },
          text: v => T`Using logarithmic differentiation on $f(x) = x^{${v.k}x}$, find $f'(1)$.`,
          parts: [ { label: "f'(1)", unit: '', val: v => v.ans } ],
          hints: [ v => T`$\ln f(x) = ${v.k}x \ln x \implies f'(x) = ${v.k} x^{${v.k}x}(\ln x + 1)$.`, () => T`At $x = 1$: $\ln 1 = 0$ and $1^k = 1$.`, v => T`$f'(1) = ${v.k}(1)(0 + 1) = ${v.ans}$.` ]
        } }
    },
    cards: [
      { type: 'imp', attach: 'S7.2', title: 'Implicit differentiation in 3 steps',
        keywords: [ ['y-term', '\\text{attach } y\''], ['product x·y', 'y + x\\,y\''] ],
        givens: [ ['equation', '6x^3 + 7y^3 = 13xy', '', 'find y\''] ],
        diagram: '',
        choose: { prompt: 'What is d/dx(13xy)?', correct: 'A',
                  options: [ ['A', '13y + 13x\\,y\'', ''], ['B', '13\\,y\'', ''] ],
                  why: 'xy is a product of x and y(x), so apply the Product Rule: (x)\'y + x(y)\' = y + xy\'.' },
        steps: [
          ['Differentiate both sides', '18x^2 + 21y^2 y\' = 13y + 13x y\''],
          ['Group y\' and solve', 'y\' = \\frac{13y - 18x^2}{21y^2 - 13x}']
        ] },
      { type: 'logexp', attach: 'S7.5', title: 'Logarithmic differentiation for u(x)^v(x)',
        keywords: [ ['take ln', '\\ln y = v(x)\\ln u(x)'], ['differentiate', '\\frac{y\'}{y} = \\dots'] ],
        givens: [ ['f(x)', 'x^{10x}', '', 'variable base & exponent'] ],
        diagram: '',
        choose: { prompt: 'What is the first step to differentiate y = x^(10x)?', correct: 'A',
                  options: [ ['A', 'Take ln of both sides: ln y = 10x ln x', ''], ['B', 'Use power rule: 10x · x^(10x−1)', ''] ],
                  why: 'Power rule only works for a constant exponent; taking ln brings the exponent 10x down as a product.' },
        steps: [
          ['Take ln of both sides', '\\ln y = 10x\\ln x'],
          ['Differentiate both sides', '\\frac{y\'}{y} = 10\\ln x + 10'],
          ['Multiply by y = x^(10x)', 'y\' = 10x^{10x}(\\ln x + 1)']
        ] }
    ]
  };
})();
