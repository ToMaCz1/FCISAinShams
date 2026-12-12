/* Probability & Statistics · Lecture 6 · Section 7 (Expectation, Variance & SD) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'ps-l6',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      discMean: 'Discrete mean E(X) = ∑ x f(x)',
      contMean: 'Continuous mean E(X) = ∫ x f(x) dx',
      varSD: 'Variance σ² = E(X²) − [E(X)]² & SD σ',
      linCombo: 'Linear combinations E(aX+b) & Var(aX+b)'
    },
    q: {
      '4.3': { level: 1, why: 'multiply each discrete value by its probability and sum', type: 'discMean',
        ar: T`أوجد متوسط المتغير العشوائي T الذي يمثل مجموع قيم العملات الثلاث في التمرين 3.25.`,
        practice: {
          gen: R => {
            const step = R.pick([5, 10]), mid = R.pick([20, 25, 30, 40]);
            const [p1, p2, p3] = R.pick([[.2,.6,.2],[.2,.5,.3],[.1,.6,.3],[.3,.4,.3]]);
            const a = mid + step, b = mid, c = mid - step;
            return { a, b, c, p1, p2, p3, ex: +(a*p1 + b*p2 + c*p3).toFixed(2) };
          },
          text: v => T`A discrete r.v. $T$ takes values $${v.a},\ ${v.b},\ ${v.c}$ with probabilities $${v.p1},\ ${v.p2},\ ${v.p3}$. Find $E(T)$.`,
          parts: [ { label: 'E(T)', unit: '', val: v => v.ex } ],
          hints: [ v => T`Use $E(T) = \sum t\,f(t)$.`, () => T`Multiply each value by its probability and add.`, v => T`$E(T) = ${v.a}(${v.p1}) + ${v.b}(${v.p2}) + ${v.c}(${v.p3}) = ${v.ex}$.` ]
        } },
      '4.4': { level: 1, why: 'solve P(H) = k P(T) with P(H)+P(T)=1, then find expected tails', type: 'discMean',
        ar: T`عملة غير متزنة احتمال الصورة فيها 3 أمثال احتمال الكتابة. أوجد العدد المتوقع للكتابات عند رميها مرتين.`,
        practice: {
          gen: R => { const k = R.pick([2, 3, 4]), n = R.pick([2, 3]); return { k, n, ex: n / (k + 1) }; },
          text: v => T`A biased coin has $P(H) = ${v.k}\,P(T)$ and is tossed $${v.n}$ times. Find the expected number of tails $E(X)$.`,
          parts: [ { label: 'E(X)', unit: '', val: v => v.ex } ],
          hints: [ v => T`From $${v.k}P(T) + P(T) = 1$, get $P(T) = 1/${v.k + 1}$.`, () => T`Build the PMF or multiply $n \cdot P(T)$.`, v => T`$E(X) = ${v.n}/${v.k + 1} = ${N(v.ex)}$.` ]
        } },
      '4.13': { level: 2, why: 'integrate x f(x) over the support (0, 1)', type: 'contMean',
        ar: T`بمعلومية دالة الكثافة f(x) = 4 / [π(1 + x²)] على (0, 1)، أوجد القيمة المتوقعة E(X).`,
        practice: {
          gen: R => { const k = R.pick([2, 3, 4]); return { k, c: k + 1, ex: (k + 1) / (k + 2) }; },
          text: v => T`A continuous r.v. $X$ has PDF $f(x) = ${v.c}x^{${v.k}}$ on $0 < x < 1$. Find $E(X)$.`,
          parts: [ { label: 'E(X)', unit: '', val: v => v.ex } ],
          hints: [ v => T`$E(X) = \int_0^1 x\,(${v.c}x^{${v.k}})\,dx = ${v.c}\int_0^1 x^{${v.k+1}}\,dx$.`, () => T`Evaluate $\frac{c}{k+2}[x^{k+2}]_0^1$.`, v => T`$E(X) = ${v.c}/${v.k+2} = ${N(v.ex)}$.` ]
        } },
      '4.17': { level: 2, why: 'compute E((aX+b)²) directly or by expanding a²E(X²) + 2abE(X) + b²', type: 'linCombo',
        ar: T`بمعلومية جدول التوزيع الاحتمالي، أوجد القيمة المتوقعة للدالة g(X) = (2X + 1)².`,
        practice: {
          gen: R => {
            const [x1, x2, x3] = R.pick([[-2,1,4],[-3,3,6],[0,2,5],[-1,2,5]]);
            const [p1, p2, p3] = R.pick([[.2,.5,.3],[.25,.5,.25],[.3,.4,.3]]);
            const a = R.pick([2, 3]), b = R.pick([1, 2]);
            const ans = Math.pow(a*x1+b,2)*p1 + Math.pow(a*x2+b,2)*p2 + Math.pow(a*x3+b,2)*p3;
            return { x1, x2, x3, p1, p2, p3, a, b, ans };
          },
          text: v => T`$X$ takes values $${v.x1},\ ${v.x2},\ ${v.x3}$ with probabilities $${v.p1},\ ${v.p2},\ ${v.p3}$. Find $E[(${v.a}X + ${v.b})^2]$.`,
          parts: [ { label: 'E[g(X)]', unit: '', val: v => v.ans } ],
          hints: [ v => T`Evaluate $g(x) = (${v.a}x+${v.b})^2$ at each $x$.`, () => T`Sum $g(x)\,f(x)$ over all three values.`, v => T`$E[g(X)] = ${N(v.ans)}$.` ]
        } },
      '4.20': { level: 2, why: 'combine exponentials inside ∫₀^∞ e^(ax) e^(−x) dx', type: 'contMean',
        ar: T`دالة الكثافة f(x) = e^(−x) للقيم x > 0. أوجد القيمة المتوقعة للدالة g(X) = e^((2/3)X).`,
        practice: {
          gen: R => { const [num, den] = R.pick([[1,2],[2,3],[3,4],[1,3],[1,4]]); return { num, den, ans: den / (den - num) }; },
          text: v => T`Let $f(x) = e^{-x}$ for $x > 0$. Find $E\left(e^{\frac{${v.num}}{${v.den}}X}\right)$.`,
          parts: [ { label: 'E(g(X))', unit: '', val: v => v.ans } ],
          hints: [ v => T`Combine exponents: $\int_0^\infty e^{-\frac{${v.den - v.num}}{${v.den}}x}\,dx$.`, () => T`For $c > 0$, $\int_0^\infty e^{-cx}\,dx = 1/c$.`, v => T`$E = ${v.den}/${v.den - v.num} = ${N(v.ans)}$.` ]
        } },
      '4.34': { level: 2, why: 'compute E(X), E(X²), then σ² = E(X²) − [E(X)]² and σ = √σ²', type: 'varSD',
        ar: T`بمعلومية التوزيع الاحتمالي للمتغير X، أوجد التباين والانحراف المعياري σ.`,
        practice: {
          gen: R => {
            const [x1, x2, x3] = R.pick([[-2,3,5],[-1,2,4],[0,3,6],[-3,1,4]]);
            const [p1, p2, p3] = R.pick([[.3,.2,.5],[.2,.5,.3],[.25,.5,.25]]);
            const mu = x1*p1 + x2*p2 + x3*p3, ex2 = x1*x1*p1 + x2*x2*p2 + x3*x3*p3, vr = ex2 - mu*mu;
            return { x1, x2, x3, p1, p2, p3, mu, ex2, vr, sd: Math.sqrt(vr) };
          },
          text: v => T`$X$ takes values $${v.x1},\ ${v.x2},\ ${v.x3}$ with probabilities $${v.p1},\ ${v.p2},\ ${v.p3}$. Find (a) $\text{Var}(X)$ and (b) $\sigma$.`,
          parts: [ { label: '(a) Var', unit: '', val: v => v.vr }, { label: '(b) σ', unit: '', val: v => v.sd } ],
          hints: [ v => T`$E(X) = ${N(v.mu)}$, $E(X^2) = ${N(v.ex2)}$.`, () => T`$\text{Var}(X) = E(X^2) - [E(X)]^2$, $\sigma = \sqrt{\text{Var}(X)}$.`, v => T`(a) $${N(v.vr)}$, (b) $${N(v.sd)}$.` ]
        } },
      '4.50': { level: 2, why: 'integrate polynomial PDF for E(X) and E(X²), then find σ² and σ', type: 'varSD',
        ar: T`دالة الكثافة f(x) = 2(1 − x) على 0 < x ≤ 1. أوجد التباين والانحراف المعياري للمتغير X.`,
        practice: {
          gen: R => {
            const mu = R.pick([2, 3, 4, 5]), vr = R.pick([1.5, 2, 3, 4, 5]);
            const a = R.pick([2, 3, 4, -2, -3]), b = R.pick([3, 5, -4, 7]);
            return { mu, vr, a, b, bStr: b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`, em: a*mu + b, vm: a*a*vr };
          },
          text: v => T`Given $E(X) = ${v.mu}$ and $\text{Var}(X) = ${v.vr}$, find (a) $E(${v.a}X ${v.bStr})$ and (b) $\text{Var}(${v.a}X ${v.bStr})$.`,
          parts: [ { label: '(a) E', unit: '', val: v => v.em }, { label: '(b) Var', unit: '', val: v => v.vm } ],
          hints: [ () => T`$E(aX+b) = aE(X)+b$ and $\text{Var}(aX+b) = a^2\text{Var}(X)$.`, v => T`The constant ${v.bStr} drops out of variance; square $a = ${v.a}$.`, v => T`(a) $${N(v.em)}$, (b) $${N(v.vm)}$.` ]
        } },
      '4.46': { level: 3, why: 'apply Var(aX² + b) = a² Var(X²) and remember the final a² factor', type: 'linCombo',
        ar: T`دالة الكثافة f(x) = (2/5)(x + 2) على (0, 1). أوجد تباين g(X) = 3X² + 4.`,
        practice: {
          gen: R => { const a = R.pick([2, 3, 4, 6]), b = R.pick([1, 4, 5, 7]); return { a, b, ans: (a*a) / 12 }; },
          text: v => T`Let $f(x) = 2x$ on $0 < x < 1$. Find $\text{Var}(${v.a}X^2 + ${v.b})$.`,
          parts: [ { label: 'Var', unit: '', val: v => v.ans } ],
          hints: [ v => T`$\text{Var}(${v.a}X^2+${v.b}) = ${v.a*v.a}\,\text{Var}(X^2) = ${v.a*v.a}(E(X^4)-[E(X^2)]^2)$.`, () => T`Here $E(X^2)=1/2$ and $E(X^4)=1/3 \implies \text{Var}(X^2) = 1/12$.`, v => T`$\text{Var} = ${v.a*v.a}/12 = ${N(v.ans)}$.` ]
        } },
      '4.9': { level: 2, why: 'set expected net gain E(payout − C) = 0 for a fair game', type: 'discMean',
        ar: T`تُدفع 3 دولارات للولد أو البنت، و5 دولارات للشايب أو الآس، ولا شيء لغيرها. كم يجب أن تدفع لكي تكون اللعبة عادلة؟`,
        practice: {
          gen: R => { const p1 = R.pick([3, 4, 5]), p2 = R.pick([6, 8, 10]); return { p1, p2, c: (8*p1 + 8*p2) / 52 }; },
          text: v => T`From a 52-card deck, a player wins ${v.p1} dollars for J/Q, ${v.p2} dollars for K/A, and 0 otherwise. Find the fair entry fee $C$.`,
          parts: [ { label: 'C', unit: '$', val: v => v.c } ],
          hints: [ () => T`Fair game $\implies E(\text{payout} - C) = 0 \implies C = E(\text{payout})$.`, v => T`$C = ${v.p1}\cdot\frac{8}{52} + ${v.p2}\cdot\frac{8}{52}$.`, v => T`$C = ${N(v.c)}$ dollars.` ]
        } }
    },
    cards: [
      { type: 'varSD', attach: '4.34', title: 'Variance & SD: E(X²) − [E(X)]²',
        keywords: [ ['standard deviation', '\\sigma = \\sqrt{\\text{Var}(X)}'], ['variance shortcut', 'E(X^2) - [E(X)]^2'] ],
        givens: [ ['X', '-2, 3, 5', '', 'discrete values'], ['f(x)', '0.3, 0.2, 0.5', '', 'sum = 1'] ],
        diagram: '',
        choose: { prompt: 'Which formula gives the variance σ² of X?', correct: 'A',
                  options: [ ['A', 'E(X^2) - [E(X)]^2', ''], ['B', '[E(X)]^2 - E(X^2)', ''] ],
                  why: 'Variance is always non-negative: E(X²) ≥ [E(X)]², so subtract [E(X)]² from E(X²).' },
        steps: [
          ['Find mean E(X)', '(-2)(0.3) + 3(0.2) + 5(0.5) = 2.5'],
          ['Find E(X²)', '4(0.3) + 9(0.2) + 25(0.5) = 15.5'],
          ['Compute σ² and σ', '\\sigma^2 = 15.5 - (2.5)^2 = 9.25 \\implies \\sigma = \\sqrt{9.25} \\approx 3.041']
        ] },
      { type: 'linCombo', attach: '4.46', title: 'Variance of aX² + b: don’t forget a²',
        keywords: [ ['Var(3X² + 4)', '3^2\\,\\text{Var}(X^2) = 9\\,\\text{Var}(X^2)'], ['constant +4', '\\text{Var}(4) = 0'] ],
        givens: [ ['f(x)', '\\frac{2}{5}(x+2)', '', 'on 0 < x < 1'], ['g(X)', '3X^2 + 4', '', ''] ],
        diagram: '',
        choose: { prompt: 'How does Var(3X² + 4) simplify?', correct: 'B',
                  options: [ ['A', '3\\,\\text{Var}(X^2) + 4', ''], ['B', '9\\,\\text{Var}(X^2)', ''] ],
                  why: 'Constants vanish (+4 → 0) and coefficients come out SQUARED (3 → 3² = 9).' },
        steps: [
          ['Find E(X²) and E(X⁴)', 'E(X^2) = \\frac{11}{30},\\quad E(X^4) = \\frac{17}{75}'],
          ['Find Var(X²)', '\\frac{17}{75} - \\left(\\frac{11}{30}\\right)^2 = \\frac{83}{900} \\approx 0.0922'],
          ['Multiply by a² = 9', '\\sigma_{g(X)}^2 = 9 \\cdot \\frac{83}{900} = 0.83']
        ] }
    ]
  };
})();
