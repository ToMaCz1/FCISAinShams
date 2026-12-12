/* Probability & Statistics · Lecture 4 · Section 5 (Conditional Probability & Bayes) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));

  window.TUTORIAL = {
    key: 'ps-l4',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      tableC: 'Conditional probability from a contingency table',
      condAlg: 'Conditional & union algebra (product rule)',
      indep: 'Independent components (neither / at least one)',
      totP: 'Total probability across branches',
      bayes: "Bayes' rule (reversing the tree)"
    },
    q: {
      '2.80': { level: 1, why: 'read cell divided by row/column total from a table', type: 'tableC',
        ar: T`جدول لـ 180 شخصًا يربط بين ارتفاع ضغط الدم والتدخين. أوجد احتمال (a) ارتفاع الضغط علمًا بأنه مدخن شره، (b) غير مدخن علمًا بعدم وجود ضغط.`,
        practice: {
          gen: R => {
            const a = R.int(15, 35), b = R.int(20, 40), c = R.int(15, 35), d = R.int(30, 55), e = R.int(15, 35), f = R.int(10, 25);
            return { a, b, c, d, e, f, pa: c / (c + f), pb: d / (d + e + f) };
          },
          text: v => T`Table counts — H: NS=$${v.a}$, MS=$${v.b}$, HS=$${v.c}$; NH: NS=$${v.d}$, MS=$${v.e}$, HS=$${v.f}$. Find (a) $P(H \mid HS)$ and (b) $P(NS \mid NH)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`Column HS total $= ${v.c + v.f}$; row NH total $= ${v.d + v.e + v.f}$.`, () => T`Divide the joint cell by the given condition's total.`, v => T`(a) $${v.c}/${v.c+v.f} = ${N(v.pa)}$, (b) $${v.d}/${v.d+v.e+v.f} = ${N(v.pb)}$.` ]
        } },
      '2.85': { level: 2, why: 'product rule for intersection, then flip conditional and find union', type: 'condAlg',
        ar: T`احتمال مشاهدة الزوج لبرنامج 0.4 والزوجة 0.5 واحتمال مشاهدة الزوج علمًا بأن زوجته تشاهده 0.7. أوجد (a) كليهما، (b) الزوجة علمًا بالزوج، (c) أحدهما على الأقل.`,
        practice: {
          gen: R => {
            const pm = R.step(.3, .6, .05), pw = R.step(.3, .6, .05), pmw = R.step(.5, .85, .05);
            const both = +(pmw * pw).toFixed(4); if (both >= pm) return null;
            return { pm, pw, pmw, both, pwm: both / pm, un: +(pm + pw - both).toFixed(4) };
          },
          text: v => T`Given $P(M) = ${v.pm}$, $P(W) = ${v.pw}$, and $P(M \mid W) = ${v.pmw}$. Find (a) $P(M \cap W)$, (b) $P(W \mid M)$, and (c) $P(M \cup W)$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.both }, { label: '(b)', unit: '', val: v => v.pwm }, { label: '(c)', unit: '', val: v => v.un } ],
          hints: [ v => T`First get $P(M \cap W) = P(M \mid W)P(W)$.`, () => T`Then $P(W \mid M) = P(M \cap W)/P(M)$ and $P(M \cup W) = P(M)+P(W)-P(M \cap W)$.`, v => T`(a) $${N(v.both)}$, (b) $${N(v.pwm)}$, (c) $${N(v.un)}$.` ]
        } },
      '2.86': { level: 2, why: 'union, conditional, and conditional given a complement P(H | W′)', type: 'condAlg',
        ar: T`احتمال تصويت الزوج 0.21 والزوجة 0.28 وكليهما 0.15. أوجد (a) أحدهما على الأقل، (b) الزوجة علمًا بتصويت الزوج، (c) الزوج علمًا بعدم تصويت الزوجة.`,
        practice: {
          gen: R => {
            const ph = R.step(.2, .45, .05), pw = R.step(.25, .5, .05), pb = R.step(.05, Math.min(ph, pw) - .05, .05);
            return { ph, pw, pb, pa: +(ph + pw - pb).toFixed(4), pwh: pb / ph, phnw: (ph - pb) / (1 - pw) };
          },
          text: v => T`Given $P(H) = ${v.ph}$, $P(W) = ${v.pw}$, $P(H \cap W) = ${v.pb}$. Find (a) $P(H \cup W)$, (b) $P(W \mid H)$, and (c) $P(H \mid W')$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pwh }, { label: '(c)', unit: '', val: v => v.phnw } ],
          hints: [ v => T`For (c), $P(H \cap W') = P(H) - P(H \cap W)$ and $P(W') = 1 - P(W)$.`, () => T`Divide $P(H \cap W')$ by $1 - P(W)$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pwh)}$, (c) $${N(v.phnw)}$.` ]
        } },
      '2.89': { level: 1, why: 'complement P(C′) times conditional P(S | C′)', type: 'condAlg',
        ar: T`احتمال التشخيص الصحيح 0.7، وإذا أخطأ الطبيب فاحتمال رفع دعوى 0.9. أوجد احتمال الخطأ ورفع الدعوى معًا.`,
        practice: {
          gen: R => { const pc = R.step(.55, .9, .05), ps = R.step(.5, .95, .05); return { pc, ps, ans: +((1 - pc) * ps).toFixed(4) }; },
          text: v => T`A doctor diagnoses correctly with probability $${v.pc}$. Given an incorrect diagnosis, the patient sues with probability $${v.ps}$. Find $P(\text{incorrect and sues})$.`,
          parts: [ { label: 'P', unit: '', val: v => v.ans } ],
          hints: [ v => T`$P(C') = 1 - ${v.pc} = ${N(1 - v.pc)}$.`, () => T`Product rule: $P(C' \cap S) = P(C')\,P(S \mid C')$.`, v => T`$${N(1 - v.pc)} \times ${v.ps} = ${N(v.ans)}$.` ]
        } },
      '2.93': { level: 1, why: 'two independent engines: (1 − p)² for neither, 1 − (1 − p)² for at least one', type: 'indep',
        ar: T`مدينـة بها سيارتا إطفاء تعملان باستقلال، احتمال توفر كل منهما 0.96. أوجد احتمال (a) عدم توفر أي منهما، (b) توفر إحداهما على الأقل.`,
        practice: {
          gen: R => { const p = R.step(.8, .98, .02); const a = Math.pow(1 - p, 2); return { p, a, b: 1 - a }; },
          text: v => T`Two independent fire engines are each available with probability $${v.p}$. Find (a) $P(\text{neither available})$ and (b) $P(\text{at least one available})$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.a }, { label: '(b)', unit: '', val: v => v.b } ],
          hints: [ v => T`Unavailable probability is $1 - ${v.p} = ${N(1 - v.p)}$.`, () => T`(a) $(1 - p)^2$; (b) $1 - (1 - p)^2$.`, v => T`(a) $${N(v.a)}$, (b) $${N(v.b)}$.` ]
        } },
      '2.101': { level: 2, why: 'total probability across two branches: P(C)P(D|C) + P(C′)P(D|C′)', type: 'totP',
        ar: T`احتمال الإصابة بالسرطان 0.05، والتشخيص الصحيح للمصاب 0.78، والخطأ للسليم 0.06. أوجد احتمال تشخيص شخص بالمرض.`,
        practice: {
          gen: R => { const pc = R.step(.02, .15, .01), pdc = R.step(.7, .95, .05), pdnc = R.step(.02, .12, .02); return { pc, pdc, pdnc, pd: pc*pdc + (1-pc)*pdnc }; },
          text: v => T`Prior $P(C) = ${v.pc}$, $P(D \mid C) = ${v.pdc}$, $P(D \mid C') = ${v.pdnc}$. Find total probability $P(D)$.`,
          parts: [ { label: 'P(D)', unit: '', val: v => v.pd } ],
          hints: [ v => T`$P(C') = ${N(1 - v.pc)}$.`, () => T`$P(D) = P(C)P(D \mid C) + P(C')P(D \mid C')$.`, v => T`$P(D) = ${N(v.pd)}$.` ]
        } },
      '2.103': { level: 2, why: "Bayes' rule reversing Ex 2.101: P(C ∩ D) / P(D)", type: 'bayes',
        ar: T`في التمرين 2.101، ما احتمال أن يكون الشخص المشخَّص بالمرض مصابًا به فعلاً؟`,
        practice: {
          gen: R => { const pc = R.step(.02, .15, .01), pdc = R.step(.7, .95, .05), pdnc = R.step(.02, .12, .02); const b1 = pc*pdc, pd = b1 + (1-pc)*pdnc; return { pc, pdc, pdnc, b1, pd, post: b1/pd }; },
          text: v => T`With $P(C) = ${v.pc}$, $P(D \mid C) = ${v.pdc}$, $P(D \mid C') = ${v.pdnc}$, find the posterior $P(C \mid D)$.`,
          parts: [ { label: 'P(C|D)', unit: '', val: v => v.post } ],
          hints: [ v => T`First compute $P(D) = ${N(v.pd)}$.`, () => T`Bayes: $P(C \mid D) = P(C)P(D \mid C) / P(D)$.`, v => T`${N(v.b1)} / ${N(v.pd)} = ${N(v.post)}$.` ]
        } },
      '2.102': { level: 2, why: '4-branch total probability sum of P(L_i) P(R | L_i)', type: 'totP',
        ar: T`أربعة رادارات تعمل بنسب 40% و 30% و 20% و 30%، واحتمالات مرور السائق بها 0.2 و 0.1 و 0.5 و 0.2. أوجد احتمال حصوله على مخالفة.`,
        practice: {
          gen: R => {
            const r1 = R.step(.2, .5, .1), r2 = R.step(.1, .4, .1), r3 = R.step(.1, .4, .1), r4 = R.step(.2, .5, .1);
            const pr = 0.2*r1 + 0.1*r2 + 0.5*r3 + 0.2*r4; return { r1, r2, r3, r4, pr };
          },
          text: v => T`Four radar traps operate with probabilities $${v.r1}, ${v.r2}, ${v.r3}, ${v.r4}$, and a driver passes them with probabilities $0.2, 0.1, 0.5, 0.2$. Find $P(\text{ticket})$.`,
          parts: [ { label: 'P(R)', unit: '', val: v => v.pr } ],
          hints: [ v => T`Multiply each route probability by its radar probability.`, () => T`Sum all 4 products.`, v => T`$P(R) = ${N(v.pr)}$.` ]
        } },
      '2.104': { level: 2, why: "Bayes' rule on the 4-branch radar tree: branch 2 / P(R)", type: 'bayes',
        ar: T`في التمرين 2.102، إذا حصل السائق على مخالفة، فما احتمال أنه مرّ بالرادار الثاني L₂؟`,
        practice: {
          gen: R => {
            const r1 = R.step(.2, .5, .1), r2 = R.step(.1, .4, .1), r3 = R.step(.1, .4, .1), r4 = R.step(.2, .5, .1);
            const b2 = 0.1*r2, pr = 0.2*r1 + b2 + 0.5*r3 + 0.2*r4; return { r1, r2, r3, r4, b2, pr, post: b2/pr };
          },
          text: v => T`With radar rates $${v.r1}, ${v.r2}, ${v.r3}, ${v.r4}$ and route probabilities $0.2, 0.1, 0.5, 0.2$, given a ticket $R$, find $P(L_2 \mid R)$.`,
          parts: [ { label: 'P(L₂|R)', unit: '', val: v => v.post } ],
          hints: [ v => T`Total $P(R) = ${N(v.pr)}$, branch 2 $= 0.1 \times ${v.r2} = ${N(v.b2)}$.`, () => T`Bayes: branch 2 divided by $P(R)$.`, v => T`${N(v.b2)} / ${N(v.pr)} = ${N(v.post)}$.` ]
        } }
    },
    cards: [
      { type: 'bayes', attach: '2.103', title: "Bayes' rule: reversing a diagnostic test",
        keywords: [ ['prior P(C) = 0.05', 'P(C\') = 0.95'], ['P(D|C) = 0.78, P(D|C\') = 0.06', 'P(D) = 0.096'], ['diagnosed → actually has it', 'P(C|D)'] ],
        givens: [ ['P(C), P(C\')', '0.05, 0.95', '', ''], ['P(D|C), P(D|C\')', '0.78, 0.06', '', ''] ],
        diagram: '',
        choose: { prompt: 'Which formula gives P(C | D)?', correct: 'A',
                  options: [ ['A', '\\dfrac{P(C)P(D|C)}{P(C)P(D|C) + P(C\')P(D|C\')}', ''], ['B', 'P(D|C) = 0.78', ''] ],
                  why: 'P(D | C) is the forward test accuracy; Bayes divides the true-positive branch (0.039) by ALL positive tests (0.096) → 0.4063.' },
        solve: [ '$P(D) = (0.05)(0.78) + (0.95)(0.06) = 0.039 + 0.057 = 0.096$', '$P(C|D) = 0.039 / 0.096 = 0.4063$' ],
        check: [ 'Much lower than 0.78 because cancer is rare (5%) ✓' ] },
      { type: 'condAlg', attach: '2.86', title: 'Conditional probability given a complement',
        keywords: [ ['P(H) = 0.21, P(W) = 0.28, P(H ∩ W) = 0.15', ''], ['given wife does NOT vote', 'P(H | W\')'] ],
        givens: [ ['P(H \\cap W\')', '0.21 - 0.15 = 0.06', '', ''], ['P(W\')', '1 - 0.28 = 0.72', '', ''] ],
        diagram: '',
        choose: { prompt: 'How do you write P(H | W′)?', correct: 'B',
                  options: [ ['A', '1 - P(H|W)', ''], ['B', '\\dfrac{P(H) - P(H \\cap W)}{1 - P(W)}', ''] ],
                  why: 'P(H ∩ W′) is H without W, and the condition W′ goes in the denominator (1 − P(W)).' },
        solve: [ '$P(H|W\') = 0.06 / 0.72 = 0.0833$' ],
        check: [ '0 ≤ 0.0833 ≤ 1 ✓' ] }
    ]
  };
})();
