/* Calculus 1 · Lecture 9 · Section 9 (Symmetry, Graphing & L'Hôpital's Rule) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l9',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      asymp: 'Horizontal & slant asymptotes (long division)',
      lhop: 'L\'Hôpital\'s Rule for 0/0 and ∞/∞',
      mvt: 'Mean Value Theorem & indeterminate forms'
    },
    q: {
      'S9.1': { level: 1, why: 'equal degrees → HA y = a/b; denominator zeros → VA', type: 'asymp',
        ar: T`ارسم منحنى الدالة الكسرية باستخدام الخطوات التسع (المجال، التماثل، المشتقات، خطوط التقارب).`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 6]), r = R.pick([1, 2, 3]); return { a, r, r2: r*r }; },
          text: v => T`For $f(x) = \dfrac{${v.a}x^2}{x^2 - ${v.r2}}$, find (a) the horizontal asymptote $y = L$ and (b) the positive vertical asymptote $x = c$.`,
          parts: [ { label: '(a) y =', unit: '', val: v => v.a }, { label: '(b) x =', unit: '', val: v => v.r } ],
          hints: [ v => T`Equal degrees ⇒ HA $y = ${v.a}/1$.`, v => T`Denominator $x^2 - ${v.r2} = 0 \implies x = \pm ${v.r}$.`, v => T`(a) $y = ${v.a}$, (b) $x = ${v.r}$.` ]
        } },
      'S9.2': { level: 1, why: 'solve f\'(x) = x² − k² = 0 for the positive local min x = k', type: 'asymp',
        ar: T`ارسم الدالة التكعيبية وحدد القيم القصوى المحلية ونقطة الانقلاب.`,
        practice: {
          gen: R => { const k = R.pick([3, 4, 5, 6, 10]); return { k, k2: k*k }; },
          text: v => T`For $f(x) = \dfrac{x^3}{3} - ${v.k2}x$, find the positive $x$-value where $f$ has a local minimum.`,
          parts: [ { label: 'x', unit: '', val: v => v.k } ],
          hints: [ v => T`$f'(x) = x^2 - ${v.k2} = 0 \implies x = \pm ${v.k}$.`, v => T`$f''(${v.k}) = 2(${v.k}) > 0 \implies$ local min at $x = ${v.k}$.`, v => T`$x = ${v.k}$.` ]
        } },
      'S9.3': { level: 2, why: 'long division x² / (x + k) = (x − k) + k²/(x + k) gives slant asymptote y = x − k', type: 'asymp',
        ar: T`أوجد خط التقارب المائل (Slant Asymptote) باستخدام القسمة المطولة.`,
        practice: {
          gen: R => { const k = R.pick([1, 2, 3, 4]); return { k, b: -k }; },
          text: v => T`The slant asymptote of $f(x) = \dfrac{x^2}{x + ${v.k}}$ has the form $y = x + b$. Find $b$.`,
          parts: [ { label: 'b', unit: '', val: v => v.b } ],
          hints: [ v => T`Divide $x^2$ by $(x + ${v.k})$ using polynomial long division.`, v => T`$x^2 = (x + ${v.k})(x - ${v.k}) + ${v.k*v.k}$.`, v => T`Slant asymptote is $y = x - ${v.k}$, so $b = ${v.b}$.` ]
        } },
      'S9.4': { level: 2, why: 'solve f\'(c) = (f(b) − f(a))/(b − a) and keep only c ∈ (a, b)', type: 'mvt',
        ar: T`تحقق من شروط نظرية القيمة المتوسطة وأوجد قيمة c داخل الفترة.`,
        practice: {
          gen: R => { const b = R.pick([2, 3, 4]); return { b, c: b / Math.sqrt(3) }; },
          text: v => T`For $f(x) = x^3 - x$ on $[0, ${v.b}]$, find the value $c \in (0, ${v.b})$ guaranteed by the Mean Value Theorem.`,
          parts: [ { label: 'c', unit: '', val: v => v.c } ],
          hints: [ v => T`Secant slope $= (f(${v.b}) - f(0))/${v.b} = ${v.b*v.b - 1}$.`, v => T`Solve $3c^2 - 1 = ${v.b*v.b - 1} \implies 3c^2 = ${v.b*v.b}$.`, v => T`$c = ${v.b}/\sqrt{3} \approx ${N(v.c)}$.` ]
        } },
      'S9.5': { level: 2, why: 'apply L\'Hôpital\'s Rule: differentiate top and bottom separately', type: 'lhop',
        ar: T`احسب النهايات باستخدام قاعدة لوبيتال (L'Hôpital's Rule).`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 5, 6]), b = R.pick([1, 2, 3]); return { a, b, ans: a - b }; },
          text: v => T`Use L'Hôpital's Rule to evaluate $\lim_{x \to 0} \dfrac{${v.a}x - \sin(${v.b}x)}{x}$.`,
          parts: [ { label: 'limit', unit: '', val: v => v.ans } ],
          hints: [ () => T`Direct substitution gives $0/0$.`, v => T`Differentiate top and bottom: $\dfrac{${v.a} - ${v.b}\cos(${v.b}x)}{1}$.`, v => T`Plug $x = 0$: $${v.a} - ${v.b}(1) = ${v.ans}$.` ]
        } }
    },
    cards: [
      { type: 'asymp', attach: 'S9.3', title: 'Finding a slant asymptote',
        keywords: [ ['deg(N) = deg(D) + 1', 'y = mx + c'], ['long division', '\\text{quotient} = \\text{slant}'] ],
        givens: [ ['f(x)', '\\frac{x^2}{x + 1}', '', 'deg 2 / deg 1'] ],
        diagram: '',
        choose: { prompt: 'After dividing x² by (x + 1) to get (x − 1) + 1/(x + 1), what is the slant asymptote?', correct: 'A',
                  options: [ ['A', 'y = x - 1', ''], ['B', 'y = x + 1', ''] ],
                  why: 'As x → ±∞, the remainder 1/(x + 1) → 0, leaving the linear quotient y = x − 1.' },
        steps: [
          ['Divide x² by (x + 1)', '\\frac{x^2}{x+1} = (x - 1) + \\frac{1}{x+1}'],
          ['Drop the remainder → 0', '\\text{Slant asymptote: } y = x - 1']
        ] },
      { type: 'lhop', attach: 'S9.5', title: 'L\'Hôpital\'s Rule: check 0/0 before each step',
        keywords: [ ['0/0 or ∞/∞', '\\lim f/g = \\lim f\'/g\''], ['NOT quotient rule', '\\text{diff top, bottom separately}'] ],
        givens: [ ['limit', '\\lim_{x\\to 0}\\frac{x - \\sin x}{x^3}', '', '0/0 form'] ],
        diagram: '',
        choose: { prompt: 'When applying L\'Hôpital\'s Rule to f(x)/g(x), which formula do you use?', correct: 'B',
                  options: [ ['A', '\\dfrac{f\'g - fg\'}{g^2}', ''], ['B', '\\dfrac{f\'(x)}{g\'(x)}', ''] ],
                  why: 'L\'Hôpital\'s Rule differentiates numerator and denominator separately: f\'(x)/g\'(x) — never the quotient rule!' },
        steps: [
          ['1st L.H. (0/0)', '\\lim_{x\\to 0}\\frac{1 - \\cos x}{3x^2}'],
          ['2nd L.H. (0/0)', '\\lim_{x\\to 0}\\frac{\\sin x}{6x}'],
          ['3rd L.H. (0/0)', '\\lim_{x\\to 0}\\frac{\\cos x}{6} = \\frac{1}{6}']
        ] }
    ]
  };
})();
