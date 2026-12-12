/* Intro to CS · Lecture 8 · Conditional Statements (Part 2) — levels, Arabic questions, think cards, practice. */
(function(){
  const mc = (text, options, correct, why) => ({ mcq: { text, options, correct, why } });
  const Q = (level, type, why, ar, practice, long) => ({ level, type, why, ar, practice, long });
  const num = (label, key) => ({ label, unit: '', ans: v => v[key], abs: 0.01 });
  const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  window.TUTORIAL = {
    key: 'ics-l8',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      inc: 'Tracing ++ and --',
      cond: 'Conditional operator ? :',
      prog: 'Write a program',
      prec: 'Order of operators',
      nest: 'Where else and ; belong',
      bool: 'Boolean values',
      recall: 'True / False and short questions'
    },
    q: {
      'Q1': Q(1, 'inc', 'one operator, two places to put it', 'ماذا يطبع ++x وماذا يطبع x++ عندما x = 5؟', {
        gen: R => { const x = R.int(2, 40); return { x, pre: x + 1, post: x, after: x + 1 }; },
        text: v => `<code>x = ${v.x}</code>. What do <code>cout &lt;&lt; ++x;</code> and, starting again from ${v.x}, <code>cout &lt;&lt; x++;</code> print?`,
        parts: [ num('++x prints', 'pre'), num('x++ prints', 'post') ],
        hints: [
          v => `Prefix = before use. Suffix = after use.`,
          v => `<code>++x</code> adds 1 first. <code>x++</code> gives the old value first.`,
          v => `<code>++x</code> prints ${v.pre}. <code>x++</code> prints ${v.post}, then x becomes ${v.after}.`
        ]
      }),
      'Q2': Q(2, 'inc', 'the value is used and changed in one line', 'احسب newNum و i بعد 10 * i++ وبعد 10 * ++i.', {
        gen: R => { const i = R.int(3, 30), k = R.pick([2, 5, 10]); return { i, k, post: k * i, pre: k * (i + 1), after: i + 1 }; },
        text: v => `<code>i = ${v.i}</code>. Find <code>newNum</code> for <code>${v.k} * i++</code> and, again from ${v.i}, for <code>${v.k} * ++i</code>, and the final <code>i</code>.`,
        parts: [ num(`newNum with i++`, 'post'), num('newNum with ++i', 'pre'), num('i after', 'after') ],
        hints: [
          v => `Split each line into two lines.`,
          v => `<code>i++</code>: multiply with the old i, then add 1. <code>++i</code>: add 1, then multiply.`,
          v => `${v.k} × ${v.i} = ${v.post}. ${v.k} × ${v.after} = ${v.pre}. i ends as ${v.after}.`
        ]
      }),
      'Q3': Q(1, 'cond', 'the two choices have different types', 'لماذا لا يُترجم هذا البرنامج؟',
        mc('Which line compiles?', ['<code>int y = (x &gt; 10) ? 100 : "Hello";</code>', '<code>int y = (x &gt; 10) ? 100 : 7;</code>'], 1, 'Both choices are integers.')),
      'Q4': Q(1, 'cond', 'one comparison chooses one of two values', 'اقرأ عددين واطبع الأكبر باستخدام ?: .', {
        gen: R => { const a = R.int(-20, 60), b = R.int(-20, 60); return a === b ? null : { a, b, g: a >= b ? a : b }; },
        text: v => `<code>num1 = ${v.a}</code>, <code>num2 = ${v.b}</code>. What is <code>(num1 &gt;= num2) ? num1 : num2</code>?`,
        parts: [ num('greater', 'g') ],
        hints: [
          v => `Check the condition before <code>?</code> first.`,
          v => `Is ${v.a} ≥ ${v.b}? If yes take num1, else num2.`,
          v => `${v.a} ≥ ${v.b} is ${v.a >= v.b}, so the result is ${v.g}.`
        ]
      }),
      'Q5': Q(3, 'prog', 'three divisibility tests joined by && and ||', 'اكتب برنامجاً يتحقق هل السنة كبيسة، وجرّبه على 1900 و2024.', {
        gen: R => { const y = R.pick([1900, 2000, 2100, 2023, 2024, 2028, 1996, 2400, 2200, 2019, 2012, 2011]); return { y, l: +isLeap(y) }; },
        text: v => `Is <code>${v.y}</code> a leap year? Type <b>1</b> for yes and <b>0</b> for no.`,
        parts: [ num('leap', 'l') ],
        hints: [
          v => `Divisible by 4, but not by 100, or by 400.`,
          v => `Check <code>year%4</code>, <code>year%100</code> and <code>year%400</code>.`,
          v => `${v.y}%4 = ${v.y % 4}, ${v.y}%100 = ${v.y % 100}, ${v.y}%400 = ${v.y % 400}. Answer: ${v.l}.`
        ]
      }, true),
      'Q6': Q(2, 'prec', '&& is done before ||', 'هل التعبيران (p || q && r) و ((p || q) && r) متكافئان؟', {
        gen: R => { const p = R.int(0, 1), q = R.int(0, 1), r = R.int(0, 1); return { p, q, r, a: +(p || (q && r)), b: +((p || q) && r) }; },
        text: v => `<code>p = ${v.p}</code>, <code>q = ${v.q}</code>, <code>r = ${v.r}</code> (1 true, 0 false). Find both.`,
        parts: [ num('p || q && r', 'a'), num('(p || q) && r', 'b') ],
        hints: [
          v => `Without brackets, <code>&amp;&amp;</code> goes first.`,
          v => `First one: do <code>q &amp;&amp; r</code>. Second: do <code>p || q</code>.`,
          v => `q &amp;&amp; r = ${+(v.q && v.r)}, so the first is ${v.a}. p || q = ${+(v.p || v.q)}, so the second is ${v.b}.`
        ]
      }),
      'Q7': Q(2, 'prog', 'compare a calculation with the user’s answer', 'اقرأ عددين وإجابة المستخدم لناتج طرحهما وقل هل هي صحيحة.', {
        gen: R => { const a = R.int(5, 40), b = R.int(1, 30), real = a - b, ans = R.int(0, 1) ? real : real + R.int(1, 3); return { a, b, ans, real, ok: +(ans === real) }; },
        text: v => `<code>number1 = ${v.a}</code>, <code>number2 = ${v.b}</code>, the user types <code>${v.ans}</code>. Type 1 if the program says correct, 0 if not, and give number1 − number2.`,
        parts: [ num('correct?', 'ok'), num('number1 − number2', 'real') ],
        hints: [
          v => `Compute the subtraction first, then compare with <code>==</code>.`,
          v => `The condition is <code>number1 - number2 == answer</code>.`,
          v => `${v.a} − ${v.b} = ${v.real}. ${v.real} == ${v.ans} is ${v.ok ? 'true' : 'false'}, so ${v.ok}.`
        ]
      }),
      'Q8': Q(1, 'nest', 'braces decide what belongs to the if', 'أي الجزأين خاطئ ولماذا؟',
        mc('<code>if (r &gt;= 0) a = 1; cout &lt;&lt; "hi";</code> with r = -1. What happens?', ['Nothing', 'hi is printed', 'A syntax error'], 1, 'Only the first statement belongs to the if.')),
      'Q9': Q(2, 'prog', 'two levels of comparisons', 'اكتب برنامجاً يجد أصغر ثلاثة أعداد.', {
        gen: R => { const a = R.int(1, 50), b = R.int(1, 50), c = R.int(1, 50); return { a, b, c, m: Math.min(a, b, c) }; },
        text: v => `<code>n1 = ${v.a}</code>, <code>n2 = ${v.b}</code>, <code>n3 = ${v.c}</code>. What minimum is printed?`,
        parts: [ num('minimum', 'm') ],
        hints: [
          v => `First compare n1 with n2.`,
          v => v.a < v.b ? `${v.a} &lt; ${v.b} is true: compare n1 with n3.` : `${v.a} &lt; ${v.b} is false: compare n2 with n3.`,
          v => `The smallest of ${v.a}, ${v.b}, ${v.c} is ${v.m}.`
        ]
      }, true),
      'Q10': Q(2, 'nest', 'the semicolon makes an empty body', 'ماذا يفعل الكود إذا كان radius = -2؟ (انتبه للفاصلة المنقوطة)',
        mc('<code>int x = -2; if (x &gt;= 0); { cout &lt;&lt; "area"; }</code> What prints?', ['Nothing', 'area', 'A syntax error'], 1, 'The ; ends the if, so the block always runs.')),
      'Q11': Q(3, 'nest', 'the else is not where the indentation suggests', 'ماذا يُطبع في (a) و (b)؟ لأي if ينتمي else؟', {
        gen: R => { const i = R.int(1, 9), j = R.int(1, 9), k = R.int(1, 9);
          const a = i > j ? (i > k ? 1 : 2) : 0, b = i > j ? (i > k ? 1 : 0) : 2; return { i, j, k, a, b }; },
        text: v => `<code>i = ${v.i}, j = ${v.j}, k = ${v.k}</code>. For (a) and (b), type <b>1</b> if it prints A, <b>2</b> if it prints B, <b>0</b> if nothing.`,
        parts: [ num('block (a)', 'a'), num('block (b)', 'b') ],
        hints: [
          v => `In (a) the else belongs to the nearest if; in (b) the braces move it.`,
          v => `(a): else goes with <code>if (i &gt; k)</code>. (b): else goes with <code>if (i &gt; j)</code>.`,
          v => `i &gt; j is ${v.i > v.j}, i &gt; k is ${v.i > v.k}. So (a) = ${v.a}, (b) = ${v.b}.`
        ]
      }),
      'Q12': Q(1, 'bool', 'a bool already is true or false', 'أي الصيغتين أفضل ولماذا؟',
        mc('Which means the same as <code>if (even == true)</code>?', ['<code>if (even)</code>', '<code>if (even = false)</code>', '<code>if (!even)</code>'], 0, 'even is already true or false.')),
      'Q13': Q(1, 'bool', 'true is 1 and false is 0', 'ما الناتج؟',
        mc('<code>int a = 4; bool f = false; cout &lt;&lt; a + f;</code> What prints?', ['4', '5', 'false'], 0, 'false counts as 0.')),
      'Q14': Q(2, 'bool', 'a comparison inside a sum', 'ما قيمة total؟', {
        gen: R => { const s = R.int(1, 15), t = R.int(3, 12), bonus = R.int(0, 1); return { s, t, bonus, tot: s + (s > t ? 1 : 0) + bonus }; },
        text: v => `<code>score = ${v.s}</code>, <code>bonus = ${v.bonus ? 'true' : 'false'}</code>. What is <code>score + (score &gt; ${v.t}) + bonus</code>?`,
        parts: [ num('total', 'tot') ],
        hints: [
          v => `A comparison gives 0 or 1.`,
          v => `<code>(score &gt; ${v.t})</code> is ${+(v.s > v.t)}, and bonus counts as ${v.bonus}.`,
          v => `${v.s} + ${+(v.s > v.t)} + ${v.bonus} = ${v.tot}.`
        ]
      }),
      'Q15': Q(1, 'bool', 'only zero is false', 'ما الناتج؟',
        mc('<code>bool b = -1; cout &lt;&lt; b;</code> What prints?', ['-1', '0', '1'], 2, 'Any non-zero value is true.')),
      'Q16': Q(2, 'recall', 'six facts from the last two lectures', 'صح أم خطأ: ست جمل.',
        mc('“The && and || operators have the same precedence.”', ['True', 'False'], 1, '&& is done first.')),
      'Q17': Q(2, 'recall', 'one = or two = changes the meaning', 'هل الجملتان متكافئتان؟ (= مقابل ==)',
        mc('<code>x = 3; if (x = 7) cout &lt;&lt; x;</code> What prints?', ['Nothing', '3', '7'], 2, 'x = 7 stores 7, which counts as true.')),
      'Q18': Q(2, 'prec', 'C++ reads the chain left to right', 'ما ناتج if (1 < x < y) عندما x = 5 و y = 3؟', {
        gen: R => { const x = R.int(2, 20), y = R.int(1, 10); return { x, y, v: +(1 < y), good: +(1 < x && x < y) }; },
        text: v => `<code>x = ${v.x}</code>, <code>y = ${v.y}</code>. Type 1 for true and 0 for false.`,
        parts: [ num('(1 < x < y)', 'v'), num('(1 < x) && (x < y)', 'good') ],
        hints: [
          v => `In the chain, the first comparison turns into 0 or 1.`,
          v => `1 &lt; ${v.x} becomes 1, then C++ checks 1 &lt; ${v.y}.`,
          v => `The chain is ${v.v}. With &amp;&amp; it is ${v.good}.`
        ]
      }),
      'Q19': Q(1, 'recall', 'default may be left out', 'ماذا يحدث إذا حذفت default؟',
        mc('A switch without <code>default</code> gets a value no case matches. What happens?', ['A compile error', 'Nothing inside it runs', 'The first case runs'], 1, 'Nothing matches, so it is skipped.'))
    },
    cards: [
      {
        type: 'inc', attach: 'Q2', title: 'A line with ++ inside it',
        keywords: [['i++', '\\text{use, then add}'], ['++i', '\\text{add, then use}']],
        givens: [['i', '10', '', 'start value'], ['newNum', '?', '', 'what we want']],
        diagram: '',
        choose: {
          prompt: 'In 10 * ++i, what happens first?',
          options: [ ['A', '\\text{multiply 10 by i}'], ['B', '\\text{add 1 to i}'], ['C', '\\text{store newNum}'] ],
          correct: 'B',
          why: 'Prefix ++ changes the value before it is used.'
        },
        solve: [ '<code>i</code> becomes 11.', '<code>newNum</code> = 10 × 11 = <b>110</b>.', 'With <code>i++</code> it is 10 × 10 = <b>100</b>, then i = 11.' ],
        check: [ 'Both versions end with i = 11. Only newNum differs.' ]
      },
      {
        type: 'prec', attach: 'Q6', title: '|| and && in one condition',
        keywords: [['p = true', 'p = 1'], ['r = false', 'r = 0']],
        givens: [['p', 'true', '', 'given'], ['r', 'false', '', 'given'], ['output', '?', '', 'what we want']],
        diagram: '',
        choose: {
          prompt: 'Without brackets, which is done first in p || q && r?',
          options: [ ['A', '\\text{p || q}'], ['B', '\\text{q \\&\\& r}'], ['C', '\\text{left to right}'] ],
          correct: 'B',
          why: '&& has higher precedence than ||.'
        },
        solve: [ 'q &amp;&amp; r is false because r is false.', 'p || false is <b>true</b>: Valid.', '(p || q) &amp;&amp; r is true &amp;&amp; false = <b>false</b>: Invalid.' ],
        check: [ 'The brackets changed the answer, so they are not equivalent.' ]
      },
      {
        type: 'nest', attach: 'Q11', title: 'Which if does else belong to?',
        keywords: [['(a)', '\\text{no braces}'], ['(b)', '\\text{braces}']],
        givens: [['i, j, k', '1, 2, 3', '', 'values'], ['printed', '?', '', 'what we want']],
        diagram: '',
        choose: {
          prompt: 'In (a), which if owns the else?',
          options: [ ['A', '\\text{if (i > j)}'], ['B', '\\text{if (i > k)}'], ['C', '\\text{both}'] ],
          correct: 'B',
          why: 'else is matched to the last if written just before it.'
        },
        solve: [ '1 &gt; 2 is false, so (a) skips the inner if and its else: <b>nothing</b>.', 'In (b) the braces close the inner if.', 'So the else is for the outer if: <b>B</b> prints.' ],
        check: [ 'Indentation changes nothing; only braces do.' ]
      }
    ]
  };
})();
