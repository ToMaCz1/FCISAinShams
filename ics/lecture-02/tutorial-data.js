/* Intro to CS · Lecture 2 · Sheet 1 (Q1–Q3) — think cards, Arabic summaries, levels & interactive practice. */
(function(){
  const clean = s => String(s == null ? '' : s).trim().replace(/[\s_]/g, '').toUpperCase();
  const sameBin = (raw, ans) => {
    const s = clean(raw);
    if (!/^[01]+$/.test(s)) return false;
    return s.replace(/^0+/, '') === ans.replace(/^0+/, '') || (s === '0' && /^0+$/.test(ans));
  };
  const sameHex = (raw, ans) => {
    const s = clean(raw).replace(/^0X/, '');
    if (!/^[0-9A-F]+$/.test(s)) return false;
    return s.replace(/^0+/, '') === ans.replace(/^0+/, '');
  };
  const divSteps = (n, base) => {
    const H = '0123456789ABCDEF', out = [];
    let x = n;
    while (x > 0){
      const q = Math.floor(x / base), r = x % base;
      out.push(`${x} \\div ${base} = ${q}\\;(\\text{R } ${r}${r >= 10 ? ' = ' + H[r] : ''})`);
      x = q;
    }
    return out.join(',\\; ');
  };

  window.TUTORIAL = {
    key: 'ics-l2',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      hexbin: 'Hex ↔ Binary (4-bit grouping)',
      dec2base: 'Decimal → Binary / Hex (repeated division)',
      base2dec: 'Binary / Hex → Decimal (positional weights)'
    },
    q: {
      'Q1a': {
        level: 1, type: 'hexbin', why: 'each hex digit maps directly to 4 binary bits (8-4-2-1)',
        ar: 'لتحويل رقم ست عشري إلى ثنائي: نحول كل خانة ست عشرية لوحدها إلى 4 بت باستخدام الأوزان 8-4-2-1، ثم نضمهم بنفس الترتيب.',
        practice: {
          gen: R => {
            const val = R.int(0x1A0, 0xFFF);
            const hex = val.toString(16).toUpperCase();
            const bin = hex.split('').map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
            return { hex, bin };
          },
          text: v => `Convert $(${v.hex})_{16}$ to binary (spaces between 4-bit groups are optional).`,
          parts: [{ label: 'Binary value', unit: 'base 2', check: (raw, v) => sameBin(raw, v.bin) }],
          hints: [
            v => `Split <b>${v.hex}</b> into 3 separate hex digits and convert each digit into 4 bits.`,
            v => `Use weights $8, 4, 2, 1$ for each digit (remember $A=10, B=11, C=12, D=13, E=14, F=15$).`,
            v => v.hex.split('').map(c => `${c} \\to ${parseInt(c,16).toString(2).padStart(4,'0')}`).join(',\\; ') + ` $\\Rightarrow (${v.bin.replace(/(.{4})(?=.)/g,'$1\\,')})_2$.`
          ]
        }
      },
      'Q1b': {
        level: 2, type: 'dec2base', why: 'repeated division by 2; read remainders bottom-to-top',
        ar: 'لتحويل رقم عشري إلى ثنائي: نقسم على 2 بشكل متكرر حتى نصل لصفر، ثم نقرأ بواقي القسمة من أسفل لأعلى.',
        practice: {
          gen: R => {
            const n = R.int(35, 250);
            return { n, bin: n.toString(2) };
          },
          text: v => `Convert $(${v.n})_{10}$ to binary.`,
          parts: [{ label: 'Binary value', unit: 'base 2', check: (raw, v) => sameBin(raw, v.bin) }],
          hints: [
            v => `Divide ${v.n} repeatedly by 2 and keep track of each remainder (0 or 1).`,
            v => `Read the remainders from bottom to top (last remainder is the leftmost bit).`,
            v => `$${divSteps(v.n, 2)} \\Rightarrow (${v.bin})_2$.`
          ]
        }
      },
      'Q2a': {
        level: 2, type: 'dec2base', why: 'repeated division by 16; map remainders 10–15 to A–F',
        ar: 'لتحويل رقم عشري إلى ست عشري: نقسم على 16 بشكل متكرر ونحول أي باقي من 10 إلى 15 لحروف A–F، ثم نقرأ البواقي من أسفل لأعلى.',
        practice: {
          gen: R => {
            const n = R.int(260, 3500);
            return { n, hex: n.toString(16).toUpperCase() };
          },
          text: v => `Convert $(${v.n})_{10}$ to hexadecimal.`,
          parts: [{ label: 'Hex value', unit: 'base 16', check: (raw, v) => sameHex(raw, v.hex) }],
          hints: [
            v => `Divide ${v.n} repeatedly by 16 and record each remainder.`,
            v => `Remember: remainders $10\\text{–}15$ become $A, B, C, D, E, F$. Read bottom-to-top.`,
            v => `$${divSteps(v.n, 16)} \\Rightarrow (${v.hex})_{16}$.`
          ]
        }
      },
      'Q2b': {
        level: 1, type: 'hexbin', why: 'group bits in 4s from right to left (pad left with 0s)',
        ar: 'لتحويل رقم ثنائي إلى ست عشري: نقسم البتات لمجموعات من 4 من اليمين لليسار، ونحسب كل مجموعة بأوزان 8-4-2-1.',
        practice: {
          gen: R => {
            const val = R.int(0x120, 0xFFF);
            const hex = val.toString(16).toUpperCase();
            const bin = val.toString(2).padStart(12, '0');
            return { bin, hex };
          },
          text: v => `Convert $(${v.bin})_2$ to hexadecimal.`,
          parts: [{ label: 'Hex value', unit: 'base 16', check: (raw, v) => sameHex(raw, v.hex) }],
          hints: [
            v => `Split into 4-bit groups from the right: <b>${v.bin.replace(/(.{4})(?=.)/g, '$1 ')}</b>.`,
            v => `Evaluate each 4-bit group using weights $8, 4, 2, 1$ and map $10\\text{–}15 \\to A\\text{–}F$.`,
            v => v.bin.match(/.{4}/g).map(g => `${g} = ${parseInt(g,2).toString(16).toUpperCase()}`).join(',\\; ') + ` $\\Rightarrow (${v.hex})_{16}$.`
          ]
        }
      },
      'Q3a': {
        level: 2, type: 'base2dec', why: 'multiply each hex digit by powers of 16 (1, 16, 256, ...)',
        ar: 'لتحويل رقم ست عشري إلى عشري: نضرب كل خانة في 16 أس ترتيبها (بدءاً من 0 من اليمين) ونجمع النواتج.',
        practice: {
          gen: R => {
            const val = R.int(0x110, 0x9FF);
            const hex = val.toString(16).toUpperCase();
            return { hex, val };
          },
          text: v => `Convert $(${v.hex})_{16}$ to decimal.`,
          parts: [{ label: 'Decimal value', unit: 'base 10', ans: v => v.val, abs: 0.01 }],
          hints: [
            v => `Write the weights $16^2 = 256,\\; 16^1 = 16,\\; 16^0 = 1$ under the 3 digits of ${v.hex}.`,
            v => `Replace any letter ($A=10 \\dots F=15$) and multiply each digit by its weight.`,
            v => {
              const d = v.hex.split('').map(c => parseInt(c, 16));
              return `$${d[0]}\\times 256 + ${d[1]}\\times 16 + ${d[2]}\\times 1 = ${d[0]*256} + ${d[1]*16} + ${d[2]} = ${v.val}$.`;
            }
          ]
        }
      },
      'Q3b': {
        level: 1, type: 'base2dec', why: 'add the powers of 2 (1, 2, 4, 8, 16, 32) where the bit is 1',
        ar: 'لتحويل رقم ثنائي إلى عشري: نضع أوزان قوى الاثنين (1، 2، 4، 8، 16، 32...) من اليمين لليسار ونجمع الأوزان التي تحتها 1 فقط.',
        practice: {
          gen: R => {
            const val = R.int(17, 63);
            return { val, bin: val.toString(2) };
          },
          text: v => `Convert $(${v.bin})_2$ to decimal.`,
          parts: [{ label: 'Decimal value', unit: 'base 10', ans: v => v.val, abs: 0.01 }],
          hints: [
            v => `Write the bit weights $1, 2, 4, 8, 16, 32$ from right to left under ${v.bin}.`,
            v => `Add only the weights that correspond to a 1 bit.`,
            v => {
              const bits = v.bin.split(''), terms = [];
              bits.forEach((b, i) => { if (b === '1') terms.push(1 << (bits.length - 1 - i)); });
              return `$${terms.join(' + ')} = ${v.val}$.`;
            }
          ]
        }
      }
    },
    cards: [
      {
        type: 'hexbin', attach: 'Q1a', title: 'Hex ↔ Binary using 4-bit grouping',
        keywords: [['1 hex digit', '4\\text{ binary bits}'], ['group from right', '8\\text{-}4\\text{-}2\\text{-}1']],
        givens: [['(FEED)_{16}', 'F=15, E=14, D=13', '', '4 digits → 16 bits']],
        diagram: '',
        choose: {
          q: 'How many binary bits represent each hexadecimal digit?',
          options: ['2\\text{ bits}', '4\\text{ bits}\\;(2^4=16)', '8\\text{ bits}'],
          correct: 1,
          why: 'Because $16 = 2^4$, every hex digit (0–F) maps to an exact 4-bit binary group using weights 8-4-2-1.'
        },
        steps: [
          'Convert each hex digit to decimal ($A=10 \\dots F=15$).',
          'Write each digit as 4 binary bits using weights 8, 4, 2, 1 (keep leading 0s).',
          'Join the 4-bit groups in order. (For Binary → Hex, group in 4s from the right!)'
        ]
      },
      {
        type: 'dec2base', attach: 'Q2a', title: 'Decimal → Binary / Hex by repeated division',
        keywords: [['Decimal → base b', '\\text{divide by } b'], ['remainders', '\\text{bottom} \\to \\text{top}']],
        givens: [['(856)_{10}', 'b = 16', '', '856 \\div 16 = 53\\text{ R }8']],
        diagram: '',
        choose: {
          q: 'In what order do you read the remainders after repeated division?',
          options: ['\\text{Top to bottom}', '\\text{Bottom to top}', '\\text{Largest first}'],
          correct: 1,
          why: 'The first remainder is the rightmost digit (least significant) and the last remainder is the leftmost digit, so read bottom-to-top.'
        },
        steps: [
          'Divide repeatedly by the target base ($2$ for binary, $16$ for hex).',
          'Record each remainder (for base 16, replace $10\\text{–}15$ with $A\\text{–}F$).',
          'Stop at quotient 0 and read remainders from bottom to top.'
        ]
      },
      {
        type: 'base2dec', attach: 'Q3a', title: 'Binary / Hex → Decimal by positional weights',
        keywords: [['Hex → Decimal', '\\sum d_i \\cdot 16^i'], ['Binary → Decimal', '\\sum b_i \\cdot 2^i']],
        givens: [['(28B)_{16}', 'B = 11', '', '256,\\;16,\\;1']],
        diagram: '',
        choose: {
          q: 'What are the positional weights of a 3-digit hex number from left to right?',
          options: ['100,\\;10,\\;1', '256,\\;16,\\;1', '4,\\;2,\\;1'],
          correct: 1,
          why: 'Hexadecimal is base 16, so weights from right to left are $16^0=1,\\;16^1=16,\\;16^2=256$.'
        },
        steps: [
          'Write the base powers from right to left starting at power 0.',
          'Multiply each digit by its weight (converting $A\\text{–}F$ to $10\\text{–}15$).',
          'Sum the products to obtain the base-10 value.'
        ]
      }
    ]
  };
})();
