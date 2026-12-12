/* Intro to CS · Lecture 4 · Problem Solving (Part 1) + Sheet 2 Part A — think cards, Arabic summaries, levels & interactive practice. */
(function(){
  const norm = s => String(s == null ? '' : s).trim().toLowerCase();

  window.TUTORIAL = {
    key: 'ics-l4',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      seq: 'Sequence & I-P-O tracing',
      sel: 'Selection (IF–ELSE, MOD, Overtime)',
      ladder: 'IF–ELSE IF ladder & Nested IF'
    },
    q: {
      'Q1': {
        level: 1, type: 'sel', why: 'match plan_number (1–4) with a CASE / IF–ELSE IF statement',
        ar: 'نقرأ رقم الخطة الطبية ونستخدم جملة CASE (أو IF–ELSE IF) لطباعة الخصم المقابل لكل رقم أو رسالة خطأ لأي رقم خارج 1–4.',
        practice: {
          gen: R => {
            const plans = [
              { n: 1, d: 0 },
              { n: 2, d: 4.65 },
              { n: 3, d: 7.85 },
              { n: 4, d: 5.5 }
            ];
            return R.pick(plans);
          },
          text: v => `In Sheet 2 Q1, if the employee chooses <b>Plan ${v.n}</b>, what is the payroll deduction in dollars? (Enter <code>0</code> if no deduction.)`,
          parts: [{ label: 'Deduction', unit: '$', ans: v => v.d, abs: 0.01 }],
          hints: [
            v => `Check the table: Plan 1 = 0, Plan 2 = 4.65, Plan 3 = 7.85, Plan 4 = 5.50.`,
            v => `For Plan ${v.n}, the deduction is $${v.d}$.`
          ]
        }
      },
      'Q2': {
        level: 2, type: 'sel', why: 'a is a multiple of b when (a MOD b) = 0; overtime uses 1.5× only on (hours − 40)',
        ar: 'العدد الأول مضاعف للثاني إذا كان باقي القسمة (MOD) يساوي صفراً. وفي الأجر الإضافي نضرب الساعات الزائدة عن 40 فقط في 1.5.',
        practice: {
          gen: R => {
            const rate = R.pick([20, 40, 60, 80, 100]);
            const over = R.int(0, 2) > 0;
            const hrs = over ? R.int(42, 60) : R.int(20, 40);
            const pay = over ? rate * (40 + 1.5 * (hrs - 40)) : rate * hrs;
            return { rate, hrs, over, pay };
          },
          text: v => `Using Lecture 4 Slide 29's overtime algorithm (hours over 40 paid at $1.5\\times$ rate), find <code>pay</code> when <code>hours = ${v.hrs}</code> and <code>rate = ${v.rate}</code>.`,
          parts: [{ label: 'Total pay', unit: '', ans: v => v.pay, abs: 0.01 }],
          hints: [
            v => `Check the condition <code>hours &gt; 40</code>: is $${v.hrs} > 40$?`,
            v => v.over
              ? `True! Overtime hours $= ${v.hrs} - 40 = ${v.hrs - 40}$. Use $\\text{pay} = ${v.rate} \\times (40 + 1.5 \\times ${v.hrs - 40})$.`
              : `False! No overtime: $\\text{pay} = ${v.rate} \\times ${v.hrs}$.`,
            v => `$\\text{pay} = ${v.pay}$.`
          ]
        }
      },
      'Q3': {
        level: 2, type: 'ladder', why: 'compare three numbers with <= so ties are handled properly',
        ar: 'لإيجاد أصغر ثلاثة أعداد نستخدم شروطاً متداخلة أو IF–ELSE IF مع المعامل <= حتى لا نخطئ عند تساوي عددين.',
        practice: {
          gen: R => {
            const a = R.int(1, 35), b = R.int(1, 35), c = R.int(1, 35);
            return { a, b, c, ans: Math.min(a, b, c) };
          },
          text: v => `Trace Sheet 2 Q3 (smallest of three integers) with <code>a = ${v.a}</code>, <code>b = ${v.b}</code>, <code>c = ${v.c}</code>. What value is printed?`,
          parts: [{ label: 'Smallest', unit: '', ans: v => v.ans, abs: 0.01 }],
          hints: [
            v => `Test if $a \\le b$ and $a \\le c$; if not, test $b \\le a$ and $b \\le c$; otherwise $c$.`,
            v => `The smallest of $${v.a}, ${v.b}, ${v.c}$ is $${v.ans}$.`
          ]
        }
      },
      'Q4': {
        level: 1, type: 'ladder', why: 'IF–ELSE IF checks top to bottom and stops at the first true branch',
        ar: 'سلم IF–ELSE IF يفحص الشروط من الأعلى للأسفل، وبمجرد تحقق أول شرط صحيح ينفذ فرعه ويتجاهل باقي السلم.',
        practice: {
          gen: R => {
            const sc = R.int(45, 99);
            const gr = sc >= 90 ? 'A' : sc >= 80 ? 'B' : sc >= 70 ? 'C' : sc >= 60 ? 'D' : 'F';
            return { sc, gr };
          },
          text: v => `Trace Sheet 2 Q4's grading ladder for <code>score = ${v.sc}</code>. What letter grade (A, B, C, D, or F) is printed?`,
          parts: [{ label: 'Letter grade', unit: 'A–F', check: (raw, v) => norm(raw) === v.gr.toLowerCase() }],
          hints: [
            v => `Check thresholds top-down: $\\ge 90$ (A), $\\ge 80$ (B), $\\ge 70$ (C), $\\ge 60$ (D), else F.`,
            v => `$${v.sc}$ first triggers branch <b>${v.gr}</b>.`
          ]
        }
      }
    },
    cards: [
      {
        type: 'sel', attach: 'Q2', title: 'Overtime pay decision logic (Slide 29)',
        keywords: [['over 40 hours', 'H > 40'], ['1.5x overtime', '1.5 \\times R \\times (H - 40)']],
        givens: [['H', '50', 'hrs', 'exceeds 40'], ['R', '100', '', 'hourly rate'], ['\\text{pay}', '?', '', 'total pay']],
        diagram: '',
        choose: {
          prompt: 'If an employee works $H = 50$ hours at rate $R = 100$, which formula computes total pay?',
          options: [
            ['A', '100 \\times (40 + 1.5 \\times 10) = 5500'],
            ['B', '100 \\times 1.5 \\times 50 = 7500'],
            ['C', '100 \\times 50 = 5000']
          ],
          correct: 'A',
          why: 'Only the 10 extra hours $(50 - 40)$ are paid at $1.5\\times$ rate; the first 40 hours stay at the regular rate.'
        },
        solve: [
          'Evaluate the condition: is $H = 50 > 40$? Yes → take the TRUE branch.',
          'Split hours: regular $= 40$ hours, overtime $= 50 - 40 = 10$ hours.',
          'Compute total pay: $100 \\times 40 + 100 \\times 1.5 \\times 10 = 4000 + 1500 = 5500$.'
        ],
        check: [
          'Without overtime, 50 hours would pay $5000$; with overtime it must be higher ($5500 > 5000$).',
          'Check factored form: $100 \\times (40 + 15) = 5500$ matches.'
        ]
      },
      {
        type: 'ladder', attach: 'Q4', title: 'Tracing an IF – ELSE IF ladder',
        keywords: [['top downward', '\\text{check in order}'], ['first true branch', '\\text{execute and stop}']],
        givens: [['\\text{score}', '76', '', 'quiz score'], ['\\text{grade}', '?', '', 'A, B, C, D, or F']],
        diagram: '',
        choose: {
          prompt: 'For $\\text{score} = 76$, how many conditions are checked before the ladder exits?',
          options: [
            ['A', '3 \\text{ conditions } (\\ge 90,\\; \\ge 80,\\; \\ge 70)'],
            ['B', '4 \\text{ conditions } (\\ge 90,\\; \\ge 80,\\; \\ge 70,\\; \\ge 60)'],
            ['C', '5 \\text{ branches (all of them)}']
          ],
          correct: 'A',
          why: '$76 \\ge 90$ is False, $76 \\ge 80$ is False, $76 \\ge 70$ is True → prints Grade C and skips the remaining branches.'
        },
        solve: [
          'Branch 1: $76 \\ge 90$ is False → move down.',
          'Branch 2: $76 \\ge 80$ is False → move down.',
          'Branch 3: $76 \\ge 70$ is True! Print "Grade: C" and jump straight to ENDIF.'
        ],
        check: [
          '76 lies in $[70, 79]$, which matches Grade C in the table.',
          'Lower branches ($\\ge 60$ and ELSE) are never evaluated once a true branch runs.'
        ]
      }
    ]
  };
})();
