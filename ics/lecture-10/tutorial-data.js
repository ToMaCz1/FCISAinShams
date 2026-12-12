/* Intro to CS · Lecture 10 · Loops (Part 2) — levels, Arabic questions, think cards, practice. */
(function(){
  const mc = (text, options, correct, why) => ({ mcq: { text, options, correct, why } });
  const Q = (level, type, why, ar, practice, long) => ({ level, type, why, ar, practice, long });
  const num = (label, key) => ({ label, unit: '', ans: v => v[key], abs: 0.01 });
  const H = (...h) => h;
  const G = (gen, text, parts, hints) => ({ gen, text, parts, hints });

  // tiny flow picture: boxes joined left to right, with an optional arrow back
  const flow = (labels, back) => {
    const w = 92, gap = 18, n = labels.length, W = n * w + (n - 1) * gap;
    let s = `<svg viewBox="0 0 ${W} 66" width="${W}" role="img" aria-label="${labels.join(', ')}" fill="none" stroke="currentColor" stroke-width="1.3">`;
    labels.forEach((l, i) => {
      const x = i * (w + gap);
      s += `<rect x="${x + 1}" y="6" width="${w - 2}" height="28" rx="3"/><text x="${x + w / 2}" y="24" font-size="11" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none">${l}</text>`;
      if (i < n - 1) s += `<path d="M${x + w} 20h${gap - 3}m-4-3l4 3-4 3"/>`;
    });
    if (back) s += `<path d="M${(n - 1) * (w + gap) + w / 2} 34v22H${w / 2 + (w + gap) * back[0]}V37m-3 4l3-4 3 4"/>`;
    return s + '</svg>';
  };

  const evenRun = L => { let s = 0, i = 0; do { s += L[i++]; } while (s % 2 !== 0 && i < L.length); return { sum: s, count: i }; };
  const forRun = (N, k, isBreak) => { let c = 0, s = 0; for (let i = 1; i <= N; i++){ if (i === k){ if (isBreak) break; continue; } c++; s += i; } return { c, s }; };
  const smallest = n => { for (let d = 2; d < n; d++) if (n % d === 0) return d; return 0; };
  const lcmOf = (a, b) => { let x = 1; while ((x * a) % b !== 0) x++; return { x, lcm: x * a }; };

  window.TUTORIAL = {
    key: 'ics-l10',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      jump: 'Trace a loop with break or continue',
      prime: 'Test for a prime number',
      lcm: 'Find the LCM with a loop',
      nested: 'Count the output of nested loops'
    },
    q: {
      'Q1': Q(1, 'jump', 'keep adding until the sum is even', 'اجمع الأعداد التي يدخلها المستخدم حتى يصبح المجموع زوجيًا. تتبّع للمدخلات 3، 6، 4، 5.', G(
        R => { const L = [1, 2, 3, 4].map(() => R.int(1, 9)); L.push(R.int(1, 9)); const r = evenRun(L); if (r.sum % 2 !== 0) return null; return { list: L.join(', '), ...r }; },
        v => `The user types <code>${v.list}</code>. The loop stops when the sum is even. How many numbers are read, and what is the sum?`,
        [ num('numbers read', 'count'), num('sum', 'sum') ],
        H(v => `Add one number at a time.`, v => `After each one, check <code>sum % 2</code>.`, v => `${v.count} numbers are read and the sum is ${v.sum}.`))),
      'Q2': Q(1, 'jump', 'while (true) needs a break', 'حل المسألة نفسها باستخدام break.',
        mc('In <code>while (true) { … if (sum % 2 == 0) break; }</code>, what ends the loop?', ['The condition <code>true</code>', 'The <code>break</code>', 'Nothing'], 1, 'true never becomes false; only break leaves.')),
      'Q3': Q(1, 'jump', 'one if, one break', 'ماذا يطبع هذا الكود؟', G(
        R => { const N = R.int(6, 14), k = R.int(3, N); const r = forRun(N, k, true); return { N, k, c: r.c, s: r.s }; },
        v => `<code>for (int i = 1; i &lt;= ${v.N}; i++) { if (i == ${v.k}) break; sum += i; }</code> How many numbers are added, and what is <code>sum</code>?`,
        [ num('numbers added', 'c'), num('sum', 's') ],
        H(v => `break stops everything at ${v.k}.`, v => `Only 1 to ${v.k - 1} are added.`, v => `${v.c} numbers, sum = ${v.s}.`))),
      'Q4': Q(2, 'jump', 'one turn is skipped, the rest run', 'والآن مع continue. ماذا يطبع؟', G(
        R => { const N = R.int(6, 14), k = R.int(2, N - 1); const r = forRun(N, k, false); return { N, k, c: r.c, s: r.s }; },
        v => `<code>for (int i = 1; i &lt;= ${v.N}; i++) { if (i == ${v.k}) continue; sum += i; }</code> How many numbers are added, and what is <code>sum</code>?`,
        [ num('numbers added', 'c'), num('sum', 's') ],
        H(v => `continue skips only the turn i = ${v.k}.`, v => `Add 1 to ${v.N}, then take away ${v.k}.`, v => `${v.c} numbers, sum = ${v.s}.`))),
      'Q5': Q(2, 'jump', 'two numbers to skip', 'اعرض مجموع الأعداد الأقل من 20 مع عدم احتساب 10 و 11.', G(
        R => { const N = R.int(10, 30), a = R.int(2, 5), b = a + R.int(1, 3); let s = 0; for (let i = 1; i < N; i++) if (i !== a && i !== b) s += i; return { N, a, b, s }; },
        v => `Add the integers below <code>${v.N}</code> but skip <code>${v.a}</code> and <code>${v.b}</code>. What is <code>sum</code>?`,
        [ num('sum', 's') ],
        H(v => `Below ${v.N} means up to ${v.N - 1}.`, v => `Add 1 to ${v.N - 1}, then subtract ${v.a} and ${v.b}.`, v => `sum = ${v.s}.`))),
      'Q6': Q(2, 'prime', 'the last line is outside the loop', 'ما الخطأ هنا عندما number = 4؟', G(
        R => { const n = R.pick([4, 6, 8, 9, 10, 12, 15, 16]); let c = 0; for (let d = 2; d < n; d++) if (n % d === 0) c++; return { n, c }; },
        v => `With <code>number = ${v.n}</code> in the slide 14 code, how many times does <b>Not Prime</b> print?`,
        [ num('Not Prime lines', 'c') ],
        H(v => `It prints once for each divisor.`, v => `Test 2 up to ${v.n - 1}.`, v => `${v.c} times, and then "Prime" once as well.`))),
      'Q7': Q(2, 'prime', 'one line printed per divisor', 'نسخة else: ماذا يطبع للعدد 9؟', G(
        R => { const n = R.int(4, 20); let np = 0; for (let d = 2; d < n; d++) if (n % d === 0) np++; return { n, np, p: n - 2 - np }; },
        v => `With <code>number = ${v.n}</code> in the slide 15 code, how many lines say <b>Prime</b> and how many say <b>Not Prime</b>?`,
        [ num('Prime lines', 'p'), num('Not Prime lines', 'np') ],
        H(v => `There is one line per divisor from 2 to ${v.n - 1}.`, v => `A divisor with no remainder gives Not Prime.`, v => `${v.p} Prime and ${v.np} Not Prime.`))),
      'Q8': Q(2, 'prime', 'a flag and a break', 'تتبّع برنامج الشريحة 16 للأعداد 4 و 100 و 5.', G(
        R => { const n = R.pick([9, 11, 13, 15, 17, 21, 23, 25, 35, 49]), d = smallest(n); return { n, turns: d ? d - 1 : n - 2 }; },
        v => `For <code>number = ${v.n}</code>, how many divisors does the slide 16 loop try before it ends?`,
        [ num('divisors tried', 'turns') ],
        H(v => `It starts at 2 and stops at the first divisor.`, v => `If none divides, it tries 2 to ${v.n - 1}.`, v => `${v.turns} divisors are tried.`))),
      'Q9': Q(3, 'lcm', 'count every value up to the answer', 'في برنامج المضاعف المشترك الأصغر الأول، كم دورة تحدث للعددين 6 و 8؟', G(
        R => { const a = R.int(3, 12), b = R.int(3, 12); if (a === b) return null; const l = lcmOf(a, b).lcm; return { a, b, l, it: l - a + 1 }; },
        v => `<code>num1 = ${v.a}</code>, <code>num2 = ${v.b}</code>. What is the LCM, and how many iterations does the first program do?`,
        [ num('LCM', 'l'), num('iterations', 'it') ],
        H(v => `lcm starts at ${v.a}.`, v => `Iterations = LCM − ${v.a} + 1.`, v => `LCM = ${v.l}, ${v.it} iterations.`))),
      'Q10': Q(2, 'lcm', 'only multiples of num1 are tested', 'تتبّع برنامج المضاعف المشترك الأصغر الثاني للعددين 6 و 8.', G(
        R => { const a = R.int(3, 15), b = R.int(3, 15); if (a % b === 0) return null; const r = lcmOf(a, b); return { a, b, l: r.lcm, it: r.x - 1 }; },
        v => `<code>num1 = ${v.a}</code>, <code>num2 = ${v.b}</code> in the <code>while</code> version. What is the LCM, and how many times does the body run?`,
        [ num('LCM', 'l'), num('body runs', 'it') ],
        H(v => `Write multiples of ${v.a}.`, v => `Stop at the first that ${v.b} divides.`, v => `LCM = ${v.l}, body runs ${v.it} times.`))),
      'Q11': Q(2, 'lcm', 'compare the two orders', 'للعددين 12 و 30، كيف يغير ترتيبهما مقدار العمل؟', G(
        R => { const a = R.int(4, 15), b = a + R.int(3, 20); if (b % a === 0) return null; const s = lcmOf(a, b), t = lcmOf(b, a); return { a, b, l: s.lcm, small: s.x - 1, big: t.x - 1 }; },
        v => `How many times does the body run with <code>num1 = ${v.a}</code>, and with <code>num1 = ${v.b}</code> (the other number is num2)?`,
        [ num('runs, smaller first', 'small'), num('runs, bigger first', 'big') ],
        H(v => `The LCM is ${v.l} both ways.`, v => `Runs = how many multiples you step through, minus 1.`, v => `${v.small} and ${v.big}.`))),
      'Q12': Q(2, 'lcm', 'swap first, then trace', 'تتبّع الحل الرابع للعددين 6 و 8.', G(
        R => { const a = R.int(3, 12), b = a + R.int(1, 8); if (b % a === 0) return null; const r = lcmOf(b, a); return { a, b, l: r.lcm, x: r.x }; },
        v => `<code>num1 = ${v.a}</code>, <code>num2 = ${v.b}</code> in the swap version. What are the LCM and the final <code>x</code>?`,
        [ num('LCM', 'l'), num('final x', 'x') ],
        H(v => `${v.a} &lt; ${v.b}, so they swap.`, v => `Step through multiples of ${v.b}.`, v => `LCM = ${v.l}, x = ${v.x}.`))),
      'Q13': Q(3, 'prime', 'a prime test inside a counting loop', 'شغّل برنامج العشرين عددًا على المدخلات الأولى 10 و 17 و 5.', G(
        R => { const L = [0, 0, 0, 0].map(() => R.int(2, 30)); return { list: L.join(', '), p: L.filter(n => !smallest(n)).length }; },
        v => `The first numbers typed are <code>${v.list}</code>. For how many does it print <b>is a prime number</b>?`,
        [ num('primes', 'p') ],
        H(v => `Test each number on its own.`, v => `Look for a divisor from 2 to the number − 1.`, v => `${v.p} of them are prime.`)), true),
      'Q14': Q(3, 'nested', 'a do-while with a for and three branches', 'اكتب برنامج الأس وتتبّع 3 أس 4.', G(
        R => { const b = R.int(2, 6), p = R.int(0, 5); return { b, p, r: Math.pow(b, p), it: p }; },
        v => `<code>base = ${v.b}</code>, <code>power = ${v.p}</code>. What is the result, and how many times does <code>result *= base</code> run?`,
        [ num('result', 'r'), num('multiplications', 'it') ],
        H(v => `result starts at 1.`, v => `Multiply by ${v.b} once for each i from 1 to ${v.p}.`, v => `result = ${v.r}, ${v.it} multiplications.`)), true),
      'Q15': Q(1, 'nested', 'outer times inner', 'كم سطرًا يطبع المثال 1؟', G(
        R => { const a = R.int(2, 9), b = R.int(2, 9); return { a, b, n: a * b }; },
        v => `<code>i &lt; ${v.a}</code> outside, <code>j &lt; ${v.b}</code> inside, one <code>cout</code>. How many lines print?`,
        [ num('lines', 'n') ],
        H(v => `The inner loop runs in full each time.`, v => `Multiply the two counts.`, v => `${v.a} × ${v.b} = ${v.n}.`))),
      'Q16': Q(2, 'nested', 'no braces: the second line is outside', 'والمثال 2؟', G(
        R => { const a = R.int(2, 9), b = R.int(2, 9); return { a, b, n: a * b + 1 }; },
        v => `<code>i &lt; ${v.a}</code>, <code>j &lt; ${v.b}</code>, two <code>cout</code> lines and <b>no braces</b>. How many lines print in total?`,
        [ num('lines', 'n') ],
        H(v => `Which cout belongs to the loops?`, v => `Only the first repeats.`, v => `${v.a} × ${v.b} + 1 = ${v.n}.`))),
      'Q17': Q(1, 'nested', 'braces hold both lines', 'والمثال 3؟', G(
        R => { const a = R.int(2, 9), b = R.int(2, 9); return { a, b, n: 2 * a * b }; },
        v => `<code>i &lt; ${v.a}</code>, <code>j &lt; ${v.b}</code>, both <code>cout</code> lines inside the inner braces. How many lines print?`,
        [ num('lines', 'n') ],
        H(v => `Two lines per inner turn.`, v => `2 × outer × inner.`, v => `2 × ${v.a} × ${v.b} = ${v.n}.`))),
      'Q18': Q(2, 'nested', 'braces around the outer body only', 'والمثال 4؟', G(
        R => { const a = R.int(2, 9), b = R.int(2, 9); return { a, b, n: a * (b + 1) }; },
        v => `<code>i &lt; ${v.a}</code>, <code>j &lt; ${v.b}</code>, braces around the <b>outer</b> body only. How many lines print?`,
        [ num('lines', 'n') ],
        H(v => `In one outer turn: the inner loop, then one more line.`, v => `That is ${v.b} + 1 lines per turn.`, v => `${v.a} × (${v.b} + 1) = ${v.n}.`)))
    },
    cards: [
      {
        type: 'jump', attach: 'Q4', title: 'break or continue?',
        keywords: [['continue', 'i \\uparrow'], ['counter == 5', '5']],
        givens: [['counter', '1', '', 'start'], ['counter \\le 10', '?', '', 'loop condition'], ['counter = 5', '?', '', 'the special turn']],
        diagram: flow(['== 5 ?', 'print', 'counter++'], [0]),
        choose: {
          prompt: 'When counter is 5, where does continue go?',
          options: [ ['A', '\\text{out of the loop}'], ['B', '\\text{to counter++}'], ['C', '\\text{to cout}'] ],
          correct: 'B', why: 'In a for loop the update runs next.'
        },
        solve: [ '1 to 4 print.', 'At 5, <code>cout</code> is skipped.', '6 to 10 print as usual.' ],
        check: [ 'With <code>break</code> the output would stop at 4.' ]
      },
      {
        type: 'lcm', attach: 'Q10', title: 'LCM with a while loop',
        keywords: [['smallest', '\\min'], ['multiple of both', 'lcm \\% n = 0']],
        givens: [['num1', '6', '', 'first number'], ['num2', '8', '', 'second number'], ['lcm', '?', '', 'what we want']],
        diagram: flow(['lcm%num2?', 'x++', 'lcm=x*num1'], [0]),
        choose: {
          prompt: 'When should the loop keep going?',
          options: [ ['A', 'lcm \\% num2 \\ne 0'], ['B', 'lcm \\% num2 = 0'], ['C', 'lcm < num2'] ],
          correct: 'A', why: 'Not divisible yet means we have not found it.'
        },
        solve: [ 'lcm = 6, then 12, 18, 24.', '24 % 8 = 0, so the loop stops.', 'LCM = <b>24</b>.' ],
        check: [ '24 ÷ 6 = 4 and 24 ÷ 8 = 3, both whole.' ]
      },
      {
        type: 'nested', attach: 'Q18', title: 'Which lines belong to which loop?',
        keywords: [['i<3', '3'], ['j<2', '2']],
        givens: [['\\text{outer turns}', '3', '', 'i = 0, 1, 2'], ['\\text{inner turns}', '2', '', 'j = 0, 1'], ['\\text{lines}', '?', '', 'output']],
        diagram: flow(['i < 3 ?', 'j loop', 'second line'], [0]),
        choose: {
          prompt: 'How often does the second line print?',
          options: [ ['A', '\\text{once}'], ['B', '\\text{3 times}'], ['C', '\\text{6 times}'] ],
          correct: 'B', why: 'It is in the outer body, not the inner one.'
        },
        solve: [ 'Each outer turn: Hello, Hello, then the second line.', 'That is 3 lines per turn.', '3 turns give <b>9 lines</b>.' ],
        check: [ '6 Hello lines and 3 second lines make 9.' ]
      }
    ]
  };
})();
