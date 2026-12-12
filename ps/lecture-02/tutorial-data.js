/* Probability & Statistics · Lecture 2 · Sections 2 & 3 (Counting Techniques) — learning-support DATA.
   Read by assets/difficulty.js · glossary-ui.js · thinkcard.js · practice.js */
(function(){
  const T = String.raw;
  const fact = n => { let s = 1; for (let i = 2; i <= n; i++) s *= i; return s; };
  const nPr = (n, r) => { let s = 1; for (let i = 0; i < r; i++) s *= (n - i); return s; };
  const nCr = (n, r) => Math.round(nPr(n, r) / fact(r));

  window.TUTORIAL = {
    key: 'ps-l2',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      mult: 'Multiplication rule',
      perm: 'Permutation without repetition (nPr / n!)',
      rep: 'Permutation with repetition (n^r)',
      comb: 'Combination (nCr)',
      block: 'Block / complement seating restrictions',
      multi: 'Multinomial coefficient (grouping / repeated letters)',
      circ: 'Circular permutation (n−1)!'
    },
    q: {
      '2.33': { level: 1, why: 'ordered 2-digit selection from 9 remaining digits without repetition', type: 'perm',
        ar: T`شاهد حادث أخبر الشرطة أن لوحة السيارة تحتوي على 3 أرقام مختلفة أولها 5 ولا يتذكر آخر رقمين. أوجد أقصى عدد من اللوحات التي قد تفحصها الشرطة.`,
        practice: {
          gen: R => { const rem = R.int(7, 9), r = R.pick([2, 3]); return { rem, r, ans: nPr(rem, r) }; },
          text: v => T`A code has $${v.r}$ unknown distinct digits chosen from $${v.rem}$ remaining digits (no repeats). How many codes are possible?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Order matters, no repetition: $n = ${v.rem},\ r = ${v.r}$.`, () => T`Use $ {}_nP_r$.`, v => T`$ {}_{${v.rem}}P_{${v.r}} = ${v.ans}$.` ]
        } },
      '2.22': { level: 1, why: 'direct multiplication of two independent classifications', type: 'mult',
        ar: T`يُصنّف المرضى حسب 8 فصائل دم و 3 مستويات لضغط الدم. بكم طريقة يمكن تصنيف المريض؟`,
        practice: {
          gen: R => { const a = R.int(4, 10), b = R.int(2, 6); return { a, b, ans: a * b }; },
          text: v => T`Patients are classified into $${v.a}$ blood categories and $${v.b}$ pressure levels. How many total classifications?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Two independent steps: $n_1 = ${v.a},\ n_2 = ${v.b}$.`, () => T`Multiply: $n_1 \times n_2$.`, v => T`$${v.a} \times ${v.b} = ${v.ans}$.` ]
        } },
      '2.26': { level: 2, why: 'combinations with a subset already fixed in part (b)', type: 'comb',
        ar: T`يوجد 7 قواعد صحية. بكم طريقة يمكن لشخص اختيار 5 قواعد (a) إذا كان لا يتبع أيًا منها، (b) إذا كان يتبع قاعدتين بالفعل؟`,
        practice: {
          gen: R => { const n = R.int(7, 10), r = R.int(4, 6), k = R.pick([1, 2]); if (r >= n || r <= k) return null; return { n, r, k, a: nCr(n, r), b: nCr(n - k, r - k) }; },
          text: v => T`Out of $${v.n}$ health rules, a person wants to follow $${v.r}$ of them. How many ways (a) if none are followed yet, (b) if $${v.k}$ rules are already followed?`,
          parts: [ { label: '(a)', unit: '', val: v => v.a }, { label: '(b)', unit: '', val: v => v.b } ],
          hints: [ v => T`Order doesn't matter. In (b), pick $${v.r - v.k}$ more from $${v.n - v.k}$ remaining.`, () => T`Use $\binom{n}{r}$.`, v => T`(a) $\binom{${v.n}}{${v.r}} = ${v.a}$, (b) $\binom{${v.n - v.k}}{${v.r - v.k}} = ${v.b}$.` ]
        } },
      '2.30': { level: 1, why: 'each question has 2 independent choices: 2^n', type: 'rep',
        ar: T`بكم طريقة مختلفة يمكن الإجابة عن اختبار صح أو خطأ مكوّن من 9 أسئلة؟`,
        practice: {
          gen: R => { const q = R.int(5, 12); return { q, ans: Math.pow(2, q) }; },
          text: v => T`In how many ways can a true–false test of $${v.q}$ questions be answered?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Each of the $${v.q}$ questions has 2 choices (T or F).`, () => T`Repetition allowed: $2^q$.`, v => T`$2^{${v.q}} = ${v.ans}$.` ]
        } },
      '2.48': { level: 3, why: 'enumerate all valid car capacities and sum their multinomial coefficients', type: 'multi',
        ar: T`تسعة أشخاص في رحلة تزلج باستخدام 3 سيارات تسع 2 و 4 و 5 ركاب على الترتيب. بكم طريقة يمكن توزيعهم باستخدام السيارات الثلاث؟`,
        practice: {
          gen: R => {
            const c1 = 2, c2 = R.pick([3, 4]), c3 = R.pick([4, 5]), tot = R.int(6, Math.min(9, c1 + c2 + c3 - 1));
            let ways = 0;
            for (let a = 1; a <= c1; a++) for (let b = 1; b <= c2; b++){ const c = tot - a - b; if (c >= 1 && c <= c3) ways += Math.round(fact(tot)/(fact(a)*fact(b)*fact(c))); }
            if (ways <= 0) return null; return { tot, c1, c2, c3, ans: ways };
          },
          text: v => T`$${v.tot}$ people travel in 3 cars holding at most $${v.c1}$, $${v.c2}$, and $${v.c3}$ people. How many ways using all 3 cars?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`List all $(r_1, r_2, r_3)$ summing to $${v.tot}$ with $1 \le r_i \le \text{cap}_i$.`, () => T`Sum $\dfrac{n!}{r_1!\,r_2!\,r_3!}$ over every valid split.`, v => T`Total = $${v.ans}$ ways.` ]
        } },
      '2.32': { level: 2, why: 'factorial, block trick for "together", and complement for "not together"', type: 'block',
        ar: T`بكم طريقة يمكن اصطفاف 6 أشخاص لركوب حافلة (a) بدون قيود، (b) إذا أصرّ 3 أشخاص معينون على التتالي، (c) إذا رفض شخصان معينان التتالي؟`,
        practice: {
          gen: R => { const n = R.int(5, 8), k = R.pick([2, 3]); return { n, k, a: fact(n), b: fact(k) * fact(n - k + 1), c: fact(n) - 2 * fact(n - 1) }; },
          text: v => T`In how many ways can $${v.n}$ people line up (a) with no restrictions, (b) if $${v.k}$ specific people must stand together, (c) if 2 specific people refuse to stand next to each other?`,
          parts: [ { label: '(a)', unit: '', val: v => v.a }, { label: '(b)', unit: '', val: v => v.b }, { label: '(c)', unit: '', val: v => v.c } ],
          hints: [ v => T`(b) Treat the $${v.k}$ people as 1 block → $${v.n - v.k + 1}$ items. (c) Total minus "2 together".`, () => T`(a) $n!$, (b) $k!(n-k+1)!$, (c) $n! - 2!(n-1)!$.`, v => T`(a) $${v.a}$, (b) $${v.b}$, (c) $${v.c}$.` ]
        } },
      '2.38': { level: 2, why: 'couple blocks (2!)^k × k! and separate men/women blocks', type: 'block',
        ar: T`اشترى 4 أزواج 8 مقاعد في صف واحد. بكم طريقة يجلسون (a) بدون قيود، (b) كل زوجين معًا، (c) جميع الرجال معًا على يمين جميع النساء؟`,
        practice: {
          gen: R => { const c = R.pick([3, 4, 5]); return { c, n: 2*c, a: fact(2*c), b: fact(c)*Math.pow(2, c), cc: fact(c)*fact(c) }; },
          text: v => T`$${v.c}$ married couples sit in $${v.n}$ seats in a row. How many ways (a) no restrictions, (b) each couple together, (c) all men together to the right of all women?`,
          parts: [ { label: '(a)', unit: '', val: v => v.a }, { label: '(b)', unit: '', val: v => v.b }, { label: '(c)', unit: '', val: v => v.cc } ],
          hints: [ v => T`(b) $${v.c}$ blocks arranged in $${v.c}!$ ways, each couple has $2!$ internal orders.`, () => T`(a) $(2c)!$, (b) $c!\,2^c$, (c) $c!\,c!$.`, v => T`(a) $${v.a}$, (b) $${v.b}$, (c) $${v.cc}$.` ]
        } },
      '2.37': { level: 2, why: 'alternating forces G B G B ... G, then multiply g! × b!', type: 'block',
        ar: T`بكم طريقة يمكن جلوس 4 أولاد و 5 بنات في صف واحد بالتناوب؟`,
        practice: {
          gen: R => { const b = R.int(3, 5), g = b + 1; return { b, g, ans: fact(b) * fact(g) }; },
          text: v => T`In how many ways can $${v.b}$ boys and $${v.g}$ girls sit in a row if they must alternate?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Since there is 1 more girl, girls must take the odd seats and boys the even seats.`, () => T`Multiply $g! \times b!$.`, v => T`$${v.g}! \times ${v.b}! = ${v.ans}$.` ]
        } },
      '2.48*': { level: 1, why: 'distinct ordered dates from 365: 365Pr', type: 'perm',
        ar: T`بكم طريقة لا يشترك أي طالبين في نفس تاريخ الميلاد في فصل مكوّن من 60 طالبًا؟`,
        practice: {
          gen: R => { const n = R.int(10, 20), r = R.pick([2, 3]); return { n, r, ans: nPr(n, r) }; },
          text: v => T`In a small calendar of $${v.n}$ days, how many ways can $${v.r}$ students all have different birthdays?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`No repeats, order matters ($n = ${v.n},\ r = ${v.r}$).`, () => T`Use $ {}_nP_r$.`, v => T`$ {}_{${v.n}}P_{${v.r}} = ${v.ans}$.` ]
        } },
      '2.33*': { level: 1, why: 'repetition allowed: c^q for all answers, (c−1)^q for all wrong', type: 'rep',
        ar: T`اختبار اختيار من متعدد مكوّن من 5 أسئلة لكل منها 4 اختيارات (واحد فقط صحيح). بكم طريقة يمكن (a) الإجابة عن الأسئلة، (b) الحصول على جميع الإجابات خطأ؟`,
        practice: {
          gen: R => { const q = R.int(4, 7), c = R.pick([3, 4, 5]); return { q, c, a: Math.pow(c, q), b: Math.pow(c - 1, q) }; },
          text: v => T`A multiple-choice test has $${v.q}$ questions, each with $${v.c}$ choices (1 correct). How many ways to (a) answer all questions, (b) get every answer wrong?`,
          parts: [ { label: '(a)', unit: '', val: v => v.a }, { label: '(b)', unit: '', val: v => v.b } ],
          hints: [ v => T`Each question has $${v.c}$ choices total, and $${v.c - 1}$ wrong choices.`, () => T`(a) $c^q$, (b) $(c-1)^q$.`, v => T`(a) $${v.c}^{${v.q}} = ${v.a}$, (b) $${v.c - 1}^{${v.q}} = ${v.b}$.` ]
        } },
      '2.40': { level: 1, why: 'selecting r players from n without order (Section 3 PPT convention)', type: 'comb',
        ar: T`بكم طريقة يمكن اختيار 5 لاعبين أساسيين لفريق كرة سلة من بين 8 لاعبين؟`,
        practice: {
          gen: R => { const n = R.int(7, 12), r = R.int(3, 5); return { n, r, ans: nCr(n, r) }; },
          text: v => T`In how many ways can a team of $${v.r}$ starters (unordered, as in Section 3) be selected from $${v.n}$ players?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Unordered selection of $${v.r}$ from $${v.n}$.`, () => T`Use $\binom{n}{r}$.`, v => T`$\binom{${v.n}}{${v.r}} = ${v.ans}$.` ]
        } },
      '2.41': { level: 1, why: 'assigning teachers to distinct sections without repetition: nPr', type: 'perm',
        ar: T`أوجد عدد الطرق لتعيين 6 مدرسين في 4 أقسام بحيث لا يُعيّن أي مدرس في أكثر من قسم واحد.`,
        practice: {
          gen: R => { const n = R.int(6, 10), r = R.int(2, 4); return { n, r, ans: nPr(n, r) }; },
          text: v => T`In how many ways can $${v.n}$ teachers be assigned to $${v.r}$ distinct sections (at most one section per teacher)?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Sections are distinct → order matters, no repetition.`, () => T`Use $ {}_nP_r$.`, v => T`$ {}_{${v.n}}P_{${v.r}} = ${v.ans}$.` ]
        } },
      '2.42': { level: 1, why: 'ordered 1st, 2nd, 3rd prizes from n tickets: nP3', type: 'perm',
        ar: T`تُسحب 3 تذاكر يانصيب للجائزة الأولى والثانية والثالثة من بين 40 تذكرة. ما عدد نقاط فضاء العينة؟`,
        practice: {
          gen: R => { const n = R.step(20, 50, 5), r = 3; return { n, r, ans: nPr(n, r) }; },
          text: v => T`Three distinct prizes (1st, 2nd, 3rd) are drawn from $${v.n}$ tickets (no repeats). How many outcomes?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`1st, 2nd, 3rd are distinct prizes → order matters.`, () => T`Use $ {}_nP_3 = n(n-1)(n-2)$.`, v => T`$ {}_{${v.n}}P_3 = ${v.ans}$.` ]
        } },
      '2.34': { level: 1, why: 'n! for all distinct letters, (n−1)! when the first letter is fixed', type: 'perm',
        ar: T`(a) كم تبديلاً مختلفًا يمكن تكوينه من حروف كلمة columns؟ (b) كم منها يبدأ بحرف m؟`,
        practice: {
          gen: R => { const n = R.int(5, 8); return { n, a: fact(n), b: fact(n - 1) }; },
          text: v => T`A word has $${v.n}$ distinct letters. (a) How many distinct permutations? (b) How many start with one specific letter?`,
          parts: [ { label: '(a)', unit: '', val: v => v.a }, { label: '(b)', unit: '', val: v => v.b } ],
          hints: [ v => T`All $${v.n}$ letters are distinct. Fixing the first leaves $${v.n - 1}$ letters.`, () => T`(a) $n!$, (b) $(n-1)!$.`, v => T`(a) $${v.a}$, (b) $${v.b}$.` ]
        } },
      '2.45': { level: 2, why: 'multinomial coefficient dividing by repeated letter factorials', type: 'multi',
        ar: T`كم تبديلاً مختلفًا يمكن تكوينه من حروف كلمة INFINITY؟`,
        practice: {
          gen: R => { const r1 = R.pick([2, 3]), r2 = R.pick([2, 3]), rest = R.int(2, 4), n = r1 + r2 + rest; return { n, r1, r2, rest, ans: Math.round(fact(n)/(fact(r1)*fact(r2))) }; },
          text: v => T`A $${v.n}$-letter word has one letter repeated $${v.r1}$ times, another repeated $${v.r2}$ times, and $${v.rest}$ other distinct letters. How many distinct permutations?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Total letters $n = ${v.n}$, repeats $r_1 = ${v.r1},\ r_2 = ${v.r2}$.`, () => T`Use $\dfrac{n!}{r_1!\,r_2!}$.`, v => T`$\dfrac{${v.n}!}{${v.r1}!\,${v.r2}!} = ${v.ans}$.` ]
        } },
      '2.21': { level: 1, why: 'direct multiplication rule: days × tours', type: 'mult',
        ar: T`يُعرض على المشاركين في مؤتمر 6 جولات سياحية في كل يوم من 3 أيام. بكم طريقة يمكن ترتيب جولة واحدة؟`,
        practice: {
          gen: R => { const d = R.int(2, 6), t = R.int(4, 9); return { d, t, ans: d * t }; },
          text: v => T`A convention offers $${v.t}$ sightseeing tours on each of $${v.d}$ days. How many ways to pick one tour?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Pick 1 day ($${v.d}$) and 1 tour ($${v.t}$).`, () => T`Multiply $d \times t$.`, v => T`$${v.d} \times ${v.t} = ${v.ans}$.` ]
        } },
      '2.23': { level: 1, why: 'direct multiplication rule: 6 × 26', type: 'mult',
        ar: T`تجربة تتكون من رمي حجر نرد ثم سحب حرف عشوائيًا من الأبجدية الإنجليزية. كم نقطة في فضاء العينة؟`,
        practice: {
          gen: R => { const a = R.pick([2, 6, 8, 10]), b = R.pick([10, 20, 26]); return { a, b, ans: a * b }; },
          text: v => T`An experiment rolls a $${v.a}$-sided die and then draws 1 of $${v.b}$ cards. How many sample points?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Two steps: $${v.a}$ and $${v.b}$.`, v => T`Multiply $${v.a} \times ${v.b}$.`, v => T`$${v.a} \times ${v.b} = ${v.ans}$.` ]
        } },
      '2.43': { level: 1, why: 'circular permutation: (n − 1)!', type: 'circ',
        ar: T`بكم طريقة يمكن زراعة 5 أشجار مختلفة على شكل دائرة؟`,
        practice: {
          gen: R => { const n = R.int(4, 8); return { n, ans: fact(n - 1) }; },
          text: v => T`In how many ways can $${v.n}$ different trees be planted in a circle?`,
          parts: [ { label: 'ways', unit: '', val: v => v.ans } ],
          hints: [ v => T`Objects in a circle → circular permutation.`, () => T`Use $(n - 1)!$.`, v => T`$(${v.n} - 1)! = ${v.ans}$.` ]
        } }
    },
    cards: [
      { type: 'block', attach: '2.32', title: 'Line-up restrictions: blocks & complement',
        keywords: [ ['6 people lined up', 'n = 6 \\Rightarrow 6!'], ['3 insist on following each other', '\\text{1 block of 3} \\Rightarrow 3! \\times 4!'], ['2 refuse to follow each other', '\\text{Total} - \\text{together}'] ],
        givens: [ ['n', '6', 'people', ''], ['\\text{block}', '3', 'together in (b)', ''], ['\\text{pair}', '2', 'apart in (c)', ''] ],
        diagram: '',
        choose: { prompt: 'For (c) "2 people refuse to follow each other", what is the fastest method?', correct: 'B',
                  options: [ ['A', '6! / 2!', ''], ['B', '6! - 2! \\times 5!', ''] ],
                  why: 'Subtract the forbidden cases (glue the 2 people into 1 block: 2! × 5! = 240) from the unrestricted total (6! = 720) → 480.' },
        solve: [ '(a) $6! = 720$', '(b) $3! \\times 4! = 6 \\times 24 = 144$', '(c) $720 - (2! \\times 5!) = 720 - 240 = 480$' ],
        check: [ '144 < 720 and 480 < 720 ✓', '240 + 480 = 720 ✓' ] },
      { type: 'multi', attach: '2.45', title: 'Permutations with repeated letters',
        keywords: [ ['word INFINITY', 'n = 8\\text{ letters}'], ['repeated letters', '3\\text{ I\'s},\\ 2\\text{ N\'s}'] ],
        givens: [ ['n', '8', 'letters', ''], ['r_1, r_2', '3, 2', 'I, N', 'F, T, Y are 1 each'] ],
        diagram: '',
        choose: { prompt: 'Which formula counts distinct words from INFINITY?', correct: 'A',
                  options: [ ['A', '\\dfrac{8!}{3!\\,2!}', ''], ['B', '8!', ''] ],
                  why: '8! overcounts every swap of the 3 identical I\'s (3!) and 2 identical N\'s (2!). Divide by 3! 2! = 12.' },
        solve: [ '$\\dfrac{8!}{3!\\,2!} = \\dfrac{40\\,320}{6 \\times 2} = 3360$' ],
        check: [ 'Smaller than 8! = 40 320 ✓', 'Whole integer ✓' ] },
      { type: 'comb', attach: '2.26', title: 'Combinations with pre-chosen items',
        keywords: [ ['adopt 5 of 7 rules', 'n = 7,\\ r = 5'], ['already follows 2 rules', '\\text{pick } 3 \\text{ from } 5'] ],
        givens: [ ['n, r', '7, 5', 'rules', ''], ['\\text{remaining}', '5, 3', 'for part (b)', ''] ],
        diagram: '',
        choose: { prompt: 'Does the order in which you list the 5 rules matter?', correct: 'B',
                  options: [ ['A', 'Yes → 7P5', ''], ['B', 'No → C(7, 5)', ''] ],
                  why: 'A set of 5 health rules is the same regardless of order → Combination.' },
        solve: [ '(a) $\\binom{7}{5} = 21$', '(b) $\\binom{5}{3} = 10$' ],
        check: [ 'Part (b) < Part (a) ✓' ] }
    ]
  };
})();
