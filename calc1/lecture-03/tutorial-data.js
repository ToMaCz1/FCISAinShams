/* Calculus 1 · Lecture 3 · Section 3 (Trigonometric & Inverse Trig) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'calc1-l3',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      trigVal: 'Special angles, periods & undefined points',
      invFn: 'One-to-one & algebraic inverse f⁻¹(x)',
      invTrig: 'Inverse trig principal values & right triangles'
    },
    q: {
      'S3.1': { level: 1, why: 'read horizontal shift inside parentheses and vertical shift outside', type: 'trigVal',
        ar: T`استخدم الإزاحة والتمدد والانعكاس لتحويل رسم الدالة f(x) = x² إلى g(x).`,
        practice: {
          gen: R => { const b = R.pick([2, 3, 4]), d = R.pick([-3, -2, 2, 3]); return { b, d }; },
          text: v => T`For $g(x) = (x - ${v.b})^2 ${v.d >= 0 ? '+ ' + v.d : '- ' + Math.abs(v.d)}$, what are the coordinates $(x_0, y_0)$ of its vertex?`,
          parts: [ { label: 'x₀', unit: '', val: v => v.b }, { label: 'y₀', unit: '', val: v => v.d } ],
          hints: [ () => T`$x - b$ shifts right by $b$; $+ d$ shifts up by $d$.`, v => T`Vertex moves from $(0, 0)$ to $(${v.b}, ${v.d})$.`, v => T`$x_0 = ${v.b}$, $y_0 = ${v.d}$.` ]
        } },
      'S3.2': { level: 1, why: 'sec(kx) = 1/cos(kx) is undefined where kx = π/2', type: 'trigVal',
        ar: T`أوجد المجال والمدى والدورة للدوال المثلثية، وقيم x التي تكون عندها sec(x/2) غير معرفة.`,
        practice: {
          gen: R => { const k = R.pick([2, 3, 4]); return { k, deg: 90 * k }; },
          text: v => T`What is the smallest positive angle (in degrees) where $f(x) = \sec(x / ${v.k})$ is undefined?`,
          parts: [ { label: 'x', unit: '°', val: v => v.deg } ],
          hints: [ v => T`$\sec(x/${v.k}) = 1/\cos(x/${v.k})$ is undefined when $\cos(x/${v.k}) = 0$.`, v => T`Set $x/${v.k} = 90^\circ$.`, v => T`$x = ${v.deg}^\circ$.` ]
        } },
      'S3.3': { level: 2, why: 'solve y = a − b x for x, then swap x and y', type: 'invFn',
        ar: T`أوجد الدالة العكسية f⁻¹(x) وتحقق من f(f⁻¹(x)) = x.`,
        practice: {
          gen: R => { const a = R.int(4, 10), b = R.pick([2, 4, 5]), x0 = R.pick([2, 6, 10]); return { a, b, x0, val: (a - x0) / b }; },
          text: v => T`Let $f(x) = ${v.a} - ${v.b}x$. Find $f^{-1}(${v.x0})$.`,
          parts: [ { label: 'f⁻¹', unit: '', val: v => v.val } ],
          hints: [ v => T`Solve $y = ${v.a} - ${v.b}x$ for $x$: $f^{-1}(x) = (${v.a} - x)/${v.b}$.`, v => T`Plug $x = ${v.x0}$.`, v => T`$f^{-1}(${v.x0}) = (${v.a} - ${v.x0})/${v.b} = ${N(v.val)}$.` ]
        } },
      'S3.4': { level: 1, why: 'evaluate sin⁻¹ and cos⁻¹ in degrees within their principal ranges', type: 'invTrig',
        ar: T`احسب قيمة x بدون آلة حاسبة باستخدام الدوال المثلثية العكسية.`,
        practice: {
          gen: R => R.pick([
            { expr: '\\sin^{-1}(1/2)', deg: 30 }, { expr: '\\sin^{-1}(\\sqrt{3}/2)', deg: 60 },
            { expr: '\\cos^{-1}(1/2)', deg: 60 }, { expr: '\\cos^{-1}(-1/2)', deg: 120 },
            { expr: '\\sin^{-1}(-1/2)', deg: -30 }
          ]),
          text: v => T`Evaluate $${v.expr}$ in degrees (within its principal range).`,
          parts: [ { label: 'angle', unit: '°', val: v => v.deg } ],
          hints: [ () => T`Remember: $\sin^{-1} \in [-90^\circ, 90^\circ]$ and $\cos^{-1} \in [0^\circ, 180^\circ]$.`, () => T`Match the special angle on the unit circle.`, v => T`Answer: $${v.deg}^\circ$.` ]
        } },
      'S3.5': { level: 2, why: 'evaluate tan⁻¹ and sec⁻¹ using principal ranges', type: 'invTrig',
        ar: T`احسب قيم الدوال المثلثية العكسية tan⁻¹ و sec⁻¹ و csc⁻¹.`,
        practice: {
          gen: R => R.pick([
            { expr: '\\tan^{-1}(1)', deg: 45 }, { expr: '\\tan^{-1}(-1)', deg: -45 },
            { expr: '\\tan^{-1}(\\sqrt{3})', deg: 60 }, { expr: '\\sec^{-1}(2)', deg: 60 },
            { expr: '\\sec^{-1}(-2)', deg: 120 }
          ]),
          text: v => T`Evaluate $${v.expr}$ in degrees (within its principal range).`,
          parts: [ { label: 'angle', unit: '°', val: v => v.deg } ],
          hints: [ () => T`$\tan^{-1} \in (-90^\circ, 90^\circ)$; $\sec^{-1} \in [0^\circ, 180^\circ] \setminus \{90^\circ\}$.`, () => T`Convert $\sec \theta = a \iff \cos \theta = 1/a$.`, v => T`Answer: $${v.deg}^\circ$.` ]
        } },
      'S3.6': { level: 3, why: 'draw a right triangle for θ = sin⁻¹(a/b) and use Pythagoras', type: 'invTrig',
        ar: T`ارسم مثلثًا قائم الزاوية لتبسيط الدوال المثلثية العكسية.`,
        practice: {
          gen: R => { const [opp, adj, hyp] = R.pick([[3,4,5],[5,12,13],[8,15,17]]); return { opp, adj, hyp, ans: adj / hyp }; },
          text: v => T`Use a right triangle to evaluate $\cos\!\left(\sin^{-1}\!\left(\dfrac{${v.opp}}{${v.hyp}}\right)\right)$.`,
          parts: [ { label: 'cos θ', unit: '', val: v => v.ans } ],
          hints: [ v => T`Set $\sin\theta = ${v.opp}/${v.hyp}$: opp $= ${v.opp}$, hyp $= ${v.hyp}$.`, v => T`By Pythagoras, adj $= \sqrt{${v.hyp}^2 - ${v.opp}^2} = ${v.adj}$.`, v => T`$\cos\theta = ${v.adj}/${v.hyp} = ${N(v.ans)}$.` ]
        } }
    },
    cards: [
      { type: 'invTrig', attach: 'S3.6', title: 'Right-triangle method for trig(trig⁻¹)',
        keywords: [ ['cos(sin⁻¹ x)', '\\text{let } \\theta = \\sin^{-1} x'], ['Pythagoras', '\\text{adj} = \\sqrt{\\text{hyp}^2 - \\text{opp}^2}'] ],
        givens: [ ['\\sin\\theta', 'x / 1', '', 'opp = x, hyp = 1'], ['\\cos\\theta', '?', '', 'adj / hyp'] ],
        diagram: '',
        choose: { prompt: 'For θ = sin⁻¹(x/2), what is the adjacent side?', correct: 'A',
                  options: [ ['A', '\\sqrt{4 - x^2}', ''], ['B', '\\sqrt{4 + x^2}', ''] ],
                  why: 'hyp = 2 and opp = x, so adj = √(2² − x²) = √(4 − x²).' },
        steps: [
          ['Name the angle θ', '\\theta = \\cos^{-1}(x/2) \\implies \\cos\\theta = x/2'],
          ['Find the missing side', '\\text{opp} = \\sqrt{2^2 - x^2} = \\sqrt{4 - x^2}'],
          ['Read off the outer trig', '\\sin\\theta = \\frac{\\sqrt{4 - x^2}}{2}']
        ] },
      { type: 'invFn', attach: 'S3.3', title: 'Finding & checking f⁻¹(x)',
        keywords: [ ['inverse', 'f(f^{-1}(x)) = x'], ['domain of f⁻¹', '\\text{equals Range of } f'] ],
        givens: [ ['f(x)', '\\sqrt{x + 2}', '', 'D = [-2, ∞), R = [0, ∞)'], ['f^{-1}(x)', '?', '', ''] ],
        diagram: '',
        choose: { prompt: 'Why must we restrict f⁻¹(x) = x² − 2 to x ≥ 0?', correct: 'A',
                  options: [ ['A', 'Domain of f⁻¹ = Range of f = [0, ∞)', ''], ['B', 'Because x² − 2 is negative for x < 0', ''] ],
                  why: 'The domain of f⁻¹ is always the range of the original function f, which is [0, ∞) for √(x + 2).' },
        steps: [
          ['Solve y = √(x + 2) for x', 'y^2 = x + 2 \\implies x = y^2 - 2'],
          ['Swap x and y + restrict', 'f^{-1}(x) = x^2 - 2,\\quad x \\ge 0']
        ] }
    ]
  };
})();
