/* Probability & Statistics · Lecture 7 · Section 8 (Discrete Distributions) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));
  const fact = m => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
  const nCr = (n, r) => fact(n) / (fact(r) * fact(n - r));
  const binom = (x, n, p) => nCr(n, x) * Math.pow(p, x) * Math.pow(1 - p, n - x);
  const pois = (x, lam) => Math.exp(-lam) * Math.pow(lam, x) / fact(x);
  const binomLE = (k, n, p) => { let s = 0; for (let i = 0; i <= k; i++) s += binom(i, n, p); return s; };
  const poisLE = (k, lam) => { let s = 0; for (let i = 0; i <= k; i++) s += pois(i, lam); return s; };

  window.TUTORIAL = {
    key: 'ps-l7',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      binomExact: 'Binomial exact & tail probabilities b(x; n, p)',
      binomWrap: 'Binomial with complement or two-layer trials',
      poisFixed: 'Poisson fixed interval e^(−λ) λ^x / x!',
      poisProc: 'Poisson process: scale rate λt first'
    },
    q: {
      '5.4': { level: 1, why: 'direct Binomial PMF and complement for at most k', type: 'binomExact',
        ar: T`75% من السرقات سببها الحاجة للمال. من بين 5 حالات، أوجد احتمال أن تكون (a) حالتان بالضبط، (b) 3 حالات على الأكثر.`,
        practice: {
          gen: R => { const n = R.pick([5, 6]), p = R.pick([.6, .7, .75, .8]), k = 2; return { n, p, k, pa: binom(k, n, p), pb: binomLE(n - 2, n, p) }; },
          text: v => T`In a Binomial experiment with $n = ${v.n}$ and $p = ${v.p}$, find (a) $P(X = 2)$ and (b) $P(X \le ${v.n - 2})$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`$b(x; n, p) = \binom{n}{x}p^x(1-p)^{n-x}$.`, v => T`For (b), $1 - [P(X=${v.n-1}) + P(X=${v.n})]$ is faster.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.5': { level: 2, why: 'Binomial tails and testing whether an outcome is rare', type: 'binomExact',
        ar: T`30% من أعطال الأنابيب بسبب خطأ المشغّل (n = 20). أوجد (a) P(X ≥ 10)، (b) P(X ≤ 4)، (c) هل 5 أعطال معقولة؟`,
        practice: {
          gen: R => { const n = R.pick([8, 10]), p = R.pick([.25, .3, .35]); return { n, p, pa: binom(3, n, p), pb: binomLE(2, n, p) }; },
          text: v => T`If $p = ${v.p}$ of failures are due to operator error in $n = ${v.n}$ cases, find (a) $P(X = 3)$ and (b) $P(X \le 2)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ () => T`Use $b(x; n, p) = \binom{n}{x}p^x q^{n-x}$.`, () => T`$P(X \le 2) = P(0) + P(1) + P(2)$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.6': { level: 1, why: 'symmetric Binomial with p = 0.5 over a range', type: 'binomExact',
        ar: T`نصف الشركات تمنح 4 أسابيع إجازة. من بين 6 شركات، أوجد احتمال أن يكون العدد (a) من 2 إلى 5، (b) أقل من 3.`,
        practice: {
          gen: R => { const n = R.pick([5, 6, 7]); return { n, pa: binomLE(n - 1, n, .5) - binomLE(1, n, .5), pb: binomLE(2, n, .5) }; },
          text: v => T`Half of companies ($p = 0.5$) offer 4 weeks' vacation. Among $n = ${v.n}$ companies, find (a) $P(2 \le X \le ${v.n - 1})$ and (b) $P(X < 3)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`With $p = q = 0.5$, every term has $(0.5)^{${v.n}}$.`, () => T`$P(X < 3) = P(0) + P(1) + P(2)$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.7': { level: 2, why: 'sum Binomial terms strictly below n/2', type: 'binomExact',
        ar: T`70% من مرضى سرطان الرئة مدخنون شرهون. أوجد احتمال أن يكون أقل من النصف مدخنين شرهين من بين 10 مرضى ومن بين 20 مريضًا.`,
        practice: {
          gen: R => { const n = R.pick([6, 8]), p = R.pick([.65, .7, .75]), half = n / 2; return { n, p, half, ans: binomLE(half - 1, n, p) }; },
          text: v => T`If $p = ${v.p}$ of patients are chain smokers, find the probability that fewer than half ($X < ${v.half}$) among $n = ${v.n}$ patients are chain smokers.`,
          parts: [ { label: 'P', unit: '', val: v => v.ans } ],
          hints: [ v => T`Fewer than half means $X \le ${v.half - 1}$.`, v => T`Sum $\binom{n}{x}p^x(1-p)^{n-x}$ from $x = 0$ to ${v.half - 1}$.`, v => T`$P(X < ${v.half}) = ${N(v.ans)}$.` ]
        } },
      '5.15': { level: 2, why: 'watch which event is "success": protected vs. contracting the disease', type: 'binomWrap',
        ar: T`60% من الفئران المحقونة بالمصل محمية من المرض. إذا حُقن 5 فئران، أوجد احتمال أن يصاب (a) لا أحد، (b) أقل من 2، (c) أكثر من 3.`,
        practice: {
          gen: R => { const prot = R.pick([.6, .7, .8]), p = +(1 - prot).toFixed(2), n = 5; return { prot, p, n, pa: binom(0, n, p), pb: binomLE(1, n, p) }; },
          text: v => T`${Math.round(v.prot*100)}% of mice are <b>protected</b> from a disease. Among 5 mice, find the probability that (a) none and (b) fewer than 2 <b>contract</b> the disease.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`Contracting the disease has $p = 1 - ${v.prot} = ${v.p}$!`, () => T`(a) $P(X=0) = q^5$; (b) $P(0) + P(1)$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.56': { level: 1, why: 'standard Poisson PMF and complement for at least 2', type: 'poisFixed',
        ar: T`تحدث 3 حوادث مرورية شهريًا في المتوسط. أوجد احتمال حدوث (a) 5 حوادث، (b) أقل من 3، (c) حادثتين على الأقل.`,
        practice: {
          gen: R => { const lam = R.pick([2, 3, 4, 5]), k = lam + 2; return { lam, k, pa: pois(k, lam), pb: 1 - poisLE(1, lam) }; },
          text: v => T`Traffic accidents average $\lambda = ${v.lam}$ per month. Find (a) $P(X = ${v.k})$ and (b) $P(X \ge 2)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`$P(X = x) = e^{-${v.lam}} ${v.lam}^x / x!$.`, () => T`$P(X \ge 2) = 1 - [P(0) + P(1)]$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.57': { level: 1, why: 'Poisson P(X ≥ k) via 1 − P(X ≤ k − 1) and P(X = 0) = e^(−λ)', type: 'poisFixed',
        ar: T`مؤلف يرتكب خطأين في الصفحة بالمتوسط. أوجد احتمال أن يرتكب في الصفحة التالية (a) 4 أخطاء فأكثر، (b) لا أخطاء.`,
        practice: {
          gen: R => { const lam = R.pick([1.5, 2, 2.5, 3]); return { lam, pa: 1 - poisLE(3, lam), pb: Math.exp(-lam) }; },
          text: v => T`An author averages $\lambda = ${v.lam}$ typos per page. Find (a) $P(X \ge 4)$ and (b) $P(X = 0)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ () => T`$P(X \ge 4) = 1 - [P(0)+P(1)+P(2)+P(3)]$.`, () => T`$P(X = 0) = e^{-\lambda}$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.58': { level: 1, why: 'sum consecutive Poisson probabilities', type: 'poisFixed',
        ar: T`تُضرب منطقة بـ 6 أعاصير سنويًا في المتوسط. أوجد احتمال حدوث (a) أقل من 4 أعاصير، (b) من 6 إلى 8 أعاصير.`,
        practice: {
          gen: R => { const lam = R.pick([4, 5, 6]); return { lam, pa: poisLE(2, lam), pb: pois(lam, lam) + pois(lam + 1, lam) }; },
          text: v => T`A region averages $\lambda = ${v.lam}$ hurricanes per year. Find (a) $P(X < 3)$ and (b) $P(${v.lam} \le X \le ${v.lam + 1})$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ () => T`$P(X < 3) = P(0) + P(1) + P(2)$.`, v => T`For (b), add $P(X=${v.lam})$ and $P(X=${v.lam+1})$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.60': { level: 3, why: 'combine Poisson for one acre with Binomial across multiple independent acres', type: 'binomWrap',
        ar: T`متوسط فئران الحقل 12 لكل فدان. أوجد احتمال وجود أقل من 7 فئران (a) في فدان واحد، (b) في فدانين من أصل 3 أفدنة.`,
        practice: {
          gen: R => { const lam = R.pick([4, 5, 6]), p = poisLE(2, lam); return { lam, p, pb: binom(2, 3, p) }; },
          text: v => T`Mice average $\lambda = ${v.lam}$ per acre. Find the probability of $\le 2$ mice (a) on one acre, and (b) on exactly 2 of the next 3 acres.`,
          parts: [ { label: '(a)', unit: '', val: v => v.p }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`Part (a) is Poisson: $p = P(X \le 2)$ with $\lambda = ${v.lam}$.`, () => T`Part (b) is Binomial($n = 3$, $p$ from part a): $\binom{3}{2}p^2(1-p)$.`, v => T`(a) $${N(v.p)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.61': { level: 2, why: 'scale λ = n p for rare events over a large sample', type: 'poisProc',
        ar: T`شخص واحد من كل 1000 يرتكب خطأ في الإقرار الضريبي. إذا فُحص 10000 إقرار، أوجد احتمال وجود 6 أو 7 أو 8 أخطاء.`,
        practice: {
          gen: R => { const lam = R.pick([5, 6, 8, 10]), n = lam * 1000; return { lam, n, ans: pois(lam - 1, lam) + pois(lam, lam) }; },
          text: v => T`1 in 1000 returns has an error. If $${v.n}$ returns are checked, find $P(X = ${v.lam - 1}\text{ or }${v.lam})$.`,
          parts: [ { label: 'P', unit: '', val: v => v.ans } ],
          hints: [ v => T`Scale the mean: $\lambda = ${v.n}/1000 = ${v.lam}$.`, () => T`Add $P(X = \lambda - 1) + P(X = \lambda)$.`, v => T`$P = ${N(v.ans)}$.` ]
        } },
      '5.66': { level: 2, why: 'Poisson process: multiply rate by interval length t', type: 'poisProc',
        ar: T`وصول الطائرات يتبع عملية بواسون بمعدل μ = 6t في الساعة. أوجد (a) 4 طائرات في ساعة، (b) 4 فأكثر في ساعة، (c) 5 فأكثر في 12 ساعة.`,
        practice: {
          gen: R => { const rate = R.pick([4, 5, 6]), t = R.pick([2, 3]), mu = rate * t; return { rate, t, mu, pa: pois(rate, rate), pb: 1 - poisLE(2, mu) }; },
          text: v => T`Aircraft arrive at $\lambda = ${v.rate}$ per hour. Find (a) $P(X = ${v.rate})$ in 1 hr, and (b) $P(X \ge 3)$ in $${v.t}$ hr.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`For (b), scale the parameter: $\lambda t = ${v.rate} \times ${v.t} = ${v.mu}$.`, () => T`$P(X \ge 3) = 1 - [P(0) + P(1) + P(2)]$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '5.67': { level: 1, why: 'scale Poisson rate to 2-hour window and read mean λt', type: 'poisProc',
        ar: T`وصول العملاء يتبع بواسون بمعدل λ = 7 في الساعة. أوجد (a) احتمال أكثر من 4 عملاء في ساعتين، (b) المتوسط في ساعتين.`,
        practice: {
          gen: R => { const rate = R.pick([3, 4, 5, 6]), t = R.pick([2, 3]), mu = rate * t; return { rate, t, mu, pa: 1 - poisLE(2, mu) }; },
          text: v => T`Customers arrive at $\lambda = ${v.rate}$ per hour. In a $${v.t}$-hour window, find (a) $P(X > 2)$ and (b) the mean number of arrivals.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b) mean', unit: '', val: v => v.mu } ],
          hints: [ v => T`Mean for $${v.t}$ hours is $\lambda t = ${v.rate} \times ${v.t} = ${v.mu}$.`, () => T`$P(X > 2) = 1 - [P(0) + P(1) + P(2)]$.`, v => T`(a) $${N(v.pa)}$, (b) $${v.mu}$.` ]
        } }
    },
    cards: [
      { type: 'binomWrap', attach: '5.15', title: 'Watch the definition of "success" p',
        keywords: [ ['60% protected', 'q = 0.6'], ['contract the disease', 'p = 1 - 0.6 = 0.4'] ],
        givens: [ ['n', '5', '', 'mice'], ['p', '0.4', '', 'P(contract disease)'] ],
        diagram: '',
        choose: { prompt: 'If 60% are protected and X counts mice that CONTRACT the disease, what is p?', correct: 'B',
                  options: [ ['A', 'p = 0.6', ''], ['B', 'p = 0.4', ''] ],
                  why: '"Success" is whatever X counts — here contracting the disease, which has probability 1 − 0.6 = 0.4.' },
        steps: [
          ['Set p = P(contract) = 0.4', 'q = 0.6,\\quad n = 5'],
          ['None contracts: X = 0', 'P(X=0) = (0.6)^5 = 0.0778'],
          ['Fewer than 2: X = 0 or 1', '0.0778 + 5(0.4)(0.6)^4 = 0.3370']
        ] },
      { type: 'binomWrap', attach: '5.60', title: 'Two-stage problem: Poisson inside Binomial',
        keywords: [ ['12 per acre', '\\lambda = 12\\text{ (Poisson)}'], ['2 of the next 3 acres', 'n = 3\\text{ (Binomial)}'] ],
        givens: [ ['\\lambda', '12', '', 'mice / acre'], ['n', '3', '', 'acres inspected'] ],
        diagram: '',
        choose: { prompt: 'Which distribution do you use for part (b): "2 of the next 3 acres"?', correct: 'A',
                  options: [ ['A', 'Binomial with n = 3 and p from part (a)', ''], ['B', 'Poisson with λ = 3 × 12 = 36', ''] ],
                  why: 'Each of the 3 acres is an independent pass/fail trial with probability p = 0.0458 from part (a) → Binomial!' },
        steps: [
          ['Part (a): one acre (Poisson)', 'p = P(X \\le 6) = \\sum_{x=0}^6 \\frac{e^{-12}12^x}{x!} = 0.0458'],
          ['Part (b): 3 acres (Binomial)', 'P(Y=2) = \\binom{3}{2}(0.0458)^2(0.9542) = 0.0060']
        ] }
    ]
  };
})();
