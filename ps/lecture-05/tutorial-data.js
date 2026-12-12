/* Probability & Statistics · Lecture 5 · Section 6 (Random Variables) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));
  const nCr = (n, r) => { let a = 1, b = 1; for (let i = 0; i < r; i++){ a *= (n - i); b *= (i + 1); } return Math.round(a / b); };

  window.TUTORIAL = {
    key: 'ps-l5',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      normC: 'Normalising constant c (∑ f(x) = 1)',
      discCDF: 'Discrete PMF ↔ CDF step function',
      contCDF: 'Continuous PDF ↔ CDF (integrate & differentiate)',
      buildPMF: 'Building a discrete PMF from an experiment'
    },
    q: {
      '3.5': { level: 1, why: 'set the sum of PMF values equal to 1 and solve for c', type: 'normC',
        ar: T`أوجد قيمة الثابت c لكي تصبح كل دالة توزيعًا احتماليًا صحيحًا لمتغير عشوائي منفصل.`,
        practice: {
          gen: R => { const a = R.int(1, 5); const sum = (0+a)+(1+a)+(4+a)+(9+a); return { a, sum, c: 1 / sum }; },
          text: v => T`Find $c$ so that $f(x) = c(x^2 + ${v.a})$ for $x = 0, 1, 2, 3$ is a valid PMF.`,
          parts: [ { label: 'c', unit: '', val: v => v.c } ],
          hints: [ v => T`Sum $x^2 + ${v.a}$ for $x = 0, 1, 2, 3$.`, () => T`Set $c \sum (x^2 + a) = 1$.`, v => T`$${v.sum}c = 1 \implies c = 1/${v.sum} = ${N(v.c)}$.` ]
        } },
      '3.13': { level: 1, why: 'running sum of discrete PMF values to answer CDF inequalities', type: 'discCDF',
        ar: T`بمعلومية جدول التوزيع الاحتمالي f(x)، كوّن دالة التوزيع التراكمي F(x) واحسب الاحتمالات المطلوبة.`,
        practice: {
          gen: R => {
            const p0 = R.step(.2, .45, .05), p1 = R.step(.2, .4, .05), p2 = R.step(.1, .25, .05), p3 = +(1 - p0 - p1 - p2).toFixed(2);
            if (p3 < .05) return null; return { p0, p1, p2, p3, f1: +(p0+p1).toFixed(2), gt1: +(1-p0-p1).toFixed(2) };
          },
          text: v => T`Discrete PMF: $f(0)=${v.p0},\ f(1)=${v.p1},\ f(2)=${v.p2},\ f(3)=${v.p3}$. Find (a) $P(X \le 1.5)$ and (b) $P(X > 1.5)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.f1 }, { label: '(b)', unit: '', val: v => v.gt1 } ],
          hints: [ v => T`$P(X \le 1.5) = f(0) + f(1)$.`, () => T`$P(X > 1.5) = 1 - P(X \le 1.5)$.`, v => T`(a) $${v.f1}$, (b) $${v.gt1}$.` ]
        } },
      '3.12': { level: 1, why: 'read jumps from a step CDF to recover f(t)', type: 'discCDF',
        ar: T`بمعلومية دالة التوزيع التراكمي F(t)، أوجد f(t) واحتمالات الفترات.`,
        practice: {
          gen: R => { const f1 = R.step(.1, .3, .05), f3 = R.step(.15, .35, .05), f5 = R.step(.15, .35, .05), f7 = +(1-f1-f3-f5).toFixed(2); if (f7 < .1) return null; return { f1, f3, f5, f7, F3: +(f1+f3).toFixed(2), gt3: +(f5+f7).toFixed(2) }; },
          text: v => T`A discrete r.v. $T \in \{1,3,5,7\}$ has $F(1)=${v.f1},\ F(3)=${v.F3},\ F(5)=${+(v.F3+v.f5).toFixed(2)},\ F(7)=1$. Find (a) $P(T = 5)$ and (b) $P(T > 3)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.f5 }, { label: '(b)', unit: '', val: v => v.gt3 } ],
          hints: [ v => T`$f(5) = F(5) - F(3)$.`, () => T`$P(T > 3) = 1 - F(3)$.`, v => T`(a) $${v.f5}$, (b) $${v.gt3}$.` ]
        } },
      '3.14': { level: 2, why: 'convert minutes to hours and evaluate continuous CDF 1 − e^(−λx)', type: 'contCDF',
        ar: T`زمن الانتظار بالساعات له دالة تراكمية F(x) = 1 − e^(−8x). أوجد احتمال أن يكون أقل من 12 دقيقة.`,
        practice: {
          gen: R => { const lam = R.pick([4, 5, 6, 8, 10]), mins = R.pick([6, 12, 15, 18, 24]); const hr = mins / 60; return { lam, mins, hr, ans: 1 - Math.exp(-lam * hr) }; },
          text: v => T`Waiting time $X$ (in hours) has CDF $F(x) = 1 - e^{-${v.lam}x}$ for $x > 0$. Find $P(X < ${v.mins}\text{ min})$.`,
          parts: [ { label: 'P', unit: '', val: v => v.ans } ],
          hints: [ v => T`Convert $${v.mins}$ min to hours: $x = ${v.mins}/60 = ${N(v.hr)}$ hr.`, () => T`Evaluate $F(x) = 1 - e^{-\lambda x}$.`, v => T`$1 - e^{-${v.lam}(${N(v.hr)})} = ${N(v.ans)}$.` ]
        } },
      '3.3': { level: 1, why: 'list H − T values for 3 tosses', type: 'buildPMF',
        ar: T`ليكن W عدد الصور مطروحًا منه عدد الكتابات في 3 رميات لعملة. أوجد قيم W.`,
        practice: {
          gen: R => { const n = R.pick([3, 4, 5]); return { n, max: n, min: -n }; },
          text: v => T`A coin is tossed $${v.n}$ times and $W = (\text{heads}) - (\text{tails})$. What are the (a) maximum and (b) minimum possible values of $W$?`,
          parts: [ { label: '(a) max', unit: '', val: v => v.max }, { label: '(b) min', unit: '', val: v => v.min } ],
          hints: [ v => T`All heads gives $+${v.n}$; all tails gives $-${v.n}$.`, () => T`Max $= n$, Min $= -n$.`, v => T`(a) $${v.max}$, (b) $${v.min}$.` ]
        } },
      '3.8': { level: 2, why: 'biased coin probabilities for 3 tosses', type: 'buildPMF',
        ar: T`أوجد التوزيع الاحتمالي لـ W في التمرين 3.3 إذا كان احتمال الصورة ضعف احتمال الكتابة.`,
        practice: {
          gen: R => { const k = R.pick([2, 3, 4]); const pt = 1 / (k + 1), ph = k * pt; return { k, pt, ph, f3: Math.pow(ph, 3), f1: 3 * ph * ph * pt }; },
          text: v => T`In 3 tosses of a biased coin where $P(H) = ${v.k}\,P(T)$, find (a) $P(W = 3)$ (all heads) and (b) $P(W = 1)$ (2 heads, 1 tail).`,
          parts: [ { label: '(a)', unit: '', val: v => v.f3 }, { label: '(b)', unit: '', val: v => v.f1 } ],
          hints: [ v => T`$P(T) = 1/${v.k + 1}$, $P(H) = ${v.k}/${v.k + 1}$.`, () => T`(a) $P(H)^3$; (b) $3 P(H)^2 P(T)$.`, v => T`(a) $${N(v.f3)}$, (b) $${N(v.f1)}$.` ]
        } },
      '3.11': { level: 2, why: 'hypergeometric PMF for selecting r items from defective + good pool', type: 'buildPMF',
        ar: T`شحنة من 7 تلفزيونات بها 2 تالفان، اختير 3 عشوائيًا. أوجد التوزيع الاحتمالي لعدد التالف.`,
        practice: {
          gen: R => { const tot = R.int(7, 10), def = R.pick([2, 3]), g = tot - def; return { tot, def, g, f0: nCr(g, 3)/nCr(tot, 3), f1: (nCr(def, 1)*nCr(g, 2))/nCr(tot, 3) }; },
          text: v => T`A batch of $${v.tot}$ TVs has $${v.def}$ defective. If 3 are chosen at random, find (a) $f(0)$ and (b) $f(1)$ for the number of defectives.`,
          parts: [ { label: '(a) f(0)', unit: '', val: v => v.f0 }, { label: '(b) f(1)', unit: '', val: v => v.f1 } ],
          hints: [ v => T`Total ways $\binom{${v.tot}}{3}$.`, () => T`$f(x) = \binom{d}{x}\binom{N-d}{3-x}/\binom{N}{3}$.`, v => T`(a) $${N(v.f0)}$, (b) $${N(v.f1)}$.` ]
        } },
      '3.30': { level: 3, why: 'integrate polynomial PDF to find k, then integrate sub-interval and |X| > a', type: 'contCDF',
        ar: T`دالة الكثافة f(x) = k(3 − x²) على [−1, 1]. أوجد (a) قيمة k، (b) P(X < 1/2)، (c) P(|X| > 0.8).`,
        practice: {
          gen: R => {
            const a = R.pick([2, 3, 4]), b = R.pick([.6, .7, .8]);
            const area = 2 * a - 2 / 3, k = 1 / area;
            const F = x => k * (a * x - Math.pow(x, 3) / 3);
            return { a, b, k, pb: F(.5) - F(-1), pc: 2 * (F(1) - F(b)) };
          },
          text: v => T`PDF $f(x) = k(${v.a} - x^2)$ on $[-1, 1]$. Find (a) $k$, (b) $P(X < 0.5)$, and (c) $P(|X| > ${v.b})$.`,
          parts: [ { label: '(a) k', unit: '', val: v => v.k }, { label: '(b)', unit: '', val: v => v.pb }, { label: '(c)', unit: '', val: v => v.pc } ],
          hints: [ v => T`$\int_{-1}^{1} (${v.a} - x^2)\,dx = ${N(1/v.k)}$.`, () => T`$k = 1 / \text{area}$; for $|X| > b$, double the tail $\int_b^1 f(x)\,dx$.`, v => T`(a) $k = ${N(v.k)}$, (b) $${N(v.pb)}$, (c) $${N(v.pc)}$.` ]
        } },
      '3.29': { level: 2, why: 'improper integral of power-law PDF p x^(−p−1) on x > 1', type: 'contCDF',
        ar: T`دالة الكثافة f(x) = 3x^(−4) للقيم x > 1. تحقق من صحتها وأوجد F(x) و P(X > 4).`,
        practice: {
          gen: R => { const p = R.pick([2, 3, 4]), a = R.pick([2, 3, 4, 5]); return { p, a, ans: Math.pow(a, -p) }; },
          text: v => T`PDF $f(x) = ${v.p}x^{-${v.p + 1}}$ for $x > 1$. Find $P(X > ${v.a})$.`,
          parts: [ { label: 'P(X > a)', unit: '', val: v => v.ans } ],
          hints: [ v => T`$F(x) = 1 - x^{-${v.p}}$.`, () => T`$P(X > a) = 1 - F(a) = a^{-p}$.`, v => T`$${v.a}^{-${v.p}} = ${N(v.ans)}$.` ]
        } },
      '3.22': { level: 2, why: 'hypergeometric PMF for spades in 3 cards drawn without replacement', type: 'buildPMF',
        ar: T`سُحبت 3 أوراق بدون إرجاع من 52 ورقة. أوجد التوزيع الاحتمالي لعدد أوراق البستوني (spades).`,
        practice: {
          gen: R => { const k = R.pick([0, 1, 2, 3]); return { k, ans: (nCr(13, k) * nCr(39, 3 - k)) / nCr(52, 3) }; },
          text: v => T`Three cards are drawn without replacement from a 52-card deck. Find $P(\text{exactly } ${v.k}\text{ spades})$.`,
          parts: [ { label: 'P', unit: '', val: v => v.ans } ],
          hints: [ v => T`13 spades, 39 non-spades.`, () => T`Use $\binom{13}{k}\binom{39}{3-k}/\binom{52}{3}$.`, v => T`$P = ${N(v.ans)}$.` ]
        } },
      '3.25': { level: 2, why: 'hypergeometric PMF for total value of 3 coins', type: 'buildPMF',
        ar: T`صندوق به 4 عملات فئة 10 سنت وعملتان فئة 5 سنت، سُحبت 3 عملات بدون إرجاع. أوجد التوزيع الاحتمالي لمجموع قيمتها.`,
        practice: {
          gen: R => { const d = R.pick([3, 4, 5]), nk = 2, tot = d + nk; return { d, nk, tot, f25: (nCr(nk, 1)*nCr(d, 2))/nCr(tot, 3) }; },
          text: v => T`A box has $${v.d}$ dimes (10¢) and 2 nickels (5¢). Three coins are drawn without replacement. Find $P(\text{total} = 25\text{¢})$ (1 nickel, 2 dimes).`,
          parts: [ { label: 'f(25)', unit: '', val: v => v.f25 } ],
          hints: [ v => T`25¢ requires 1 nickel and 2 dimes.`, () => T`$\binom{2}{1}\binom{d}{2}/\binom{d+2}{3}$.`, v => T`$f(25) = ${N(v.f25)}$.` ]
        } }
    },
    cards: [
      { type: 'contCDF', attach: '3.30', title: 'Continuous PDF: find k, then integrate',
        keywords: [ ['valid density function', '\\int_{-1}^{1} f(x)\\,dx = 1'], ['P(|X| > 0.8)', 'P(X < -0.8) + P(X > 0.8)'] ],
        givens: [ ['f(x)', 'k(3 - x^2)', '', 'on [−1, 1]'], ['k', '?', '', ''] ],
        diagram: '',
        choose: { prompt: 'How do you find k for a continuous PDF?', correct: 'A',
                  options: [ ['A', '\\int_{-1}^{1} k(3 - x^2)\\,dx = 1', ''], ['B', 'f(-1) + f(0) + f(1) = 1', ''] ],
                  why: 'Continuous r.v.s use an integral (area under the curve = 1), not a discrete sum.' },
        solve: [ '$k[3x - x^3/3]_{-1}^{1} = \\tfrac{16}{3}k = 1 \\implies k = \\tfrac{3}{16}$', '$P(X < 1/2) = 99/128$; $P(|X| > 0.8) = 0.164$' ],
        check: [ 'k > 0 and all probabilities in [0, 1] ✓' ] },
      { type: 'discCDF', attach: '3.12', title: 'Recovering a PMF from a step CDF',
        keywords: [ ['step CDF F(t)', '\\text{jumps at } 1, 3, 5, 7'], ['f(t_i)', 'F(t_i) - F(t_{i-1})'] ],
        givens: [ ['F(1), F(3), F(5), F(7)', '1/4, 1/2, 3/4, 1', '', ''] ],
        diagram: '',
        choose: { prompt: 'How do you get f(5) from F(t)?', correct: 'B',
                  options: [ ['A', 'F(5) = 3/4', ''], ['B', 'F(5) - F(3) = 3/4 - 1/2 = 1/4', ''] ],
                  why: 'F(5) is cumulative P(T ≤ 5); subtracting F(3) isolates the single jump at T = 5.' },
        solve: [ '$f(1) = f(3) = f(5) = f(7) = 1/4$', '$P(T > 3) = 1 - F(3) = 1/2$' ],
        check: [ 'Sum of jumps = 1 ✓' ] }
    ]
  };
})();
