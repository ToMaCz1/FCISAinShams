/* Intro to CS · Lecture 6 · Introduction to C++ — think cards, Arabic summaries, levels & interactive practice. */
(function(){
  window.TUTORIAL = {
    key: 'ics-l6',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      div: 'Integer division (/) & Modulus (%)',
      prec: 'Operator precedence',
      comp: 'Compound assignment (+=, *=, ...)',
      io: 'Reading input and printing output'
    },
    q: {
      'Q1': {
        level: 1, type: 'div', why: 'int / int truncates decimals; % returns the integer remainder',
        ar: 'قسمة عددين صحيحين (int / int) تحذف الجزء العشري، وعامل باقي القسمة (%) يعطي الباقي الصحيح فقط.',
        practice: {
          gen: R => {
            const b = R.int(3, 9);
            const a = R.int(b + 2, b * 6 - 1);
            return { a, b, q: Math.floor(a / b), r: a % b };
          },
          text: v => `In C++, evaluate the integer division <code>${v.a} / ${v.b}</code> and the modulus <code>${v.a} % ${v.b}</code>.`,
          parts: [
            { label: 'a / b (int)', unit: '', ans: v => v.q, abs: 0.01 },
            { label: 'a % b (rem)', unit: '', ans: v => v.r, abs: 0.01 }
          ],
          hints: [
            v => `Divide $${v.a}$ by $${v.b}$: quotient is the integer part, remainder is what is left over.`,
            v => `$${v.a} = ${v.q} \\times ${v.b} + ${v.r} \\implies$ quotient $= ${v.q}$, remainder $= ${v.r}$.`,
            v => `Answers: <code>${v.a} / ${v.b}</code> = ${v.q} and <code>${v.a} % ${v.b}</code> = ${v.r}.`
          ]
        }
      },
      'Q2': {
        level: 2, type: 'prec', why: '*, /, % go left to right first, then +, -, and = is last',
        ar: 'بأي ترتيب تنفذ C++ هذا السطر؟ الضرب والقسمة والباقي أولاً من اليسار لليمين، ثم الجمع والطرح، وأخيراً الإسناد.',
        practice: {
          gen: R => {
            const p = R.int(2, 9), r = R.int(2, 6), q = R.int(3, 7), x = R.int(2, 6), k = R.int(2, 6), w = x * k, y = R.int(1, 5);
            const m = (p * r) % q;
            return { p, r, q, w, x, y, m, k, ans: m + k - y };
          },
          text: v => `All are <code>int</code>. Find z: <code>z = ${v.p} * ${v.r} % ${v.q} + ${v.w} / ${v.x} - ${v.y};</code>`,
          parts: [{ label: 'z', unit: '', ans: v => v.ans, abs: 0.01 }],
          hints: [
            v => `<code>*</code>, <code>/</code> and <code>%</code> come before <code>+</code> and <code>-</code>.`,
            v => `Left to right: ${v.p} * ${v.r} = ${v.p * v.r}, then ${v.p * v.r} % ${v.q} = ${v.m}, then ${v.w} / ${v.x} = ${v.k}.`,
            v => `z = ${v.m} + ${v.k} - ${v.y} = ${v.ans}.`
          ]
        }
      },
      'Q3': {
        level: 2, type: 'comp', why: 'x *= y + z evaluates the entire RHS first: x = x * (y + z)',
        ar: 'في الإسناد المركب x *= y + z يُحسب الطرف الأيمن بالكامل أولاً كأنه بين أقواس: x = x * (y + z).',
        practice: {
          gen: R => {
            const x = R.int(2, 8), y = R.int(2, 7), z = R.int(1, 6);
            return { x, y, z, ans: x * (y + z) };
          },
          text: v => `Given <code>int x = ${v.x}, y = ${v.y}, z = ${v.z};</code> what is the new value of <code>x</code> after <code>x *= y + z;</code>?`,
          parts: [{ label: 'New x', unit: '', ans: v => v.ans, abs: 0.01 }],
          hints: [
            v => `Rewrite <code>x *= y + z</code> as <code>x = x * (y + z)</code>.`,
            v => `Add inside the brackets first: $${v.y} + ${v.z} = ${v.y + v.z}$.`,
            v => `$x = ${v.x} \\times ${v.y + v.z} = ${v.ans}$.`
          ]
        }
      }      ,
      'Q4': {
        level: 1, type: 'io', why: 'follow the program line by line; cin stores, cout prints',
        ar: 'برنامج الشريحة يقرأ عددين صحيحين ويجمعهما. ماذا يظهر على الشاشة عند إدخال 45 و 72؟',
        practice: {
          gen: R => { const a = R.int(10, 90), b = R.int(10, 90); return { a, b, ans: a + b }; },
          text: v => `The same program gets the inputs <code>${v.a}</code> and <code>${v.b}</code>. What number follows <code>Sum is </code>?`,
          parts: [{ label: 'sum', unit: '', ans: v => v.ans, abs: 0.01 }],
          hints: [
            v => `<code>cin</code> stores the first input in integer1 and the second in integer2.`,
            v => `<code>sum = integer1 + integer2;</code> adds them.`,
            v => `sum = ${v.a} + ${v.b} = ${v.ans}.`
          ]
        }
      }
    },
    cards: [
      {
        type: 'div', attach: 'Q1', title: 'Integer division vs. mixed division',
        keywords: [['int / int', '\\text{truncates decimal}'], ['double / int', '\\text{keeps decimal}']],
        givens: [['7 / 5', '1', 'int', '0.4 is dropped'], ['7.0 / 5', '1.4', 'double', 'mixed division']],
        diagram: '',
        choose: {
          prompt: 'In C++, what does <code>cout &lt;&lt; 9 / 4;</code> print?',
          options: [
            ['A', '2'],
            ['B', '2.25'],
            ['C', '3']
          ],
          correct: 'A',
          why: 'Both 9 and 4 are integers, so C++ performs integer division and truncates .25 (it never rounds up!).'
        },
        solve: [
          'Check operand types: 9 is <code>int</code> and 4 is <code>int</code>.',
          'Exact quotient is $2.25$; integer division drops everything after the decimal point → <b>2</b>.',
          'To get $2.25$, at least one operand must be floating-point (e.g. <code>9.0 / 4</code>).'
        ],
        check: [
          'Verify with remainder: $2 \\times 4 + (9 \\bmod 4) = 8 + 1 = 9$.'
        ]
      },
      {
        type: 'comp', attach: 'Q3', title: 'Compound assignment parentheses rule',
        keywords: [['x *= y + z', 'x = x \\times (y + z)']],
        givens: [['x', '6', '', 'old value'], ['y', '3', '', ''], ['z', '2', '', '']],
        diagram: '',
        choose: {
          prompt: 'Which statement is equivalent to <code>x *= y + z;</code>?',
          options: [
            ['A', 'x = x * (y + z)'],
            ['B', 'x = x * y + z'],
            ['C', 'x = (x + y) * z']
          ],
          correct: 'A',
          why: 'Compound assignment always evaluates the entire right-hand side before applying the operator to x.'
        },
        solve: [
          'Evaluate RHS first: $y + z = 3 + 2 = 5$.',
          'Multiply old $x$ by RHS: $x = 6 \\times 5 = 30$.'
        ],
        check: [
          'Wrong grouping $6 \\times 3 + 2 = 20$ is a classic exam trap — always parenthesize the RHS!'
        ]
      }
    ]
  };
})();
