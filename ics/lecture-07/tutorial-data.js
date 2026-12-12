/* Intro to CS · Lecture 7 · Conditional Statements (Part 1) — levels, Arabic questions, think cards, practice. */
(function(){
  const tf = b => b ? 'true' : 'false';
  const mc = (text, options, correct, why) => ({ mcq: { text, options, correct, why } });
  const Q = (level, type, why, ar, practice, long) => ({ level, type, why, ar, practice, long });
  window.TUTORIAL = {
    key: 'ics-l7',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      err: 'Finding and fixing errors',
      trace: 'What does the code print?',
      pay: 'Write an if … else program',
      logic: 'Logical expressions',
      sw: 'switch and break',
      recall: 'True / False and complete'
    },
    q: {
      'Q1': Q(1, 'err', 'two small punctuation mistakes', 'صحّح الخطأين: سطر using ونص cout.',
        mc('Which line has <b>no</b> syntax error?', ['<code>cout &lt;&lt; "Hi" &lt;&lt; endl;</code>', '<code>cout &lt;&lt; "Hi &lt;&lt; endl;</code>', '<code>cout &lt;&lt; "Hi" &lt;&lt; endl</code>'], 0, 'Both quotes and the semicolon are there.')),
      'Q2': Q(2, 'trace', 'integer division hides inside the formula', 'البرنامج يحوّل 35 درجة مئوية إلى فهرنهايت. ماذا يطبع، ولماذا، وكيف نصلحه؟', {
        gen: R => { const c = 5 * R.int(2, 12); return { c, bad: c + 32, good: (9 * c) / 5 + 32 }; },
        text: v => `What do <code>(9 / 5) * ${v.c} + 32</code> and <code>(9.0 / 5) * ${v.c} + 32</code> print?`,
        parts: [ { label: 'with 9 / 5', unit: '', ans: v => v.bad, abs: 0.01 }, { label: 'with 9.0 / 5', unit: '', ans: v => v.good, abs: 0.01 } ],
        hints: [
          v => `Check the types inside the brackets first.`,
          v => `<code>9 / 5</code> = 1 (both int). <code>9.0 / 5</code> = 1.8.`,
          v => `1 × ${v.c} + 32 = ${v.bad}, and 1.8 × ${v.c} + 32 = ${v.good}.`
        ]
      }),
      'Q3': Q(2, 'err', 'the value wraps to 0, then it divides by it', 'النوع unsigned int له أكبر قيمة. ماذا يحدث عند إضافة 1 ثم القسمة على الناتج؟',
        mc('Which error stops this program?', ['Syntax error', 'Logic error', 'Runtime error'], 2, 'Dividing by zero happens while the program runs.')),
      'Q4': Q(2, 'pay', 'split the hours at 40, then add', 'أجر العمل الإضافي 1.5 ضعف بعد 40 ساعة. اكتب البرنامج واحسب الأجر.', {
        gen: R => { const rate = 2 * R.int(5, 20), h = R.int(30, 60); return { rate, h, pay: h > 40 ? rate * 40 + 1.5 * rate * (h - 40) : rate * h }; },
        text: v => `The rate is <code>${v.rate}</code> and the hours are <code>${v.h}</code>. What is <code>gross_pay</code>?`,
        parts: [ { label: 'gross_pay', unit: '$', ans: v => v.pay, abs: 0.01 } ],
        hints: [
          v => `First ask: is ${v.h} more than 40?`,
          v => v.h > 40 ? `Yes: rate × 40 + 1.5 × rate × (hours − 40).` : `No: rate × hours.`,
          v => v.h > 40 ? `${v.rate} × 40 + 1.5 × ${v.rate} × ${v.h - 40} = ${v.pay}.` : `${v.rate} × ${v.h} = ${v.pay}.`
        ]
      }),
      'Q5': Q(1, 'trace', 'braces decide what belongs to the if', 'كم رسالة تظهر من كل جزء عندما x = 100؟', {
        gen: R => { const x = R.pick ? R.pick([100, 50]) : (R.int(0, 1) ? 100 : 50); return { x, a: 1, b: x === 100 ? 2 : 1 }; },
        text: v => `Now <code>x = ${v.x}</code>. How many messages does each block print?`,
        parts: [ { label: 'block (a)', unit: '', ans: v => v.a, abs: 0.01 }, { label: 'block (b)', unit: '', ans: v => v.b, abs: 0.01 } ],
        hints: [
          v => `(a) has an <code>else</code>; (b) has not.`,
          v => `In (b), only the first cout depends on the condition.`,
          v => `x == 100 is ${tf(v.x === 100)}: (a) prints 1, (b) prints ${v.b}.`
        ]
      }),
      'Q6': Q(2, 'logic', 'seven expressions: do the inside first', 'احسب قيمة التعبيرات المنطقية عندما weight = 140 و age = 24.', {
        gen: R => { const w = 5 * R.int(20, 36), age = R.int(15, 50);
          return { w, age, p: +!(age > 18), q: +((age > 34) || (w < 140)), r: +((w >= 120) && (age >= 30)) }; },
        text: v => `<code>weight = ${v.w}</code>, <code>age = ${v.age}</code>. Type <b>1</b> for true and <b>0</b> for false.`,
        parts: [ { label: '!(age > 18)', unit: '', ans: v => v.p, abs: 0.01 }, { label: '(age > 34) || (weight < 140)', unit: '', ans: v => v.q, abs: 0.01 }, { label: '(weight >= 120) && (age >= 30)', unit: '', ans: v => v.r, abs: 0.01 } ],
        hints: [
          v => `<code>!</code> reverses, <code>||</code> needs one true side, <code>&amp;&amp;</code> needs both.`,
          v => `Work out each comparison first, then join them.`,
          v => `age &gt; 18 is ${tf(v.age > 18)}; age &gt; 34 is ${tf(v.age > 34)}; weight &lt; 140 is ${tf(v.w < 140)}; weight ≥ 120 is ${tf(v.w >= 120)}; age ≥ 30 is ${tf(v.age >= 30)}. Answers: ${v.p}, ${v.q}, ${v.r}.`
        ]
      }, true),
      'Q7': Q(3, 'logic', 'C++ reads the chain left to right', 'ما قيمة (2 < x < 10) عندما x = 11؟ وكيف نكتب فحص المدى صحيحاً؟', {
        gen: R => { const x = R.int(3, 30); return { x, chain: 1, good: +(2 < x && x < 10) }; },
        text: v => `<code>x = ${v.x}</code>. Type 1 for true, 0 for false.`,
        parts: [ { label: '(2 < x < 10)', unit: '', ans: v => v.chain, abs: 0.01 }, { label: '(2 < x) && (x < 10)', unit: '', ans: v => v.good, abs: 0.01 } ],
        hints: [
          v => `In the chain, the first comparison turns into 0 or 1.`,
          v => `2 &lt; ${v.x} becomes 1, then C++ checks 1 &lt; 10.`,
          v => `The chain is 1. With &amp;&amp;: 2 &lt; ${v.x} is true and ${v.x} &lt; 10 is ${tf(v.x < 10)}, so ${v.good}.`
        ]
      }),
      'Q8': Q(2, 'sw', 'no break means the next case runs too', 'احذف break من الحالتين A و B والمدخل B. ما الناتج؟',
        mc('Same switch (breaks removed only from A and B). The input is <code>A</code>. What prints?', ['Excellent', 'Excellent, Very Good, Good', 'Very Good, Good'], 1, 'It starts at A and falls until the break in C.')),
      'Q9': Q(2, 'err', 'several mistakes in one short program', 'صحّح البرنامج: Main و cin و cout.',
        mc('Which line prints <code>b=</code> followed by the value of a?', ['<code>cout &lt;&lt; "b=", a;</code>', '<code>cout &lt;&lt; "b=" &lt;&lt; a;</code>', '<code>cout &gt;&gt; "b=" &gt;&gt; a;</code>'], 1, 'Each value needs its own &lt;&lt;.')),
      'Q10': Q(2, 'err', 'the variable lives only inside its braces', 'لماذا يقول المترجم إن x غير معرّف؟',
        mc('<code>{ int n = 3; } cout &lt;&lt; n;</code> What happens?', ['It prints 3', 'n is undeclared at the cout', 'It prints 0'], 1, 'n ends at the closing brace.')),
      'Q11': Q(1, 'err', 'the braces are the wrong way round', 'صحّح الأقواس في جملة if.',
        mc('Which is correct for two statements?', ['<code>if (x == 5) } a; b; {</code>', '<code>if (x == 5) a; b;</code>', '<code>if (x == 5) { a; b; }</code>'], 2, 'A block starts with { and ends with }.')),
      'Q12': Q(2, 'err', 'a semicolon after the condition', 'ما الخطأ في if (x < 7); ؟',
        mc('<code>int x = 2; if (x &gt; 7); cout &lt;&lt; "big";</code> What prints?', ['Nothing', 'big', 'A syntax error'], 1, 'The ; ends the if, so cout always runs.')),
      'Q13': Q(2, 'err', 'the sum is computed before the input', 'صحّح البرنامج: الجمع يأتي قبل الإدخال.',
        mc('Where must <code>sum = a + b;</code> be?', ['Before the cin lines', 'After both cin lines', 'After printing sum'], 1, 'a and b need values first.')),
      'Q14': Q(1, 'err', 'the variable has no starting value', 'صحّح البرنامج: count بلا قيمة ابتدائية.',
        mc('Which declaration fixes the error?', ['<code>int count;</code>', '<code>int count = 0;</code>', '<code>count = 0 int;</code>'], 1, 'It has a value before the if reads it.')),
      'Q15': Q(1, 'recall', 'four facts from the last lectures', 'صح أم خطأ: أربع جمل.',
        mc('“Division by zero is a logic error.”', ['True', 'False'], 1, 'It is a runtime error.')),
      'Q16': Q(1, 'recall', 'fill in words from the C++ basics', 'أكمل الفراغات الستة.',
        mc('What links object code with library code?', ['Compiler', 'Linker', 'Loader'], 1, 'The linker makes the executable.')),
      'Q17': Q(2, 'recall', 'two answers are not explained on the slides', 'أكمل الفراغات الستة.',
        mc('In a switch, which part is optional?', ['<code>case</code>', '<code>default</code>', 'the braces'], 1, 'default may be left out (slide 40).'))
    },
    cards: [
      {
        type: 'logic', attach: 'Q7', title: 'A chained comparison such as 2 < x < 10',
        keywords: [['2 < x < 10', '(2 < x) < 10']],
        givens: [['x', '11', '', 'the tested value'], ['?', 'true / false', '', 'what we want']],
        diagram: '',
        choose: {
          prompt: 'What does C++ compare with 10?',
          options: [ ['A', 'the value of x (11)'], ['B', 'the result of 2 < x (1)'], ['C', 'both 2 and x'] ],
          correct: 'B',
          why: 'The first comparison is done first and becomes 0 or 1.'
        },
        solve: [ '2 < 11 is true, so it becomes <b>1</b>.', '1 < 10 is true, so the whole condition is <b>true</b>.', 'Write (2 < x) && (x < 10) instead: 11 < 10 is false.' ],
        check: [ 'Test one value outside the range (11): the correct condition must say false.' ]
      },
      {
        type: 'sw', attach: 'Q8', title: 'Tracing a switch',
        keywords: [['remove', '\\text{no break: fall through}']],
        givens: [['grade', "'B'", '', 'the input'], ['output', '?', '', 'what we want']],
        diagram: '',
        choose: {
          prompt: 'Where does execution start?',
          options: [ ['A', 'at case A'], ['B', 'at case B'], ['C', 'at default'] ],
          correct: 'B',
          why: 'switch jumps to the case that matches the value.'
        },
        solve: [ 'Start at <code>case \'B\'</code>: print Very Good.', 'No break: run the statements of <code>case \'C\'</code>: print Good.', 'C has a break: stop.' ],
        check: [ 'Case A is above the starting point, so it never runs.' ]
      },
      {
        type: 'pay', attach: 'Q4', title: 'A program with two cases',
        keywords: [['after 40', 'hours > 40']],
        givens: [['rate', '10', '$', 'per hour'], ['hours', '50', 'h', 'worked'], ['gross_pay', '?', '$', 'wanted']],
        diagram: '',
        choose: {
          prompt: 'Which condition chooses the overtime formula?',
          options: [ ['A', 'hours > 40'], ['B', 'rate > 40'], ['C', 'hours = 40'] ],
          correct: 'A',
          why: 'Only the hours after 40 are paid at 1.5 × rate.'
        },
        solve: [ '50 > 40 is true: use rate × 40 + 1.5 × rate × (hours − 40).', '10 × 40 = 400.', '1.5 × 10 × 10 = 150, total <b>550</b>.' ],
        check: [ '550 is more than 10 × 50 = 500, as overtime pays more.' ]
      }
    ]
  };
})();
