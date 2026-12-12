/* Calculus 1 · Lecture 6 · Section 6 (Derivatives & Rules) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l6',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      tanLine: 'Slope & tangent line equation y − y₁ = m(x − x₁)',
      rules: 'Power, product & quotient rules',
      trigLim: 'Trig limits & trig derivatives'
    },
    q: {
      'S6.1': { level: 1, why: 'compute f\'(a) for the slope m, then b = f(a) − m a', type: 'tanLine',
        ar: T`استخدم تعريف النهاية لإيجاد ميل المماس ومعادلة خط المماس عند النقطة P.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4]), c = R.pick([1, 2, 5]); const y1 = a*a - c, m = 2*a, b = y1 - m*a; return { a, c, y1, m, b }; },
          text: v => T`For $f(x) = x^2 - ${v.c}$ at $(${v.a}, ${v.y1})$, find the tangent slope $m$ and $y$-intercept $b$ of the tangent line $y = mx + b$.`,
          parts: [ { label: 'm', unit: '', val: v => v.m }, { label: 'b', unit: '', val: v => v.b } ],
          hints: [ () => T`$f'(x) = 2x$, so $m = 2a$.`, v => T`Tangent line: $y - ${v.y1} = ${v.m}(x - ${v.a})$.`, v => T`$m = ${v.m}$, $b = ${v.b}$.` ]
        } },
      'S6.2': { level: 1, why: 'horizontal tangent occurs where f\'(x) = 0', type: 'tanLine',
        ar: T`حدد النقاط التي تكون عندها الدالة غير مستمرة أو غير قابلة للاشتقاق.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4]), k = R.pick([2, 3, 4]); return { a, b: 2*a*k, c: R.int(1, 9), x0: k }; },
          text: v => T`Find the $x$-coordinate where $f(x) = ${v.a}x^2 - ${v.b}x + ${v.c}$ has a horizontal tangent line.`,
          parts: [ { label: 'x', unit: '', val: v => v.x0 } ],
          hints: [ () => T`Horizontal tangent means $f'(x) = 0$.`, v => T`$f'(x) = ${2*v.a}x - ${v.b} = 0$.`, v => T`$x = ${v.x0}$.` ]
        } },
      'S6.3': { level: 2, why: 'apply the quotient rule (f\'g − fg\')/g² and evaluate at x', type: 'rules',
        ar: T`استخدم قاعدتي الضرب والقسمة لإيجاد المشتقة.`,
        practice: {
          gen: R => { const c = R.pick([1, 2, 3, 4]), x0 = R.pick([1, 2, 3]); return { c, x0, ans: c / Math.pow(x0 + c, 2) }; },
          text: v => T`Find $f'(${v.x0})$ for $f(x) = \dfrac{x}{x + ${v.c}}$.`,
          parts: [ { label: "f'(x₀)", unit: '', val: v => v.ans } ],
          hints: [ v => T`Quotient rule: $f'(x) = \dfrac{(x+${v.c}) - x}{(x+${v.c})^2} = \dfrac{${v.c}}{(x+${v.c})^2}$.`, v => T`Plug $x = ${v.x0}$.`, v => T`$f'(${v.x0}) = ${v.c}/${(v.x0+v.c)*(v.x0+v.c)} = ${N(v.ans)}$.` ]
        } },
      'S6.4': { level: 2, why: 'apply power rule to each term and evaluate f\'(1)', type: 'rules',
        ar: T`أوجد مشتقة الدوال باستخدام قاعدة القوى ومشتقة الثابت.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4]), n = R.pick([3, 4, 5]), b = R.pick([2, 3, 5]); return { a, n, b, ans: a*n - b }; },
          text: v => T`For $f(x) = ${v.a}x^{${v.n}} - ${v.b}x + \dfrac{4}{\pi^3}$, find $f'(1)$.`,
          parts: [ { label: "f'(1)", unit: '', val: v => v.ans } ],
          hints: [ () => T`Remember $(4/\pi^3)' = 0$ (constant).`, v => T`$f'(x) = ${v.a*v.n}x^{${v.n-1}} - ${v.b}$.`, v => T`$f'(1) = ${v.a*v.n} - ${v.b} = ${v.ans}$.` ]
        } },
      'S6.5': { level: 2, why: 'lim_{x→0} sin(ax)/sin(bx) = a/b', type: 'trigLim',
        ar: T`أثبت مشتقات الدوال المثلثية واحسب النهايات المثلثية.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 6, 8]), b = R.pick([2, 4, 5]); return { a, b, ans: a / b }; },
          text: v => T`Evaluate $\lim_{x \to 0} \dfrac{\sin(${v.a}x)}{\sin(${v.b}x)}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ () => T`Divide top and bottom by $x$, then match the angle inside each $\sin$.`, v => T`$\dfrac{${v.a} \cdot (\sin(${v.a}x)/(${v.a}x))}{${v.b} \cdot (\sin(${v.b}x)/(${v.b}x))}$.`, v => T`Limit $= ${v.a}/${v.b} = ${N(v.ans)}$.` ]
        } }
    },
    cards: [
      { type: 'rules', attach: 'S6.3', title: 'Quotient rule: (f\'g − fg\') / g²',
        keywords: [ ['quotient', '\\frac{f\'g - fg\'}{g^2}'], ['order matters', 'top\' · bottom − top · bottom\''] ],
        givens: [ ['f(x)', 'x', '', "f'(x) = 1"], ['g(x)', 'x + 1', '', "g'(x) = 1"] ],
        diagram: '',
        choose: { prompt: 'In the quotient rule for (f/g)\', which term comes FIRST in the numerator?', correct: 'A',
                  options: [ ['A', "f'g - fg'", ''], ['B', "fg' - f'g", ''] ],
                  why: 'Low d-high minus high d-low over low squared: f\'g − fg\'. Swapping gives the wrong sign!' },
        steps: [
          ['Differentiate top and bottom', "f'=1,\\quad g'=1"],
          ['Apply (f\'g − fg\')/g²', '\\frac{1(x+1) - x(1)}{(x+1)^2} = \\frac{1}{(x+1)^2}']
        ] },
      { type: 'tanLine', attach: 'S6.1', title: 'Tangent line at (a, f(a))',
        keywords: [ ['slope of tangent', "m = f'(a)"], ['tangent equation', 'y - y_1 = m(x - x_1)'] ],
        givens: [ ['f(x)', 'x^2 - 5', '', ''], ['P', '(3, 4)', '', 'x₁=3, y₁=4'] ],
        diagram: '',
        choose: { prompt: 'How do you find the slope of the tangent line at x = 3?', correct: 'A',
                  options: [ ['A', "Compute f'(3) = 6", ''], ['B', 'Compute f(3) = 4', ''] ],
                  why: 'f(3) is the y-coordinate of the point; f\'(3) is the slope of the tangent line.' },
        steps: [
          ['Find slope m = f\'(3)', 'f\'(x) = 2x \\implies m = 6'],
          ['Write y − y₁ = m(x − x₁)', 'y - 4 = 6(x - 3) \\implies y = 6x - 14']
        ] }
    ]
  };
})();
