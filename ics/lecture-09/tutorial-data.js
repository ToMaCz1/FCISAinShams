/* Intro to CS · Lecture 9 · Loops (Part 1) — levels, Arabic questions, think cards, practice. */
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

  const whileRun = (s, L) => { let n = s, runs = 0; while (n <= L){ runs++; n++; } return { runs, end: n }; };
  const forSum = (k, a, lim, st, m, braces) => { let v = k; for (let j = a; j <= lim; j += st){ v += j; if (braces) v *= m; } return braces ? v : v * m; };

  window.TUTORIAL = {
    key: 'ics-l9',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      trace: 'Trace a while / do … while loop',
      bug: 'Find the loop bug',
      write: 'Write a loop for a problem',
      fortrace: 'Trace a for loop'
    },
    q: {
      'Q1': Q(1, 'trace', 'one counter, one condition', 'ما ناتج حلقة while؟ وماذا لو بدأ number من 10؟', G(
        R => { const s = R.int(1, 9), L = R.int(3, 8), r = whileRun(s, L); return { s, L, runs: r.runs, end: r.end }; },
        v => `<code>number = ${v.s}</code>, <code>while (number &lt;= ${v.L})</code> prints and does <code>++number</code>. How many times does the body run, and what is <code>number</code> at the end?`,
        [ num('body runs', 'runs'), num('number at the end', 'end') ],
        H(v => `Test first: is ${v.s} ≤ ${v.L}?`,
          v => `The body runs once for every value from ${v.s} up to ${v.L}.`,
          v => v.runs ? `Values ${v.s} to ${v.L}: ${v.runs} runs, then number = ${v.end} and the test fails.` : `${v.s} ≤ ${v.L} is false: 0 runs, number stays ${v.end}.`))),
      'Q2': Q(1, 'trace', 'the same loop counting down', 'عد تنازليًا من رقم المستخدم إلى 1 ثم اطبع FIRE!!. ما الناتج للمدخل 7؟', G(
        R => { const n = R.int(4, 15), d = R.pick([1, 2, 3]); let c = 0, last = n; for (let x = n; x > 0; x -= d){ c++; last = x; } return { n, d, c, last }; },
        v => `Input <code>${v.n}</code>, and the body does <code>num -= ${v.d};</code> while <code>num &gt; 0</code>. How many numbers print before FIRE!!, and which is the last one?`,
        [ num('numbers printed', 'c'), num('last number', 'last') ],
        H(v => `Stop as soon as <code>num &gt; 0</code> is false.`,
          v => `Write the values: ${v.n}, ${v.n - v.d}, … while they stay above 0.`,
          v => `${v.c} numbers print; the last one is ${v.last}.`))),
      'Q3': Q(2, 'bug', 'one wrong sign or one stray semicolon', 'ما الخطأ في كل حلقة ولماذا؟',
        mc('<code>int i = 3; while (i &gt; 0) ; { i--; }</code> What happens?', ['It runs 3 times', 'It never ends', 'It does not compile'], 1, 'The ; is an empty body, so i never changes.')),
      'Q4': Q(2, 'write', 'a counter and a running total', 'اقرأ درجات 5 طلاب واطبع متوسط الفصل.', G(
        R => { const a = [0, 0, 0, 0, 0].map(() => R.int(10, 20) * 5); const tot = a.reduce((x, y) => x + y, 0); return { list: a.join(', '), tot, avg: tot / 5 }; },
        v => `The five grades are <code>${v.list}</code>. Find <code>total</code> and <code>average</code>.`,
        [ num('total', 'tot'), num('average', 'avg') ],
        H(v => `total starts at 0; add one grade per turn.`,
          v => `<code>average = total / 5</code> after the loop.`,
          v => `total = ${v.tot}, so average = ${v.tot} / 5 = ${v.avg}.`))),
      'Q5': Q(3, 'write', 'you do not know how many turns it needs', 'الرسوم 10,000 دولار وتزيد 7% سنويًا. بعد كم سنة تتضاعف أو أكثر؟', G(
        R => { const p = R.int(1, 9) * 1000, r = R.pick([8, 10, 15, 20, 25]); let t = p, y = 0; while (t < 2 * p){ t = t + t * r / 100; y++; } return { p, r, y, lim: 2 * p, t: Math.round(t * 100) / 100 }; },
        v => `Tuition is <code>${v.p}</code> and grows <code>${v.r}%</code> a year. After how many years is it at least <code>${v.lim}</code>?`,
        [ num('years', 'y') ],
        H(v => `"Doubled or more" = at least ${v.lim}.`,
          v => `Loop <code>while (tuition &lt; ${v.lim})</code>; each turn multiply by ${1 + v.r / 100} and count a year.`,
          v => `The loop ends after ${v.y} years, when the tuition is about ${v.t}.`)), true),
      'Q6': Q(1, 'trace', 'the body runs before the first test', 'ما الذي تطبعه do … while عندما number = 1 وعندما number = 10؟', G(
        R => { const s = R.int(1, 12); let n = s, runs = 0; do { runs++; n++; } while (n <= 5); return { s, runs, end: n }; },
        v => `<code>number = ${v.s}</code>. In <code>do { … ++number; } while (number &lt;= 5);</code>, how many times does the body run, and what is <code>number</code> at the end?`,
        [ num('body runs', 'runs'), num('number at the end', 'end') ],
        H(v => `The first run needs no test.`,
          v => `After each run, check <code>number &lt;= 5</code>.`,
          v => `${v.runs} runs, and number ends at ${v.end}.`))),
      'Q7': Q(2, 'write', 'a loop plus a switch', 'اقرأ الدرجات حتى يقرر المستخدم التوقف واعرض عدد كل تقدير.', G(
        R => { const L = []; for (let i = 0; i < 6; i++) L.push(R.pick(['a', 'A', 'b', 'B', 'c', 'H', 'x'])); const n = re => L.filter(c => re.test(c)).length; return { list: L.join(', '), a: n(/[aA]/), b: n(/[bB]/), bad: n(/[Hx]/) }; },
        v => `The grades typed are <code>${v.list}</code> (the user stops after the last one). Find <code>aCount</code>, <code>bCount</code> and how many times <b>Invalid Grade</b> prints.`,
        [ num('aCount', 'a'), num('bCount', 'b'), num('Invalid Grade', 'bad') ],
        H(v => `Small and capital letters count together.`,
          v => `Any letter without a <code>case</code> goes to <code>default</code>.`,
          v => `A: ${v.a}, B: ${v.b}, invalid: ${v.bad}.`))),
      'Q8': Q(2, 'write', 'a counter that jumps by 2', 'احسب مجموع الأعداد الزوجية من 2 إلى 100.', G(
        R => { const N = R.int(5, 60) * 2; let s = 0, c = 0; for (let n = 2; n <= N; n += 2){ s += n; c++; } return { N, s, c }; },
        v => `<code>for (int number = 2; number &lt;= ${v.N}; number += 2) sum += number;</code> How many times does the body run, and what is <code>sum</code>?`,
        [ num('body runs', 'c'), num('sum', 's') ],
        H(v => `The values are 2, 4, 6, … up to ${v.N}.`,
          v => `Add them pair by pair: first + last is ${v.N + 2}.`,
          v => `${v.c} runs, sum = ${v.s}.`))),
      'Q9': Q(2, 'write', 'a product must start at 1', 'احسب حاصل ضرب الأعداد الفردية من 1 إلى 15.', G(
        R => { const N = R.pick([5, 7, 9, 11, 13]); let p = 1; const L = []; for (let i = 1; i <= N; i += 2){ p *= i; L.push(i); } return { N, p, list: L.join(' × ') }; },
        v => `<code>for (int i = 1; i &lt;= ${v.N}; i += 2) product *= i;</code> with <code>product = 1</code>. What prints?`,
        [ num('product', 'p') ],
        H(v => `Only odd values of i are used.`,
          v => `Multiply one at a time: ${v.list}.`,
          v => `${v.list} = ${v.p}.`))),
      'Q10': Q(3, 'write', 'update the balance, then print, every year', 'استثمار 10000 دولار بفائدة 5%: اطبع الرصيد في نهاية كل سنة لمدة 10 سنوات.', G(
        R => { const P = R.int(1, 20) * 1000, r = R.pick([5, 6, 10]), n = R.int(2, 4); let b = P; for (let y = 1; y <= n; y++) b = b + b * r / 100; return { P, r, n, b: Math.round(b * 100) / 100 }; },
        v => `<code>balance = ${v.P}</code>, interest <code>${v.r}%</code> added every year. What is the balance at the end of year <code>${v.n}</code>?`,
        [ { label: 'balance', unit: '$', ans: v => v.b, abs: 0.5 } ],
        H(v => `Each year the balance becomes balance × ${1 + v.r / 100}.`,
          v => `Do that ${v.n} times, using the new balance each time.`,
          v => `The balance after year ${v.n} is ${v.b}.`)), true),
      'Q11': Q(2, 'fortrace', 'only one line is in the loop', 'تتبّع الكود وأعطِ الناتج (بدون أقواس).', G(
        R => { const k = R.int(1, 6), a = R.int(1, 4), st = R.int(2, 3), lim = a + st * R.int(2, 4) - 1, m = R.int(2, 4); return { k, a, st, lim, m, out: forSum(k, a, lim, st, m, false) }; },
        v => `<code>k = ${v.k}; for (int j = ${v.a}; j &lt;= ${v.lim}; j += ${v.st}) k = k + j; k = k * ${v.m};</code> What is printed for <code>k</code>?`,
        [ num('k', 'out') ],
        H(v => `No braces: only the first line repeats.`,
          v => `Add each j to k, then multiply by ${v.m} once.`,
          v => `The result is ${v.out}.`))),
      'Q12': Q(3, 'fortrace', 'both lines repeat, so numbers grow fast', 'تتبّع الكود مع الأقواس. ما الناتج؟', G(
        R => { const k = R.int(1, 4), a = R.int(1, 3), st = 2, lim = a + st * R.int(2, 3) - 1, m = R.int(2, 3); return { k, a, st, lim, m, out: forSum(k, a, lim, st, m, true) }; },
        v => `<code>k = ${v.k}; for (int j = ${v.a}; j &lt;= ${v.lim}; j += ${v.st}) { k = k + j; k = k * ${v.m}; }</code> What is printed?`,
        [ num('k', 'out') ],
        H(v => `Both lines run in every turn.`,
          v => `In each turn: add j first, then multiply by ${v.m}.`,
          v => `The result is ${v.out}.`)), true),
      'Q13': Q(1, 'bug', 'one = where two are needed', 'لماذا لا تنتهي الحلقة أبدًا؟',
        mc('Which condition really checks that <code>done</code> is <code>Y</code>?', ['<code>while (done = \'Y\')</code>', '<code>while (done == \'Y\')</code>', '<code>while (\'Y\')</code>'], 1, '== compares; = stores a value.')),
      'Q14': Q(2, 'bug', 'a semicolon after the for header', 'لماذا يطبع 100 فقط؟', G(
        R => { const N = R.int(5, 90), s = R.int(0, 3); return { N, s, out: N }; },
        v => `<code>for (x = ${v.s}; x &lt; ${v.N}; x++) ; cout &lt;&lt; x;</code> What prints?`,
        [ num('output', 'out') ],
        H(v => `Look right after the header.`,
          v => `The loop is empty; <code>cout</code> runs once, after it.`,
          v => `x stops at ${v.N}, so ${v.out} prints.`))),
      'Q15': Q(3, 'write', 'loop, then if ladder, then a second decision', 'اقرأ نتائج 4 مباريات (أهداف الفريقين) وحدد الفريق الفائز.', G(
        R => { let p1 = 0, p2 = 0; const L = []; for (let i = 0; i < 4; i++){ const a = R.int(1, 5) * 10, b = R.int(1, 5) * 10; L.push(a + '–' + b); if (a === b){ p1++; p2++; } else if (a > b) p1 += 3; else p2 += 3; } return { list: L.join(', '), p1, p2 }; },
        v => `The four results (team 1 – team 2) are <code>${v.list}</code>. Find both point totals.`,
        [ num('team1Points', 'p1'), num('team2Points', 'p2') ],
        H(v => `Win = 3 points; tie = 1 point each.`,
          v => `Go through the matches one by one and add to the right total.`,
          v => `Team 1: ${v.p1}, team 2: ${v.p2}.`)), true)
    },
    cards: [
      {
        type: 'bug', attach: 'Q3', title: 'Why does this loop never end?',
        keywords: [['i > 0', 'i > 0'], ['i++', 'i \\uparrow']],
        givens: [['i', '5', '', 'start value'], ['i > 0', '?', '', 'does it ever become false?']],
        diagram: flow(['i > 0 ?', 'print i', 'i++'], [0]),
        choose: {
          prompt: 'In loop (a), what does i++ do to the condition?',
          options: [ ['A', '\\text{moves toward false}'], ['B', '\\text{keeps it true}'], ['C', '\\text{makes it false at once}'] ],
          correct: 'B', why: 'i only grows, so i > 0 stays true.'
        },
        solve: [ '(a): 5, 6, 7 … all pass <code>i &gt; 0</code>: it never ends.', '(b): the <code>;</code> is the body, so <code>i--</code> is never reached.', 'Fix: <code>i--</code> in (a), remove <code>;</code> in (b).' ],
        check: [ 'Ask: does the update push the condition toward false, and is it inside the loop?' ]
      },
      {
        type: 'write', attach: 'Q5', title: 'A loop when you do not know the count',
        keywords: [['increases 7%', 't \\times 1.07'], ['doubled or more', 't \\ge 20000']],
        givens: [['t', '10000', '$', 'tuition now'], ['rate', '7\\%', '', 'per year'], ['year', '?', '', 'what we want']],
        diagram: flow(['t < 20000?', 'year++', 't *= 1.07'], [0]),
        choose: {
          prompt: 'Which condition keeps the loop going?',
          options: [ ['A', 't \\ge 20000'], ['B', 't < 20000'], ['C', 'year < 7'] ],
          correct: 'B', why: 'The loop runs while the goal is not reached yet.'
        },
        solve: [ 'Start <code>year = 0</code>, <code>tuition = 10000</code>.', 'Each turn: <code>year++</code> and <code>tuition *= 1.07</code>.', 'After year 10 it is about 19671; after year 11 about 21048: <b>11 years</b>.' ],
        check: [ '21048 is at least 20000, and 19671 is not.' ]
      },
      {
        type: 'fortrace', attach: 'Q11', title: 'Trace a for loop with a table',
        keywords: [['j <= 10', 'j \\le 10'], ['k = k + j', 'k']],
        givens: [['k', '3', '', 'start'], ['j', '3', '', 'start'], ['j \\text{ step}', '2', '', 'update'], ['k_{end}', '?', '', 'output']],
        diagram: flow(['j <= 10?', 'k = k + j', 'j = j + 2'], [0]),
        choose: {
          prompt: 'Without braces, which lines are inside the loop?',
          options: [ ['A', '\\text{only } k = k + j'], ['B', '\\text{both lines}'], ['C', '\\text{all three lines}'] ],
          correct: 'A', why: 'Without braces only the first statement is the body.'
        },
        solve: [ 'j = 3, 5, 7, 9 gives k = 6, 11, 18, 27.', 'j = 11 fails the test.', 'Then once: k = 27 × 3 = <b>81</b>.' ],
        check: [ 'With braces (Q12) the same code gives 711.' ]
      }
    ]
  };
})();
