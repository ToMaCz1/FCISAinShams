/* Probability & Statistics · Lecture 3 · Section 4 (Probability of Events) — learning-support DATA. */
(function(){
  const T = String.raw;
  const N = x => String(+x.toFixed(4));
  const fact = n => { let s = 1; for (let i = 2; i <= n; i++) s *= i; return s; };
  const nCr = (n, r) => { let num = 1, den = 1; for (let i = 0; i < r; i++){ num *= (n - i); den *= (i + 1); } return Math.round(num / den); };

  window.TUTORIAL = {
    key: 'ps-l3',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      codeP: 'Counting ratio n / N with digit/letter restrictions',
      combP: 'Hypergeometric / combinations probability',
      noRep: 'Sampling without replacement',
      diceP: 'Multiple dice outcomes (n / 6^k)',
      vennP: 'Venn / additive rules (union, neither, only)'
    },
    q: {
      '2.59': { level: 2, why: 'ratio of favourable permutations to total permutations (middle factors cancel)', type: 'codeP',
        ar: T`رمز منتج يبدأ بـ 3 حروف مختلفة يليها 4 أرقام مختلفة غير صفرية. أوجد احتمال أن يبدأ الرمز بحرف متحرك وينتهي برقم زوجي.`,
        practice: {
          gen: R => { const v = R.pick([5, 6]), e = R.pick([3, 4, 5]); return { v, e, ans: (v / 26) * (e / 9) }; },
          text: v => T`A code has 3 distinct English letters (26 total, $${v.v}$ special letters) followed by 4 distinct non-zero digits (9 total, $${v.e}$ special digits). Find the probability that the 1st letter and last digit are both special.`,
          parts: [ { label: 'P(A)', unit: '', val: v => v.ans } ],
          hints: [ v => T`The other 2 letters and 3 digits cancel in $n / N$!`, () => T`$P(A) = \dfrac{v}{26} \times \dfrac{e}{9}$.`, v => T`$P(A) = \dfrac{${v.v}}{26} \times \dfrac{${v.e}}{9} = ${N(v.ans)}$.` ]
        } },
      '2.62': { level: 2, why: 'combinations ratio C(a,k)C(b,r−k) / C(N,r)', type: 'combP',
        ar: T`اختيرت 3 كتب عشوائيًا من رف يحتوي على 5 روايات و 3 دواوين شعر وقاموس واحد. أوجد احتمال (a) اختيار القاموس، (b) اختيار روايتين وديوان شعر.`,
        practice: {
          gen: R => {
            const nv = R.int(4, 7), pm = R.int(3, 5), tot = nv + pm + 1;
            const pa = nCr(tot - 1, 2) / nCr(tot, 3), pb = (nCr(nv, 2) * nCr(pm, 1)) / nCr(tot, 3);
            return { nv, pm, tot, pa, pb };
          },
          text: v => T`Three books are chosen at random from $${v.nv}$ novels, $${v.pm}$ poetry books, and 1 dictionary ($${v.tot}$ total). Find (a) $P(\text{dictionary chosen})$ and (b) $P(\text{2 novels and 1 poetry})$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`Total ways $N = \binom{${v.tot}}{3}$.`, () => T`(a) $\binom{1}{1}\binom{N-1}{2}/\binom{N}{3}$; (b) $\binom{\text{novels}}{2}\binom{\text{poems}}{1}/\binom{N}{3}$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } },
      '2.61': { level: 1, why: 'two draws without replacement: (n/N) × ((n−1)/(N−1))', type: 'noRep',
        ar: T`سُحبت بطاقتان من 52 بطاقة بدون إرجاع. ما احتمال أن تكون البطاقتان أكبر من 2 وأقل من 8؟`,
        practice: {
          gen: R => { const k = R.int(3, 6), n = 4 * k; return { k, n, ans: (n / 52) * ((n - 1) / 51) }; },
          text: v => T`Two cards are drawn without replacement from a 52-card deck. Find the probability that both cards are among $${v.k}$ chosen ranks ($${v.n}$ cards total).`,
          parts: [ { label: 'P(A)', unit: '', val: v => v.ans } ],
          hints: [ v => T`There are $${v.n}$ target cards out of 52.`, () => T`Without replacement: $\dfrac{n}{52}\times\dfrac{n-1}{51}$.`, v => T`$\dfrac{${v.n}}{52}\times\dfrac{${v.n-1}}{51} = ${N(v.ans)}$.` ]
        } },
      '2.64': { level: 2, why: 'count 4-of-a-kind outcomes (faces × other face × positions) divided by 6^k', type: 'diceP',
        ar: T`أُلقيت 5 أحجار نرد. أوجد احتمال الحصول على 4 أوجه متشابهة تمامًا.`,
        practice: {
          gen: R => { const k = R.pick([4, 5]); const ans = (6 * 5 * k) / Math.pow(6, k); return { k, ans }; },
          text: v => T`$${v.k}$ fair dice are tossed. Find the probability of getting exactly $${v.k - 1}$ of a kind (all equal except 1 die).`,
          parts: [ { label: 'P(A)', unit: '', val: v => v.ans } ],
          hints: [ v => T`Total outcomes $6^{${v.k}}$. Favourable: $6 \times 5 \times ${v.k}$.`, () => T`Divide favourable by $6^k$.`, v => T`$\dfrac{${6*5*v.k}}{${Math.pow(6, v.k)}} = ${N(v.ans)}$.` ]
        } },
      '2.65': { level: 1, why: 'direct Venn formulas: union, complement of union, and H but not M', type: 'vennP',
        ar: T`في فصل من 100 طالب، درس 54 الرياضيات و 69 التاريخ و 35 كليهما. أوجد احتمال أن يدرس طالب عشوائي (a) الرياضيات أو التاريخ، (b) أياً منهما لا، (c) التاريخ دون الرياضيات.`,
        practice: {
          gen: R => {
            const pm = R.step(.35, .65, .05), ph = R.step(.45, .75, .05), pb = R.step(.15, Math.min(pm, ph) - .1, .05);
            const pu = +(pm + ph - pb).toFixed(4); if (pu >= .96) return null;
            return { pm, ph, pb, pu, pn: +(1 - pu).toFixed(4), ho: +(ph - pb).toFixed(4) };
          },
          text: v => T`In a class of 100 students, $P(M) = ${v.pm}$, $P(H) = ${v.ph}$, and $P(M \cap H) = ${v.pb}$. Find (a) $P(M \cup H)$, (b) $P(\text{neither})$, and (c) $P(H \cap M')$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pu }, { label: '(b)', unit: '', val: v => v.pn }, { label: '(c)', unit: '', val: v => v.ho } ],
          hints: [ v => T`Use $P(M \cup H) = P(M) + P(H) - P(M \cap H)$.`, () => T`Neither $= 1 - P(M \cup H)$; $H$ not $M = P(H) - P(M \cap H)$.`, v => T`(a) $${v.pu}$, (b) $${v.pn}$, (c) $${v.ho}$.` ]
        } },
      '2.63': { level: 2, why: '5-card poker hand combinations divided by C(52, 5)', type: 'combP',
        ar: T`في يد من 5 أوراق من مجموعة 52 ورقة، أوجد احتمال الحصول على (a) 3 أوراق آص، (b) 4 قلوب وورقة سباتي.`,
        practice: {
          gen: R => {
            const k = R.pick([2, 3]), h = R.pick([3, 4]), c = 5 - h;
            const N5 = nCr(52, 5), pa = (nCr(4, k) * nCr(48, 5 - k)) / N5, pb = (nCr(13, h) * nCr(13, c)) / N5;
            return { k, h, c, pa, pb };
          },
          text: v => T`In a 5-card hand from 52 cards, find (a) $P(\text{exactly } ${v.k}\text{ aces})$ and (b) $P(${v.h}\text{ hearts and } ${v.c}\text{ clubs})$.`,
          parts: [ { label: '(a)', unit: '', val: v => v.pa }, { label: '(b)', unit: '', val: v => v.pb } ],
          hints: [ v => T`Total hands $\binom{52}{5} = 2\,598\,960$.`, () => T`(a) $\binom{4}{k}\binom{48}{5-k}/\binom{52}{5}$; (b) $\binom{13}{h}\binom{13}{5-h}/\binom{52}{5}$.`, v => T`(a) $${N(v.pa)}$, (b) $${N(v.pb)}$.` ]
        } }
    },
    cards: [
      { type: 'vennP', attach: '2.65', title: 'Venn rules: union, neither & only one',
        keywords: [ ['Math or History', 'P(M \\cup H)'], ['did not take either', '1 - P(M \\cup H)'], ['History but not Math', 'P(H) - P(M \\cap H)'] ],
        givens: [ ['P(M), P(H)', '0.54, 0.69', '', ''], ['P(M \\cap H)', '0.35', '', ''] ],
        diagram: '',
        choose: { prompt: 'Which formula gives "did not take either"?', correct: 'A',
                  options: [ ['A', '1 - P(M \\cup H)', ''], ['B', '1 - P(M) - P(H)', ''] ],
                  why: 'Always compute the union P(M ∪ H) first (subtracting the overlap), then subtract from 1.' },
        solve: [ '(a) $0.54 + 0.69 - 0.35 = 0.88$', '(b) $1 - 0.88 = 0.12$', '(c) $0.69 - 0.35 = 0.34$' ],
        check: [ 'All probabilities in [0, 1] ✓' ] },
      { type: 'combP', attach: '2.62', title: 'Hypergeometric selection (books / cards)',
        keywords: [ ['3 books from 9 (5N, 3P, 1D)', 'N = \\binom{9}{3}'], ['2 novels and 1 poetry', 'n = \\binom{5}{2}\\binom{3}{1}'] ],
        givens: [ ['N', '\\binom{9}{3} = 84', 'ways', ''], ['n_a, n_b', '28, 30', 'ways', ''] ],
        diagram: '',
        choose: { prompt: 'Why do we use combinations instead of permutations here?', correct: 'B',
                  options: [ ['A', 'Because order matters', ''], ['B', 'Because picking 3 books at once is unordered', ''] ],
                  why: 'Picking a set of 3 books does not depend on order, so both numerator and denominator use combinations.' },
        solve: [ '(a) $\\binom{1}{1}\\binom{8}{2}/\\binom{9}{3} = 28/84 = 1/3$', '(b) $\\binom{5}{2}\\binom{3}{1}/\\binom{9}{3} = 30/84 = 5/14$' ],
        check: [ 'Both between 0 and 1 ✓' ] }
    ]
  };
})();
