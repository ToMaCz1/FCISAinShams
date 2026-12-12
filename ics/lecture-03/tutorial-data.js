/* Intro to CS · Lecture 3 · Sheet 1 (Q4–Q8) — think cards, Arabic summaries, levels & interactive practice. */
(function(){
  const clean = s => String(s == null ? '' : s).trim().replace(/[\s_]/g, '').toUpperCase();
  const sameBin = (raw, ans) => {
    const s = clean(raw);
    if (!/^[01]+$/.test(s)) return false;
    return s.replace(/^0+/, '') === ans.replace(/^0+/, '') || (s === '0' && /^0+$/.test(ans));
  };
  const sameExactBin = (raw, ans) => clean(raw) === ans;
  const sameHex = (raw, ans) => {
    const s = clean(raw).replace(/^0X/, '');
    if (!/^[0-9A-F]+$/.test(s)) return false;
    return s.replace(/^0+/, '') === ans.replace(/^0+/, '');
  };

  window.TUTORIAL = {
    key: 'ics-l3',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      signmag: 'Sign-magnitude representation',
      twos: "2's complement representation & subtraction",
      add: 'Binary & Hexadecimal addition'
    },
    q: {
      'Q4': {
        level: 1, type: 'signmag', why: '1 sign bit (0) + (n − 1) magnitude bits (all 1s) → 2^(n−1) − 1',
        ar: 'في تمثيل الإشارة والمقدار لعدد من n بت: نخصص 1 بت للإشارة (0 للموجب) والباقي (n−1) بت للمقدار، فأكبر عدد موجب هو 2^(n−1) − 1.',
        practice: {
          gen: R => { const n = R.pick([4, 5, 6, 7, 8]); return { n, ans: (1 << (n - 1)) - 1 }; },
          text: v => `Using $${v.n}$ bits in <b>sign-magnitude</b> format, what is the largest positive decimal number you can represent?`,
          parts: [{ label: 'Largest positive', unit: 'base 10', ans: v => v.ans, abs: 0.01 }],
          hints: [
            v => `1 bit is reserved for the sign ($0$), leaving $${v.n - 1}$ bits for the magnitude.`,
            v => `Use the formula $2^{n-1} - 1$ with $n = ${v.n}$.`,
            v => `$2^{${v.n - 1}} - 1 = ${1 << (v.n - 1)} - 1 = ${v.ans}$.`
          ]
        }
      },
      'Q5': {
        level: 1, type: 'signmag', why: 'sign bit 1 for negative + binary of magnitude',
        ar: 'لتمثيل عدد سالب بطريقة الإشارة والمقدار: نضع 1 في أقصى اليسار (للإشارة السالبة) ثم نكتب القيمة المطلقة بالثنائي.',
        practice: {
          gen: R => {
            const m = R.int(3, 15);
            const bin = '1' + m.toString(2).padStart(4, '0');
            return { m, bin };
          },
          text: v => `Write $(- ${v.m})_{10}$ in <b>5-bit sign-magnitude</b> binary format (1 sign bit + 4 magnitude bits).`,
          parts: [{ label: '5-bit binary', unit: 'base 2', check: (raw, v) => sameExactBin(raw, v.bin) }],
          hints: [
            v => `Negative number → leftmost sign bit is <b>1</b>.`,
            v => `Convert the magnitude $${v.m}$ into 4 binary bits.`,
            v => `$${v.m} = (${v.m.toString(2).padStart(4,'0')})_2$, prepend sign bit 1 $\\Rightarrow (${v.bin})_2$.`
          ]
        }
      },
      'Q6': {
        level: 1, type: 'signmag', why: 'MSB gives sign (1 = −), remaining bits give magnitude',
        ar: 'نقرأ أقصى بت على اليسار لمعرفة الإشارة (1 يعني سالب)، ثم نحول باقي البتات إلى عشري لمعرفة المقدار.',
        practice: {
          gen: R => {
            const m = R.int(5, 29);
            const bin = '1' + m.toString(2).padStart(5, '0');
            return { bin, ans: -m };
          },
          text: v => `Given the 6-bit <b>sign-magnitude</b> binary number $(${v.bin})_2$, find its decimal value (include the minus sign).`,
          parts: [{ label: 'Decimal value', unit: 'base 10', ans: v => v.ans, abs: 0.01 }],
          hints: [
            v => `The leftmost bit is 1, so the number is negative.`,
            v => `Convert the remaining 5 magnitude bits <b>${v.bin.slice(1)}</b> to decimal using weights $16, 8, 4, 2, 1$.`,
            v => `Magnitude $= ${-v.ans}$, with negative sign $\\Rightarrow ${v.ans}$.`
          ]
        }
      },
      'Q7': {
        level: 2, type: 'twos', why: 'MSB has negative weight −2^(n−1), or take 2\'s complement for magnitude',
        ar: 'في المكمل الثنائي: وزن أقصى بت على اليسار سالب (−2^(n−1)) وباقي الأوزان موجبة، أو نأخذ المكمل الثنائي لمعرفة المقدار السالب.',
        practice: {
          gen: R => {
            const val = -R.int(3, 15);
            const bin = (32 + val).toString(2).padStart(5, '0');
            return { bin, val };
          },
          text: v => `Given the 5-bit <b>2's complement</b> number $(${v.bin})_2$, find its decimal value.`,
          parts: [{ label: 'Decimal value', unit: 'base 10', ans: v => v.val, abs: 0.01 }],
          hints: [
            v => `Use 5-bit 2's complement weights: $-16, 8, 4, 2, 1$.`,
            v => `Add $-16$ (since MSB is 1) plus the positive weights under each 1 bit.`,
            v => {
              const w = [-16, 8, 4, 2, 1], terms = [];
              v.bin.split('').forEach((b, i) => { if (b === '1') terms.push(w[i]); });
              return `$${terms.join(' + ').replace(/\+ -/g, '- ')} = ${v.val}$.`;
            }
          ]
        }
      },
      'Q8a': {
        level: 2, type: 'add', why: 'align bits from right, 1+1 = 0 carry 1, 1+1+1 = 1 carry 1',
        ar: 'نجمع الثنائي من اليمين لليسار مع مراعاة الحمل: 1+1 = 0 والحمل 1، و 1+1+1 = 1 والحمل 1.',
        practice: {
          gen: R => {
            const a = R.int(20, 110), b = R.int(20, 110);
            return { a, b, ba: a.toString(2).padStart(7, '0'), bb: b.toString(2).padStart(7, '0'), sum: (a + b).toString(2) };
          },
          text: v => `Calculate $(${v.ba})_2 + (${v.bb})_2$ in binary.`,
          parts: [{ label: 'Binary sum', unit: 'base 2', check: (raw, v) => sameBin(raw, v.sum) }],
          hints: [
            v => `Add column by column from right to left using $1+1=(10)_2$ and $1+1+1=(11)_2$.`,
            v => `Double check in decimal: $${v.a} + ${v.b} = ${v.a + v.b}$.`,
            v => `$(${v.a + v.b})_{10} = (${v.sum})_2$.`
          ]
        }
      },
      'Q8b': {
        level: 2, type: 'add', why: 'add hex columns in base 10; if ≥ 16, subtract 16 and carry 1',
        ar: 'في الجمع الست عشري نجمع كل عمود بالعشري؛ لو الناتج ≥ 16 نطرح منه 16 ونرحّل 1 للخانة التالية.',
        practice: {
          gen: R => {
            const a = R.int(0x120, 0x7FF), b = R.int(0x120, 0x7FF);
            return { ha: a.toString(16).toUpperCase(), hb: b.toString(16).toUpperCase(), sum: (a + b).toString(16).toUpperCase() };
          },
          text: v => `Calculate $(${v.ha})_{16} + (${v.hb})_{16}$ in hexadecimal.`,
          parts: [{ label: 'Hex sum', unit: 'base 16', check: (raw, v) => sameHex(raw, v.sum) }],
          hints: [
            v => `Add each column from right to left using $A=10 \\dots F=15$.`,
            v => `Whenever a column sum is $\\ge 16$, write $(\\text{sum} - 16)$ in hex and carry 1 to the next column.`,
            v => `$(${v.ha})_{16} + (${v.hb})_{16} = (${v.sum})_{16}$.`
          ]
        }
      },
      'Q8c': {
        level: 3, type: 'twos', why: 'match bit widths → 2\'s complement of second → add → drop carry if +ve',
        ar: 'للطرح بالمكمل الثنائي: نساوي عدد البتات، نأخذ المكمل الثنائي للعدد الثاني، ثم نجمع؛ وجود حمل إضافي يعني الناتج موجب ونحذف الحمل.',
        practice: {
          gen: R => {
            const a = R.int(10, 25), b = R.int(3, a - 2);
            const ba = a.toString(2).padStart(5, '0'), bb = b.toString(2).padStart(5, '0');
            const tc = ((32 - b) & 31).toString(2).padStart(5, '0');
            const diff = a - b, bdiff = diff.toString(2).padStart(5, '0');
            return { a, b, ba, bb, tc, diff, bdiff };
          },
          text: v => `Perform $(${v.a})_{10} - (${v.b})_{10}$ in 5-bit binary using 2's complement. Enter the 5-bit binary result (after discarding the carry) and its decimal value.`,
          parts: [
            { label: 'Binary result', unit: 'base 2', check: (raw, v) => sameBin(raw, v.bdiff) },
            { label: 'Decimal check', unit: 'base 10', ans: v => v.diff, abs: 0.01 }
          ],
          hints: [
            v => `Write both in 5 bits: $${v.a} = (${v.ba})_2$ and $${v.b} = (${v.bb})_2$.`,
            v => `2's complement of $(${v.bb})_2$ is $(${v.tc})_2$. Now add $(${v.ba})_2 + (${v.tc})_2$.`,
            v => `Sum is $1\\,${v.bdiff}$; discard the extra carry 1 $\\Rightarrow (${v.bdiff})_2 = (${v.diff})_{10}$.`
          ]
        }
      }
    },
    cards: [
      {
        type: 'twos', attach: 'Q7', title: "Converting 2's complement to decimal",
        keywords: [['MSB = 1', '\\text{negative}'], ['fast weights', '-2^{n-1},\\; 2^{n-2},\\; \\dots,\\; 1']],
        givens: [['(10101)_2', 'n = 5', '', 'weights: -16, 8, 4, 2, 1']],
        diagram: '',
        choose: {
          q: "What is the weight of the leftmost bit in a 5-bit 2's complement number?",
          options: ['+16', '-16', '-32'],
          correct: 1,
          why: "In $n$-bit 2's complement, the MSB weight is $-2^{n-1}$. For $n = 5$, that is $-2^4 = -16$."
        },
        steps: [
          'Write the weights $-16, 8, 4, 2, 1$ under the 5 bits.',
          'Add the weights under every 1 bit: $-16 + 4 + 1 = -11$.',
          'Alternative check: flip bits after the rightmost 1 to get magnitude $(01011)_2 = 11$, then attach the minus sign → $-11$.'
        ]
      },
      {
        type: 'twos', attach: 'Q8c', title: "Binary subtraction using 2's complement",
        keywords: [['equal width', '\\text{pad left with } 0\\text{s}'], ['extra carry', '\\text{discard} \\implies +\\text{ve}']],
        givens: [['A - B', 'A + (\\text{2\'s comp of } B)', '', 'same bit length']],
        diagram: '',
        choose: {
          q: "After adding $A + (\\text{2's comp of } B)$, an extra carry bit appears beyond the $n$ bits. What does it mean?",
          options: ['\\text{Discard carry; result is } +\\text{ve}', '\\text{Result is } -\\text{ve}', '\\text{Add 1 again}'],
          correct: 0,
          why: "An extra carry bit (length $n+1$) always means the result is positive — discard the carry and read the remaining $n$ bits."
        },
        steps: [
          'Convert both numbers to binary and pad with leading 0s so they have the same bit width.',
          "Keep the first number unchanged and take the 2's complement of the second number.",
          'Add them: extra carry → drop carry (+ve); no extra carry → result is −ve in 2\'s complement.'
        ]
      }
    ]
  };
})();
