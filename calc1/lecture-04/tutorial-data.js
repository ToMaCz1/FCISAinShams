/* Calculus 1 · Lecture 4 · Section 4 (Limits) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l4',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      laws: 'Limit laws & direct substitution',
      zeroOverZero: 'Indeterminate 0/0: factor or conjugate',
      squeeze: 'Squeeze Theorem & vertical asymptotes'
    },
    q: {
      'S4.1': { level: 1, why: 'a two-sided limit equals L when left and right approaches match', type: 'laws',
        ar: T`استخدم الرسم البياني لإيجاد قيم الدالة والنهايات من اليمين واليسار.`,
        practice: {
          gen: R => { const m = R.pick([2, 3, 4]), b = R.int(-3, 5), a = R.int(1, 4); return { m, b, a, ans: m*a + b }; },
          text: v => T`Let $f(x) = ${v.m}x + ${v.b}$ for $x \ne ${v.a}$, and $f(${v.a}) = 99$. Find $\lim_{x \to ${v.a}} f(x)$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ v => T`The limit ignores $f(${v.a}) = 99$ and uses the formula for $x \ne ${v.a}$.`, v => T`Evaluate $${v.m}(${v.a}) + ${v.b}$.`, v => T`$\lim_{x\to ${v.a}} f(x) = ${v.ans}$.` ]
        } },
      'S4.2': { level: 1, why: 'check both branches of a piecewise function as x → a⁻ and x → a⁺', type: 'laws',
        ar: T`احسب النهاية من اليمين ومن اليسار للدوال متعددة التعريف لتحديد وجود النهاية.`,
        practice: {
          gen: R => { const a = R.int(1, 3), c = R.int(2, 5); return { a, c, left: a*a + c, right: 2*a + c }; },
          text: v => T`For $f(x) = x^2 + ${v.c}$ ($x < ${v.a}$) and $2x + ${v.c}$ ($x \ge ${v.a}$), find (a) $\lim_{x \to ${v.a}^-} f(x)$ and (b) $\lim_{x \to ${v.a}^+} f(x)$.`,
          parts: [ { label: '(a) left', unit: '', val: v => v.left }, { label: '(b) right', unit: '', val: v => v.right } ],
          hints: [ v => T`Left uses $x^2 + ${v.c}$; right uses $2x + ${v.c}$.`, v => T`Plug $x = ${v.a}$ into each branch.`, v => T`(a) $${v.left}$, (b) $${v.right}$.` ]
        } },
      'S4.3': { level: 1, why: 'apply limit laws directly when limits exist and denominator ≠ 0', type: 'laws',
        ar: T`استخدم قوانين النهايات والتعويض المباشر لحساب النهايات.`,
        practice: {
          gen: R => { const L = R.pick([4, 6, 8, 10]), M = R.pick([2, 3, 4]), K = R.pick([2, 4]); return { L, M, K, ans: (L * M) / K }; },
          text: v => T`Given $\lim_{x\to 1} f(x) = ${v.L}$, $\lim_{x\to 1} g(x) = ${v.M}$, $\lim_{x\to 1} h(x) = ${v.K}$, find $\lim_{x\to 1}\dfrac{f(x)g(x)}{h(x)}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ () => T`Apply product and quotient limit laws.`, v => T`$\dfrac{${v.L} \cdot ${v.M}}{${v.K}}$.`, v => T`Answer: $${N(v.ans)}$.` ]
        } },
      'S4.4': { level: 2, why: 'factor and cancel (x − a), or multiply by the conjugate for √', type: 'zeroOverZero',
        ar: T`احسب النهايات من صورة 0/0 باستخدام التحليل أو الضرب في المرافق.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 5]), b = R.pick([1, 2, 3, 6]), m = b - a; return { a, b, mid: m === 0 ? '' : m > 0 ? `+ ${m}x` : `- ${Math.abs(m)}x`, prod: a * b, ans: a + b }; },
          text: v => T`Evaluate $\lim_{x \to ${v.a}} \dfrac{x^2 ${v.mid} - ${v.prod}}{x - ${v.a}}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ v => T`Direct substitution gives $0/0$. Factor numerator as $(x - ${v.a})(x + ${v.b})$.`, v => T`Cancel $(x - ${v.a})$ to leave $x + ${v.b}$.`, v => T`Plug $x = ${v.a}$: $${v.a} + ${v.b} = ${v.ans}$.` ]
        } },
      'S4.5': { level: 2, why: 'conjugate trick: (√(a² + x) − a)/x → 1/(2a)', type: 'zeroOverZero',
        ar: T`استخدم نظرية الحصر (Squeeze Theorem) لحساب النهاية.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 5]); return { a, a2: a*a, ans: 1 / (2 * a) }; },
          text: v => T`Evaluate $\lim_{x \to 0} \dfrac{\sqrt{${v.a2} + x} - ${v.a}}{x}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ v => T`Multiply numerator and denominator by the conjugate $\sqrt{${v.a2} + x} + ${v.a}$.`, v => T`Numerator simplifies to $(${v.a2} + x) - ${v.a2} = x$; cancel $x$.`, v => T`$\dfrac{1}{\sqrt{${v.a2}} + ${v.a}} = \dfrac{1}{${2*v.a}} = ${N(v.ans)}$.` ]
        } },
      'S4.6': { level: 3, why: 'cancel common factors first — only uncancelled denominator zeros are vertical asymptotes', type: 'squeeze',
        ar: T`أوجد النهايات اللانهائية وخطوط التقارب الرأسية (Vertical Asymptotes).`,
        practice: {
          gen: R => { const h = R.pick([2, 3, 4]), va = R.pick([-5, -3, -2, 5, 6]); if (va === h) return null; return { h, va, lim: 1 / (h - va) }; },
          text: v => T`For $f(x) = \dfrac{x - ${v.h}}{(x - ${v.h})(x ${v.va >= 0 ? '- ' + v.va : '+ ' + Math.abs(v.va)})}$, find (a) $\lim_{x \to ${v.h}} f(x)$ and (b) the $x$-value of the vertical asymptote.`,
          parts: [ { label: '(a) lim', unit: '', val: v => v.lim }, { label: '(b) VA x =', unit: '', val: v => v.va } ],
          hints: [ v => T`Cancel $(x - ${v.h})$ first: $f(x) = 1/(x ${v.va >= 0 ? '- ' + v.va : '+ ' + Math.abs(v.va)})$.`, v => T`At $x = ${v.h}$, there is a hole with limit $1/(${v.h} - (${v.va}))$.`, v => T`(a) $${N(v.lim)}$, (b) VA at $x = ${v.va}$.` ]
        } }
    },
    cards: [
      { type: 'zeroOverZero', attach: 'S4.4', title: 'Handling 0/0: factor or conjugate',
        keywords: [ ['0 / 0', 'indeterminate — simplify first'], ['square root', 'multiply by conjugate'] ],
        givens: [ ['limit', '\\lim_{x\\to 0} \\frac{\\sqrt{16+x}-4}{x}', '', '0/0 form'] ],
        diagram: '',
        choose: { prompt: 'What is the conjugate of √(16 + x) − 4?', correct: 'A',
                  options: [ ['A', '\\sqrt{16 + x} + 4', ''], ['B', '\\sqrt{16 - x} - 4', ''] ],
                  why: 'Flip the sign between the two terms: (A − B)(A + B) = A² − B² removes the square root.' },
        steps: [
          ['Multiply by conjugate / conjugate', '\\frac{(16 + x) - 16}{x(\\sqrt{16 + x} + 4)}'],
          ['Cancel x and substitute x = 0', '\\frac{1}{\\sqrt{16} + 4} = \\frac{1}{8}']
        ] },
      { type: 'squeeze', attach: 'S4.6', title: 'Hole vs. Vertical Asymptote',
        keywords: [ ['cancels out', 'hole (finite limit)'], ['denominator → 0, numerator ≠ 0', 'vertical asymptote'] ],
        givens: [ ['f(x)', '\\frac{x - 5}{x^2 - 25}', '', ''] ],
        diagram: '',
        choose: { prompt: 'Why is x = 5 NOT a vertical asymptote of (x − 5)/(x² − 25)?', correct: 'A',
                  options: [ ['A', '(x − 5) cancels out, leaving limit 1/10 (a hole)', ''], ['B', 'Because 5 is positive', ''] ],
                  why: 'Always factor and cancel first: only uncancelled zeros of the denominator (here x = −5) produce vertical asymptotes.' },
        steps: [
          ['Factor & cancel', '\\frac{x-5}{(x-5)(x+5)} = \\frac{1}{x+5}'],
          ['Check each root', 'x = 5 \\to \\text{hole } (1/10);\\quad x = -5 \\to \\text{VA } (\\pm\\infty)']
        ] }
    ]
  };
})();
