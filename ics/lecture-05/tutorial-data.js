/* Intro to CS · Lecture 5 · Problem Solving (Part 2 · Loops) + Sheet 2 Part B — think cards, Arabic summaries, levels & interactive practice. */
(function(){
  const norm = s => String(s == null ? '' : s).trim().toUpperCase();

  window.TUTORIAL = {
    key: 'ics-l5',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      sentinel: 'Sentinel-controlled loops (WHILE / DO–WHILE)',
      counter: 'Counter-controlled loops (FOR / WHILE)',
      accum: 'Accumulators (sum & product)'
    },
    q: {
      'Q5': {
        level: 1, type: 'sentinel', why: 'read first input before WHILE x != 0, then re-read at end of body',
        ar: 'في الحلقة المعتمدة على قيمة التوقف (Sentinel): نقرأ أول مدخل قبل WHILE حتى لو أدخل المستخدم 0 يخرج فوراً، ثم نكرر القراءة في نهاية جسم الحلقة.',
        practice: {
          gen: R => {
            const k = R.int(2, 4);
            const nums = [];
            for (let i = 0; i < k; i++) nums.push(R.int(2, 9));
            const last = nums[nums.length - 1];
            return { seq: [...nums, 0, R.int(2, 9)], k, lastSq: last * last };
          },
          text: v => `In Sheet 2 Q5 (square each input until <code>0</code>), suppose the user enters the sequence <code>${v.seq.join(', ')}</code>. How many squares are printed, and what is the last square printed?`,
          parts: [
            { label: 'Squares printed', unit: '', ans: v => v.k, abs: 0.01 },
            { label: 'Last square printed', unit: '', ans: v => v.lastSq, abs: 0.01 }
          ],
          hints: [
            v => `The loop stops as soon as it reads the sentinel <code>0</code> — any input after <code>0</code> is never read.`,
            v => `There are $${v.k}$ non-zero numbers before <code>0</code>; the last one squared is $${v.lastSq}$.`
          ]
        }
      },
      'Q6': {
        level: 2, type: 'counter', why: 'initialize minimum to the 1st input, then loop (n − 1) times',
        ar: 'نقرأ أول عدد ونضعه كقيمة مبدئية لـ minimum (وليس صفراً لأن الأعداد قد تكون كلها موجبة)، ثم نقارن باقي الأعداد (n−1 مرة).',
        practice: {
          gen: R => {
            const n = R.int(4, 6);
            const arr = [];
            for (let i = 0; i < n; i++) arr.push(R.int(-15, 30));
            return { n, arr, min: Math.min(...arr) };
          },
          text: v => `Trace Sheet 2 Q6 with <code>n = ${v.n}</code> and inputs <code>${v.arr.join(', ')}</code>. How many times does the <code>FOR (count = 1, count &lt; n, count + 1)</code> body execute, and what is the final <code>minimum</code>?`,
          parts: [
            { label: 'FOR iterations', unit: '', ans: v => v.n - 1, abs: 0.01 },
            { label: 'Final minimum', unit: '', ans: v => v.min, abs: 0.01 }
          ],
          hints: [
            v => `The first number is read before the loop, so <code>count</code> runs from $1$ to $${v.n - 1}$ ($n - 1$ iterations).`,
            v => `Smallest value in <code>[${v.arr.join(', ')}]</code> is $${v.min}$.`
          ]
        }
      },
      'Q7': {
        level: 2, type: 'accum', why: 'initialize product = 1 (not 0) and step counter by +2',
        ar: 'في حاصل الضرب نبدأ المتغير product = 1 (المحايد الضربي) وليس 0، ثم نزيد العداد بمقدار 2 في كل تكرار للمرور بالأعداد الفردية فقط.',
        practice: {
          gen: R => {
            const top = R.pick([5, 7, 9, 11]);
            let prod = 1, cnt = 0;
            for (let c = 1; c <= top; c += 2){ prod *= c; cnt++; }
            return { top, prod, cnt };
          },
          text: v => `Modify Sheet 2 Q7 to compute the product of all odd integers from $1$ to $${v.top}$ (<code>counter = 1; WHILE counter &lt;= ${v.top}</code>, stepping by $+2$). Find the final <code>product</code>.`,
          parts: [{ label: 'Product', unit: '', ans: v => v.prod, abs: 0.01 }],
          hints: [
            v => `List the odd numbers from $1$ to $${v.top}$: there are $${v.cnt}$ odd numbers.`,
            v => `Multiply them starting from <code>product = 1</code> to get $${v.prod}$.`
          ]
        }
      }
    },
    cards: [
      {
        type: 'sentinel', attach: 'Q5', title: 'Choosing WHILE vs DO–WHILE for a sentinel',
        keywords: [['until zero', '\\text{sentinel} = 0'], ['test first', '\\text{WHILE } x \\neq 0']],
        givens: [['\\text{sentinel}', '0', '', 'stops loop'], ['\\text{first input}', '?', '', 'read before WHILE']],
        diagram: '',
        choose: {
          prompt: 'Why does Sheet 2 Q5 use a <code>WHILE</code> loop with a priming <code>READ</code> before the loop instead of <code>DO–WHILE</code>?',
          options: [
            ['A', '\\text{So entering } 0 \\text{ exits immediately without printing } 0^2'],
            ['B', '\\text{Because DO–WHILE cannot compare against } 0'],
            ['C', '\\text{Because WHILE always runs at least once}']
          ],
          correct: 'A',
          why: 'A pre-test WHILE checks number != 0 before squaring, so the sentinel 0 is never processed as real data.'
        },
        solve: [
          'Read the first number before the loop starts.',
          'Check <code>number != 0</code>: if True, print <code>number * number</code> and read the next number.',
          'Repeat until the user enters <code>0</code>, which makes the condition False and exits cleanly.'
        ],
        check: [
          'If the very first input is 0, the body runs 0 times — correct.',
          'Every non-zero input before 0 is squared once and only once.'
        ]
      },
      {
        type: 'accum', attach: 'Q7', title: 'Product accumulator initialization & step',
        keywords: [['product', '\\text{init } = 1'], ['odd integers', '\\text{step } +2']],
        givens: [['\\text{product}_0', '1', '', 'multiplicative identity'], ['\\text{counter}_0', '1', '', 'first odd integer']],
        diagram: '',
        choose: {
          prompt: 'What happens if you mistakenly initialize <code>product = 0</code> before multiplying odd integers?',
          options: [
            ['A', '\\text{product stays } 0 \\text{ forever } (0 \\times c = 0)'],
            ['B', '\\text{It skips } 1 \\text{ and starts at } 3'],
            ['C', '\\text{It causes an infinite loop}']
          ],
          correct: 'A',
          why: 'Zero times anything is zero! Sums start at 0 (additive identity), but products MUST start at 1 (multiplicative identity).'
        },
        solve: [
          'Set <code>product = 1</code> and <code>counter = 1</code>.',
          'While <code>counter <= 15</code>: update <code>product = product * counter</code>, then <code>counter = counter + 2</code>.',
          'After <code>counter = 15</code> multiplies in, <code>counter</code> becomes 17 (> 15) and the loop exits.'
        ],
        check: [
          '8 odd integers (1, 3, 5, 7, 9, 11, 13, 15) are multiplied → $2\\,027\\,025$.',
          'Counter increases by $+2$ every pass, so the loop is guaranteed to terminate.'
        ]
      }
    ]
  };
})();
