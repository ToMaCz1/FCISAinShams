/* Calculus 1 · Lecture 2 · Section 2 (Representing Functions) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l2',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      linear: 'Linear function y = mx + b from points or slope',
      logs: 'Logarithm & exponential rules and equations',
      comp: 'Composite functions f(g(x)) & domain intersection'
    },
    q: {
      'S2.1': { level: 1, why: 'classify by exponents (non-negative integer → polynomial; fraction → algebraic)', type: 'linear',
        ar: T`حدد نوع كل دالة من الدوال المعطاة (كثيرة حدود، كسرية، جبرية، أسية، لوغاريتمية، متعددة التعريف).`,
        practice: {
          gen: R => { const a = R.int(2, 6), b = R.int(1, 5); return { a, b, val: a*2 + b }; },
          text: v => T`Evaluate the piecewise function $f(x) = ${v.a}x + ${v.b}$ for $x \ge 0$ (and $x^2$ for $x < 0$) at $x = 2$.`,
          parts: [ { label: 'f(2)', unit: '', val: v => v.val } ],
          hints: [ () => T`Since $2 \ge 0$, use the first branch.`, v => T`Plug $x = 2$ into $${v.a}x + ${v.b}$.`, v => T`$f(2) = ${v.a}(2) + ${v.b} = ${v.val}$.` ]
        } },
      'S2.2': { level: 1, why: 'find slope m = (y2 − y1)/(x2 − x1), then solve b = y1 − m x1', type: 'linear',
        ar: T`أوجد معادلة الدالة الخطية المارة بنقطتين أو الموازية لمستقيم معلوم.`,
        practice: {
          gen: R => { const m = R.pick([-3, -2, 2, 3, 4]), b = R.int(-5, 5), x1 = R.int(1, 3), x2 = x1 + R.pick([1, 2]); return { m, b, x1, x2, y1: m*x1+b, y2: m*x2+b }; },
          text: v => T`A line passes through $(${v.x1}, ${v.y1})$ and $(${v.x2}, ${v.y2})$. Find its slope $m$ and $y$-intercept $b$.`,
          parts: [ { label: 'm', unit: '', val: v => v.m }, { label: 'b', unit: '', val: v => v.b } ],
          hints: [ () => T`$m = (y_2 - y_1)/(x_2 - x_1)$.`, v => T`Use $y_1 = m x_1 + b$ with $(${v.x1}, ${v.y1})$.`, v => T`$m = ${v.m}$, $b = ${v.b}$.` ]
        } },
      'S2.3': { level: 1, why: 'rewrite log_b(a) = ? as b^? = a', type: 'logs',
        ar: T`احسب قيمة كل تعبير لوغاريتمي بدون آلة حاسبة.`,
        practice: {
          gen: R => { const [b, k] = R.pick([[2,3],[2,4],[2,5],[3,2],[3,3],[5,2],[10,3],[10,-2]]); return { b, k, a: Math.pow(b, k) }; },
          text: v => T`Evaluate $\log_{${v.b}}(${v.a})$ without a calculator.`,
          parts: [ { label: 'value', unit: '', val: v => v.k } ],
          hints: [ v => T`Ask: $${v.b}^? = ${v.a}$.`, () => T`Remember $\log_b(b^k) = k$.`, v => T`$\log_{${v.b}}(${v.a}) = ${v.k}$.` ]
        } },
      'S2.4': { level: 2, why: 'expand products (+), quotients (−), and powers (front factor)', type: 'logs',
        ar: T`استخدم قوانين اللوغاريتمات لحساب التعبيرات بمعلومية log_b x و log_b y و log_b z.`,
        practice: {
          gen: R => { const lx = R.pick([.3, .4, .5]), ly = R.pick([.6, .8, 1.0]), p = R.pick([2, 3]); return { lx, ly, p, ans: +(p*lx - .5*ly).toFixed(3) }; },
          text: v => T`Given $\log_b x = ${v.lx}$ and $\log_b y = ${v.ly}$, find $\log_b\!\left(\dfrac{x^{${v.p}}}{\sqrt{y}}\right)$.`,
          parts: [ { label: 'value', unit: '', val: v => v.ans } ],
          hints: [ () => T`Split the quotient into subtraction and pull exponents to the front.`, v => T`$${v.p}\log_b x - \frac{1}{2}\log_b y$.`, v => T`$${v.p}(${v.lx}) - 0.5(${v.ly}) = ${v.ans}$.` ]
        } },
      'S2.5': { level: 2, why: 'convert log equation to exponential form or take log of both sides', type: 'logs',
        ar: T`حل المعادلات اللوغاريتمية والأسية لإيجاد قيمة المجهول.`,
        practice: {
          gen: R => { const b = R.pick([2, 3, 5]), a = R.pick([2, 3]), rhs = R.pick([10, 15, 20, 25]); return { b, a, rhs, x: Math.log(rhs) / (a * Math.log(b)) }; },
          text: v => T`Solve $${v.b}^{${v.a}x} = ${v.rhs}$ for $x$ (to 3 decimal places).`,
          parts: [ { label: 'x', unit: '', val: v => v.x } ],
          hints: [ () => T`Take $\ln$ (or $\log$) of both sides to bring down the exponent.`, v => T`$${v.a}x \ln ${v.b} = \ln ${v.rhs}$.`, v => T`$x = \dfrac{\ln ${v.rhs}}{${v.a}\ln ${v.b}} \approx ${N(v.x)}$.` ]
        } },
      'S2.6': { level: 3, why: 'intersect the domain of the inner function with the domain of the composite', type: 'comp',
        ar: T`أوجد الدالة المركبة f∘g و g∘f ومجال كل منهما.`,
        practice: {
          gen: R => { const c = R.pick([4, 9, 16, 25]), r = Math.sqrt(c), x0 = R.int(1, r); return { c, r, x0, val: Math.sqrt(c - x0*x0) }; },
          text: v => T`Let $f(x) = \sqrt{x}$ and $g(x) = ${v.c} - x^2$. What is the largest $x$ in $D_{f \circ g}$?`,
          parts: [ { label: 'max x', unit: '', val: v => v.r } ],
          hints: [ v => T`$(f \circ g)(x) = \sqrt{${v.c} - x^2}$, which requires $${v.c} - x^2 \ge 0$.`, v => T`$x^2 \le ${v.c} \implies -${v.r} \le x \le ${v.r}$.`, v => T`Largest $x$ is $${v.r}$.` ]
        } }
    },
    cards: [
      { type: 'comp', attach: 'S2.6', title: 'Domain of f ∘ g: never forget the inner domain',
        keywords: [ ['(f ∘ g)(x)', 'f(g(x))'], ['domain', 'D_{f(g(x))} \\cap D_g'] ],
        givens: [ ['f(x)', '\\sqrt{x}', '', 'D_f = [0, ∞)'], ['g(x)', '4 - x^2', '', 'D_g = ℝ'] ],
        diagram: '',
        choose: { prompt: 'For g(f(x)) = 4 − (√x)² = 4 − x, what is its domain?', correct: 'B',
                  options: [ ['A', '\\mathbb{R}', ''], ['B', '[0, \\infty)', ''] ],
                  why: 'Even after (√x)² simplifies to x, x had to pass through f(x) = √x first, so D_(g∘f) = ℝ ∩ [0, ∞) = [0, ∞).' },
        steps: [
          ['Find D_f and D_g first', 'D_f = [0, \\infty),\\quad D_g = \\mathbb{R}'],
          ['Form f(g(x)) = √(4 − x²)', '4 - x^2 \\ge 0 \\implies D_{f\\circ g} = [-2, 2]'],
          ['Form g(f(x)) = 4 − (√x)²', 'D_{g\\circ f} = \\mathbb{R} \\cap [0, \\infty) = [0, \\infty)']
        ] }
    ]
  };
})();
