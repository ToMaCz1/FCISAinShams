/* Physics 1 · Lecture 5 · Tutorial 5 (Circular motion, Ch. 4) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards) · assets/practice.js (practice)
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: an in-between value first (ω, a unit change, or a_c before v).
     Hard = stages (a projectile, then a circle) or splitting a vector given in î, ĵ along the radius.   long = about 4+ separate calculations.
   g = 9.8 m/s² (the lecture's value). Source: the 2025 Tutorial 5 answer sheet (questions printed on it).
   Translations (ar) and hints are study aids (AI-assisted). The worked solutions on the page stay lecture-only. */
(function(){
  const T = String.raw, D = Math.PI / 180, G = 9.8;
  const N = x => {                                        // short display number (KaTeX-safe)
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    return String(+x.toFixed(a >= 100 ? 1 : a >= 1 ? 2 : 3));
  };
  const cos = d => Math.cos(d * D), sin = d => Math.sin(d * D);
  const sg = v => v < 0 ? '-' : '+';

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const q1 = v => { const ac = v.v * v.v / v.r; return { ac, a: Math.hypot(ac, v.at), dirA: Math.atan(ac / v.at) / D }; };
  const q2 = v => { const ac = -v.ax * sin(v.ph) + v.ay * cos(v.ph); return { ac, sp: Math.sqrt(ac * v.r), tg: v.ax * cos(v.ph) + v.ay * sin(v.ph) }; };
  const q3 = v => { const om = 2 * Math.PI * v.n, rm = v.rc / 100; return { om, rm, ac: om * om * rm }; };
  const q4 = v => { const ac = v.a * cos(v.th); return { ac, sp: Math.sqrt(ac * v.r), atg: v.a * sin(v.th) }; };
  const q5 = v => { const tf = Math.sqrt(2 * v.H / G), sp = v.D / tf; return { tf, sp, ac: sp * sp / v.r }; };

  /* ---------- tiny diagrams for the thinking cards (currentColor = theme text) ---------- */
  const svg = body => `<svg viewBox="0 0 280 170" width="280" height="170" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar5" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const DG = {
    total: svg(`<circle cx="90" cy="90" r="62" fill="none" stroke-width="1"/><circle cx="90" cy="90" r="2.5" stroke="none"/><circle cx="152" cy="90" r="4" stroke="none"/>
      <line x1="152" y1="90" x2="152" y2="40" stroke-width="2" marker-end="url(#ar5)"/><text x="158" y="48" stroke="none">a_t = 0.6 (along v)</text>
      <line x1="152" y1="90" x2="100" y2="90" stroke-width="2" marker-end="url(#ar5)"/><text x="104" y="104" stroke="none">a_c = v²/r</text>
      <line x1="152" y1="90" x2="105" y2="50" stroke-width="2.6" marker-end="url(#ar5)"/><text x="94" y="42" stroke="none">a</text><text x="170" y="140" stroke="none">r = 20 m, v = 4 m/s</text>`),
    vecSplit: svg(`<line x1="100" y1="14" x2="100" y2="150" stroke-dasharray="3 3" stroke-width=".7" opacity=".6"/><circle cx="100" cy="14" r="3" stroke="none"/>
      <line x1="100" y1="14" x2="160" y2="94" stroke-width="1.4"/><circle cx="160" cy="94" r="6" fill="none"/><text x="106" y="44" stroke="none">36.9°</text>
      <line x1="160" y1="94" x2="125" y2="63" stroke-width="2.4" marker-end="url(#ar5)"/><text x="112" y="80" stroke="none">a</text>
      <line x1="160" y1="94" x2="200" y2="64" stroke-width="1.6" marker-end="url(#ar5)" opacity=".7"/><text x="204" y="64" stroke="none">v (tangent)</text>
      <text x="170" y="120" stroke="none">a_c: along the rope</text><text x="170" y="134" stroke="none">to the pivot</text>`),
    ucm: svg(`<circle cx="100" cy="88" r="58" fill="none" stroke-width="1"/><circle cx="100" cy="88" r="2.5" stroke="none"/><line x1="100" y1="88" x2="158" y2="88" stroke-width="1"/>
      <text x="112" y="82" stroke="none">r = 2.06 cm</text><circle cx="158" cy="88" r="4" stroke="none"/><line x1="158" y1="88" x2="158" y2="44" stroke-width="2" marker-end="url(#ar5)"/><text x="164" y="52" stroke="none">v</text>
      <line x1="158" y1="88" x2="122" y2="88" stroke-width="2" marker-end="url(#ar5)" transform="translate(0,12)"/><text x="118" y="114" stroke="none">a_c</text><text x="176" y="140" stroke="none">4 rev each second</text>`),
    angSplit: svg(`<circle cx="100" cy="100" r="62" fill="none" stroke-dasharray="4 5" stroke-width="1"/><circle cx="100" cy="100" r="2.5" stroke="none"/>
      <line x1="100" y1="100" x2="121" y2="42" stroke-width="1"/><circle cx="121" cy="42" r="4" stroke="none"/><line x1="121" y1="42" x2="131" y2="98" stroke-width="2.4" marker-end="url(#ar5)"/>
      <text x="136" y="92" stroke="none">a = 15</text><text x="94" y="74" stroke="none">30°</text><line x1="121" y1="42" x2="166" y2="58" stroke-width="1.6" marker-end="url(#ar5)" opacity=".7"/><text x="170" y="60" stroke="none">v</text>
      <text x="168" y="120" stroke="none">a cos30° → a_c</text><text x="168" y="134" stroke="none">a sin30° → a_t</text>`),
    release: svg(`<line x1="20" y1="150" x2="270" y2="150" stroke-width="1.2"/><ellipse cx="70" cy="40" rx="40" ry="10" fill="none" stroke-width="1"/><circle cx="110" cy="40" r="4" stroke="none"/>
      <path d="M110,40 Q190,44 230,150" fill="none" stroke-dasharray="4 4" stroke-width="1.2"/><line x1="110" y1="40" x2="110" y2="150" stroke-dasharray="2 3" stroke-width=".7" opacity=".6"/>
      <text x="116" y="100" stroke="none">1.20 m</text><text x="150" y="164" stroke="none">2.00 m</text><text x="20" y="24" stroke="none">r = 0.300 m, string breaks</text><text x="150" y="60" stroke="none">v = ? (horizontal)</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l5',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: { total: 'Tangential + centripetal → total acceleration', vecSplit: 'Total a (î, ĵ) → radial part → speed', ucm: 'Revolutions per second → centripetal acceleration',
             angSplit: 'Total a at an angle → its two parts and the speed', release: 'String breaks: projectile → speed → centripetal acceleration' },
    q: {
      1: { level: 2, why: 'tangential part straight from the question, centripetal part from v²/r, then add them at 90° and find the angle', long: true, type: 'total',
        ar: T`سيارة تزداد سرعتها بمعدل 0.600 m/s² وتسير على طريق دائري نصف قطره 20.0 m. عندما تكون السرعة اللحظية للسيارة 4.00 m/s، أوجد (a) مركبة التسارع المماسي، (b) مركبة التسارع المركزي، (c) مقدار واتجاه التسارع الكلي.`,
        practice: {
          gen: R => { const v = { at: R.step(0.2, 3, 0.1), r: R.int(5, 60), v: R.step(2, 15, 0.5) }; Object.assign(v, q1(v)); return v.ac < 0.1 ? null : v; },
          text: v => T`A car whose speed is increasing at ${v.at} m/s² goes round a circle of radius ${v.r} m. When its speed is ${v.v} m/s, find (a) $a_t$, (b) $a_c$, (c) the magnitude of the total acceleration and its angle measured from the velocity toward the centre.`,
          parts: [ { label: '(a) a_t', unit: 'm/s²', ans: v => v.at }, { label: '(b) a_c', unit: 'm/s²', ans: v => v.ac }, { label: '(c) |a|', unit: 'm/s²', ans: v => v.a },
                   { label: '(c) angle', unit: '°', ans: v => v.dirA, abs: 0.2 } ],
          hints: [
            v => T`"speed is increasing at a rate of ${v.at} m/s²" → $a_t = \Delta v/\Delta t = ${v.at}$ m/s². "circular road of radius" → $r$. "instantaneous speed" → the $v$ in $a_c = v^2/r$.`,
            v => T`$a_c = \dfrac{v^2}{r}$, then $|\vec a| = \sqrt{a_t^2 + a_c^2}$ (they are at 90°), and the angle from $\vec v$: $\tan^{-1}(a_c/a_t)$.`,
            v => T`$a_c = \dfrac{${v.v}^2}{${v.r}} = ${N(v.ac)}$ m/s². $|\vec a| = \sqrt{${v.at}^2 + ${N(v.ac)}^2} = ${N(v.a)}$ m/s². Angle $= \tan^{-1}\!\left(\dfrac{${N(v.ac)}}{${v.at}}\right) = ${N(v.dirA)}^\circ$ inward from the path.` ] } },

      2: { level: 3, why: 'split a vector given in î and ĵ along the rope, then find the speed', type: 'vecSplit',
        ar: T`كرة تتأرجح في دائرة رأسية في نهاية حبل طوله 1.50 m. عندما تكون الكرة قد تجاوزت أدنى نقطة بزاوية 36.9° وهي صاعدة، يكون تسارعها الكلي $(-22.5\hat{\imath} + 20.2\hat{\jmath})$ m/s². في هذه اللحظة، (a) ارسم مخططًا متجهيًا يبيّن مركبات تسارعها، (b) أوجد مقدار تسارعها القطري (المركزي)، (c) أوجد سرعة الكرة (المقدار والاتجاه).`,
        practice: {
          gen: R => { const v = { ph: R.step(20, 60, 5), r: R.step(0.5, 3, 0.25) }; const ac0 = R.step(8, 40, 0.5), at0 = R.step(-10, 10, 0.5);
                      v.ax = +(-ac0 * sin(v.ph) + at0 * cos(v.ph)).toFixed(1); v.ay = +(ac0 * cos(v.ph) + at0 * sin(v.ph)).toFixed(1);
                      Object.assign(v, q2(v)); return v.ac < 3 ? null : v; },
          text: v => T`A ball swings in a vertical circle on a rope ${v.r} m long. When it is ${v.ph}° past the lowest point on its way up (on the right), its total acceleration is $(${v.ax}\hat{\imath} ${sg(v.ay)} ${Math.abs(v.ay)}\hat{\jmath})$ m/s². Find (b) the radial acceleration and (c) the speed.`,
          parts: [ { label: '(b) a_c', unit: 'm/s²', ans: v => v.ac }, { label: '(c) v', unit: 'm/s', ans: v => v.sp } ],
          hints: [
            v => T`"radial acceleration" → $a_c$: the part of $\vec a$ along the rope, toward the pivot. "${v.ph}° past the lowest point" → the rope makes ${v.ph}° with the vertical. "speed" → from $a_c = v^2/r$.`,
            v => T`Toward the pivot is up-left: $(-\sin ${v.ph}^\circ,\ \cos ${v.ph}^\circ)$. So $a_c = -a_x\sin ${v.ph}^\circ + a_y\cos ${v.ph}^\circ$ (the sheet writes $\sin$ of ${v.ph}° as $\cos$ of ${90 - v.ph}°$). Then $v = \sqrt{a_c r}$.`,
            v => T`$a_c = ${N(-v.ax)}\sin ${v.ph}^\circ + (${v.ay})\cos ${v.ph}^\circ = ${N(v.ac)}$ m/s². $v = \sqrt{${N(v.ac)} \times ${v.r}} = ${N(v.sp)}$ m/s, tangent, ${v.ph}° above the horizontal.` ] } },

      3: { level: 2, why: 'cm → m and ω = 2πf first, then ω²r', type: 'ucm',
        ar: T`جسيم يتحرك بسرعة ثابتة في مسار دائري نصف قطره 2.06 cm. إذا كان الجسيم يصنع أربع دورات في كل ثانية، فما مقدار تسارعه؟`,
        practice: {
          gen: R => { const v = { rc: R.step(1, 12, 0.02), n: R.int(1, 8) }; return Object.assign(v, q3(v)); },
          text: v => T`A particle moves at a constant speed in a circle of radius ${v.rc} cm and makes ${v.n} revolution${v.n > 1 ? 's' : ''} each second. Find its angular speed ω and the magnitude of its acceleration.`,
          parts: [ { label: 'ω', unit: 'rad/s', ans: v => v.om }, { label: 'a_c', unit: 'm/s²', ans: v => v.ac } ],
          hints: [
            v => T`"constant speed" → uniform: only $a_c$. "${v.n} revolutions each second" → $f = ${v.n}$ Hz. "${v.rc} cm" → $r = ${v.rc} \times 10^{-2}$ m.`,
            v => T`$\omega = 2\pi f$, then $a_c = \dfrac{v^2}{r} = \omega^2 r$ (slide 10).`,
            v => T`$\omega = 2\pi(${v.n}) = ${N(v.om)}$ rad/s. $a_c = ${N(v.om)}^2 \times ${N(v.rm)} = ${N(v.ac)}$ m/s².` ] } },

      4: { level: 2, why: 'split a into a cos θ and a sin θ, then the speed from v²/r', type: 'angSplit',
        ar: T`يمثل الشكل P4.40 التسارع الكلي لجسيم يتحرك مع عقارب الساعة في دائرة نصف قطرها 2.50 m عند لحظة معينة. في تلك اللحظة، أوجد (a) التسارع القطري (المركزي) للجسيم، (b) سرعة الجسيم، (c) تسارعه المماسي.`,
        practice: {
          gen: R => { const v = { r: R.step(1, 6, 0.25), th: R.step(10, 70, 5), a: R.step(5, 30, 0.5) }; return Object.assign(v, q4(v)); },
          text: v => T`The total acceleration of a particle on a circle of radius ${v.r} m is a = ${v.a} m/s², at ${v.th}° to the radius. Find (a) the radial acceleration, (b) the speed, (c) the tangential acceleration.`,
          parts: [ { label: '(a) a_c', unit: 'm/s²', ans: v => v.ac }, { label: '(b) v', unit: 'm/s', ans: v => v.sp }, { label: '(c) a_t', unit: 'm/s²', ans: v => v.atg } ],
          hints: [
            v => T`"radial acceleration" → $a_c$, the part of $\vec a$ along the radius. "tangential" → $a_t$, the part along the tangent. The angle ${v.th}° is measured from the radius.`,
            v => T`$a_c = a\cos\theta$, $a_t = a\sin\theta$ (slide 19), and $a_c = v^2/r$ → $v = \sqrt{a_c r}$.`,
            v => T`$a_c = ${v.a}\cos ${v.th}^\circ = ${N(v.ac)}$ m/s². $v = \sqrt{${N(v.ac)} \times ${v.r}} = ${N(v.sp)}$ m/s. $a_t = ${v.a}\sin ${v.th}^\circ = ${N(v.atg)}$ m/s².` ] } },

      5: { level: 3, why: 'two stages: a horizontal projectile gives the speed, then v²/r', type: 'release',
        ar: T`كرة في نهاية خيط تُدار في دائرة أفقية نصف قطرها 0.300 m. مستوى الدائرة يرتفع 1.20 m عن الأرض. ينقطع الخيط فتسقط الكرة على الأرض على بُعد 2.00 m (أفقيًا) من النقطة الواقعة على الأرض أسفل موضع الكرة لحظة انقطاع الخيط مباشرةً. أوجد التسارع القطري (المركزي) للكرة أثناء حركتها الدائرية.`,
        practice: {
          gen: R => { const v = { r: R.step(0.2, 1.5, 0.05), H: R.step(0.5, 3, 0.1), D: R.step(0.5, 4, 0.1) }; return Object.assign(v, q5(v)); },
          text: v => T`A ball on a string is whirled in a horizontal circle of radius ${v.r} m, ${v.H} m above the ground. The string breaks and the ball lands ${v.D} m (horizontally) from the point directly beneath where it broke. Find the time of the fall, the ball's speed and its radial acceleration.`,
          parts: [ { label: 't', unit: 's', ans: v => v.tf }, { label: 'v', unit: 'm/s', ans: v => v.sp }, { label: 'a_c', unit: 'm/s²', ans: v => v.ac } ],
          hints: [
            v => T`"string breaks" → it leaves horizontally along the tangent with the circle's speed: $v_{yi} = 0$, $v_x = v$. "${v.H} m above the ground" → it falls ${v.H} m. "lands ${v.D} m (horizontally) away" → $x = ${v.D}$ m.`,
            v => T`Fall: $${v.H} = \tfrac12 (9.8)t^2$ → $t$. Across ($a_x = 0$): $v = x/t$. Then $a_c = v^2/r$.`,
            v => T`$t = \sqrt{2(${v.H})/9.8} = ${N(v.tf)}$ s. $v = ${v.D}/${N(v.tf)} = ${N(v.sp)}$ m/s. $a_c = \dfrac{${N(v.sp)}^2}{${v.r}} = ${N(v.ac)}$ m/s².` ] } }
    },

    /* ---------- "Solve it with me" cards: one per question TYPE ---------- */
    cards: [
      { type: 'total', attach: 1, title: 'Tangential + centripetal → total acceleration',
        keywords: [ ['speed is increasing at a rate of 0.600 m/s²', 'a_t = 0.600\\ \\text{m/s}^2'], ['circular road of radius 20.0 m', 'r = 20\\ \\text{m}'],
                    ['instantaneous speed … 4.00 m/s', 'v = 4\\ \\text{m/s}'], ['centripetal acceleration component', 'a_c = v^2/r'], ['magnitude and direction of the total', '|\\vec a|,\\ \\theta'] ],
        givens: [ ['a_t', '0.600', 'm/s²', 'speeding up → along v'], ['r', '20.0', 'm', ''], ['v', '4.00', 'm/s', 'at this instant'], ['a_c,\\ |\\vec a|,\\ \\theta', '?', 'm/s², °', ''] ],
        diagram: DG.total,
        choose: { prompt: 'a<sub>t</sub> and a<sub>c</sub> are known. How do you get the size of the total acceleration?', correct: 'B',
                  options: [ ['A', '|\\vec a| = a_t + a_c', ''], ['B', '|\\vec a| = \\sqrt{a_c^2 + a_t^2}', ''] ],
                  why: 'a<sub>t</sub> is along the tangent and a<sub>c</sub> along the radius: they are at 90°, so add them like two perpendicular vectors (slide 16).' },
        solve: [ '$a_t = 0.600$ m/s²', '$a_c = \\dfrac{4^2}{20} = 0.800$ m/s²', '$|\\vec a| = \\sqrt{0.6^2 + 0.8^2} = 1.00$ m/s²', '$\\theta = \\tan^{-1}(0.8/0.6) = 53.1^\\circ$ inward from the path' ],
        check: [ '|a| is bigger than each part (1.00 &gt; 0.8 &gt; 0.6) ✓', 'Units: (m/s)²/m = m/s² ✓' ] },

      { type: 'vecSplit', attach: 2, title: 'Total a (î, ĵ) → radial part → speed',
        keywords: [ ['vertical circle … rope 1.50 m long', 'r = 1.5\\ \\text{m}'], ['36.9° past the lowest point', '\\text{rope at } 36.9^\\circ \\text{ to the vertical}'],
                    ['total acceleration is (−22.5î + 20.2ĵ)', '\\vec a = a_c + a_t\\ \\text{parts}'], ['radial acceleration', 'a_c\\ \\text{(along the rope)}'], ['speed and velocity', 'v = \\sqrt{a_c r},\\ \\text{tangent}'] ],
        givens: [ ['r', '1.50', 'm', ''], ['\\varphi', '36.9^\\circ', '°', 'past the lowest point'], ['a_x,\\ a_y', '-22.5,\\ 20.2', 'm/s²', ''], ['a_c,\\ v', '?', 'm/s², m/s', ''] ],
        diagram: DG.vecSplit,
        choose: { prompt: 'Which part of a is the radial acceleration a<sub>c</sub>?', correct: 'A',
                  options: [ ['A', 'a_c = 22.5\\cos 53.1^\\circ + 20.2\\cos 36.9^\\circ\\ \\text{(the part along the rope)}', ''], ['B', 'a_c = \\sqrt{22.5^2 + 20.2^2}', ''] ],
                  why: 'a<sub>c</sub> is only the part of a along the radius (the rope), toward the centre. √(22.5² + 20.2²) is the total |a|, which also holds a<sub>t</sub>.' },
        solve: [ 'The rope (toward the pivot) points up-left, 36.9° from the vertical', '$a_c = 22.5\\cos 53.1^\\circ + 20.2\\cos 36.9^\\circ = 13.5 + 16.2 = 29.7$ m/s²', '$v = \\sqrt{29.7 \\times 1.5} = 6.67$ m/s', 'v is tangent: 6.67 m/s at 36.9° above the horizontal' ],
        check: [ 'a<sub>c</sub> = 29.7 is less than |a| = √(22.5² + 20.2²) = 30.2 ✓', 'v is at 90° to the rope ✓' ] },

      { type: 'ucm', attach: 3, title: 'Revolutions per second → centripetal acceleration',
        keywords: [ ['constant speed', 'a_t = 0,\\ \\text{only } a_c'], ['radius of 2.06 cm', 'r = 2.06 \\times 10^{-2}\\ \\text{m}'], ['four revolutions each second', 'f = 4\\ \\text{Hz}'], ['magnitude of its acceleration', 'a_c = ?'] ],
        givens: [ ['r', '0.0206', 'm', 'from 2.06 cm'], ['f', '4', 'Hz', ''], ['\\omega', '?', 'rad/s', 'in between'], ['a_c', '?', 'm/s²', ''] ],
        diagram: DG.ucm,
        choose: { prompt: 'Only f and r are given. Which route gives a<sub>c</sub>?', correct: 'B',
                  options: [ ['A', 'a_c = f^2 r', ''], ['B', '\\omega = 2\\pi f,\\ \\ a_c = \\omega^2 r', ''] ],
                  why: 'One turn is 2π rad, so ω = 2πf, and a<sub>c</sub> = v²/r = ω²r (slide 10). f² r forgets the 2π.' },
        solve: [ '$r = 2.06\\ \\text{cm} = 0.0206$ m', '$\\omega = 2\\pi(4) = 25.1$ rad/s', '$a_c = \\omega^2 r = 25.1^2 \\times 0.0206 = 13$ m/s²' ],
        check: [ 'Same with v: $v = \\omega r = 0.518$ m/s, $v^2/r = 13$ m/s² ✓', 'Units: (1/s)² × m = m/s² ✓' ] },

      { type: 'angSplit', attach: 4, title: 'Total a at an angle → its two parts and the speed',
        keywords: [ ['total acceleration … a = 15.0 m/s²', '|\\vec a| = 15'], ['30.0° (from the radius)', 'a_c = a\\cos 30^\\circ'], ['radial acceleration', 'a_c'], ['tangential acceleration', 'a_t = a\\sin 30^\\circ'], ['radius 2.50 m', 'r = 2.5\\ \\text{m}'] ],
        givens: [ ['a', '15.0', 'm/s²', 'total'], ['\\theta', '30^\\circ', '°', 'from the radius'], ['r', '2.50', 'm', ''], ['a_c,\\ v,\\ a_t', '?', '', ''] ],
        diagram: DG.angSplit,
        choose: { prompt: 'The 30° is between a and the radius. Which part is a<sub>c</sub>?', correct: 'A',
                  options: [ ['A', 'a_c = a\\cos 30^\\circ', ''], ['B', 'a_c = a\\sin 30^\\circ', ''] ],
                  why: 'The side next to the angle (along the radius) takes cos: a<sub>c</sub> = a cos θ. The side opposite the angle (along the tangent) takes sin: a<sub>t</sub> = a sin θ (slide 19).' },
        solve: [ '$a_c = 15\\cos 30^\\circ = 13$ m/s²', '$v = \\sqrt{a_c r} = \\sqrt{13 \\times 2.5} = 5.7$ m/s', '$a_t = \\sqrt{15^2 - 13^2} = 7.5$ m/s² $(= 15\\sin 30^\\circ)$' ],
        check: [ '$\\sqrt{13^2 + 7.5^2} = 15$ ✓', 'The angle is small, so a<sub>c</sub> is the bigger part ✓' ] },

      { type: 'release', attach: 5, title: 'String breaks: projectile → speed → centripetal acceleration',
        keywords: [ ['horizontal circle of radius 0.300 m', 'r = 0.3\\ \\text{m}'], ['1.20 m above the ground', '\\text{falls } 1.2\\ \\text{m}'], ['the string breaks', 'v_{yi} = 0,\\ v_x = v'],
                    ['lands 2.00 m (horizontally) away', 'x = 2\\ \\text{m}'], ['radial acceleration', 'a_c = v^2/r'] ],
        givens: [ ['r', '0.300', 'm', 'the circle'], ['h', '1.20', 'm', 'the fall'], ['x', '2.00', 'm', 'across'], ['t,\\ v,\\ a_c', '?', 's, m/s, m/s²', ''] ],
        diagram: DG.release,
        choose: { prompt: 'The speed on the circle is unknown. Where does it come from?', correct: 'B',
                  options: [ ['A', 'v = \\sqrt{2gh}', ''], ['B', '\\text{the fall time } t \\text{ from } h,\\ \\text{then } v = x/t', ''] ],
                  why: 'When the string breaks the ball flies off along the tangent, horizontally, with the speed it had. As a projectile, v<sub>x</sub> stays the same, so v = x / t (Lecture 3). √(2gh) would be the vertical speed at the ground.' },
        solve: [ '$1.2 = \\tfrac12 (9.8)t^2$ → $t = 0.495$ s', '$v = 2/0.495 = 4.04$ m/s', '$a_c = \\dfrac{4.04^2}{0.3} = 54.4$ m/s²' ],
        check: [ 'A small circle with a fast ball → a large a<sub>c</sub> ✓', 'Units: (m/s)²/m = m/s² ✓' ] }
    ]
  };
})();
