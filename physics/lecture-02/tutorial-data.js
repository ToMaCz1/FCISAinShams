/* Physics 1 · Lecture 2 · Tutorial 2 (Vectors) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards) · assets/practice.js (practice)
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: find an in-between value first, choose the method, or a sign/unit/quadrant step.
     Hard = several vectors with quadrant fixes, two unknowns from angles, or trig algebra.   long = about 4+ separate calculations.
   Angles are always θ counter-clockwise from +x, 0°–360° (the lecture's slide-10 rule).
   Translations (ar) and hints are study aids (AI-assisted). The worked solutions on the page stay lecture-only. */
(function(){
  const T = String.raw, D = Math.PI / 180;
  const r = x => +(+x).toFixed(4);                       // clean float noise for display
  const N = x => {                                        // short display number (KaTeX-safe)
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    return String(+x.toFixed(a >= 100 ? 1 : a >= 1 ? 2 : 3));
  };
  const cos = d => Math.cos(d * D), sin = d => Math.sin(d * D);
  const ang = (x, y) => { let a = Math.atan2(y, x) / D; if (a < 0) a += 360; return a; };       // θ CCW from +x, 0–360
  const calc = (x, y) => Math.atan(y / x) / D;                                                  // what the calculator shows
  const fixTxt = (x, y) => { const c = calc(x, y), q = x > 0 ? (y >= 0 ? 1 : 4) : (y >= 0 ? 2 : 3);
    return q === 1 ? T`$\tan^{-1} = ${N(c)}^\circ$, 1st quadrant, no change` : T`$\tan^{-1} = ${N(c)}^\circ$, ${['', '', '2nd', '3rd', '4th'][q]} quadrant → add ${q === 4 ? 360 : 180}°`; };
  const sg = (v, first) => v < 0 ? '-' : first ? '' : '+';
  const vec = (...c) => c.map((v, i) => (i && v >= 0 ? ' + ' : i ? ' - ' : v < 0 ? '-' : '') + Math.abs(v) + ['\\hat{\\imath}', '\\hat{\\jmath}', '\\hat{k}'][i]).join('');
  const nz = R => { let v = 0; while (!v) v = R.int(-9, 9); return v; };

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const q1 = v => { const x1 = v.r1 * cos(v.t1), y1 = v.r1 * sin(v.t1), x2 = v.r2 * cos(v.t2), y2 = v.r2 * sin(v.t2);
                    return { x1, y1, x2, y2, d: Math.hypot(x1 - x2, y1 - y2) }; };
  const q3 = v => { const x2 = v.L2 * cos(v.a2), y2 = v.L2 * sin(v.a2), x3 = v.L3 * cos(v.a3), y3 = -v.L3 * sin(v.a3), Rx = v.d1 + x2 + x3, Ry = y2 + y3;
                    return { x2, y2, x3, y3, Rx, Ry, R: Math.hypot(Rx, Ry), th: ang(Rx, Ry) }; };
  const q5 = v => { const Rx = (v.B + v.C) * cos(45), Ry = v.A + (v.B - v.C) * sin(45); return { Rx, Ry, R: Math.hypot(Rx, Ry), th: ang(Rx, Ry) }; };
  const q7 = v => ({ c: (v.n * v.n - 1) / (v.n * v.n + 1), th: Math.acos((v.n * v.n - 1) / (v.n * v.n + 1)) / D });
  const q8 = v => { const x3 = -v.d3 * cos(v.al), y3 = -v.d3 * sin(v.al), x4 = -v.d4 * cos(v.be), y4 = v.d4 * sin(v.be), Rx = v.d1 + x3 + x4, Ry = -v.d2 + y3 + y4;
                    return { x3, y3, x4, y4, Rx, Ry, R: Math.hypot(Rx, Ry), th: ang(Rx, Ry) }; };
  const q9 = v => { const Ax = v.rA * cos(v.al), Ay = v.rA * sin(v.al), Bx = v.rB * cos(v.be), By = v.rB * sin(v.be), w = Bx - Ax, h = Ay - By;
                    return { Ax, Ay, Bx, By, w, h, P: 2 * (w + h), R: Math.hypot(Bx, Ay), th: ang(Bx, Ay) }; };
  const q10 = v => { const th = 270 - v.a - v.b; return { th, dot: v.F * v.v / 100 * cos(th) }; };
  const q11 = v => { const k = v.Q / v.P, g = v.be - v.de, c1 = cos(g) - k * cos(v.be), c2 = k * sin(v.be) - sin(g), th = Math.atan(c1 / c2) / D;
                     return { k, g, c1, c2, th, A: v.P / (v.Bm * cos(th - v.be)) }; };
  const q12 = v => { const det = v.a1 * v.b2 - v.a2 * v.b1, x = (v.P * v.b2 - v.a2 * v.Q) / det, y = (v.a1 * v.Q - v.b1 * v.P) / det; return { x, y, C: Math.hypot(x, y) }; };

  /* ---------- tiny diagrams for the thinking cards (currentColor = theme text) ---------- */
  const svg = body => `<svg viewBox="0 0 280 170" width="280" height="170" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const axes = (ox, oy) => `<line x1="${ox - 110}" y1="${oy}" x2="${ox + 120}" y2="${oy}" stroke-width=".8" opacity=".5"/><line x1="${ox}" y1="${oy + 60}" x2="${ox}" y2="${oy - 80}" stroke-width=".8" opacity=".5"/><text x="${ox + 112}" y="${oy - 4}" stroke="none">+x</text><text x="${ox + 4}" y="${oy - 72}" stroke="none">+y</text>`;
  const DG = {
    polar: svg(`${axes(140, 110)}
      <line x1="140" y1="110" x2="200" y2="75" stroke-width="1.6" marker-end="url(#ar2)"/><text x="204" y="72" stroke="none">(2.50 m, 30°)</text>
      <line x1="140" y1="110" x2="102" y2="44" stroke-width="1.6" marker-end="url(#ar2)"/><text x="20" y="38" stroke="none">(3.80 m, 120°)</text>
      <line x1="200" y1="75" x2="102" y2="44" stroke-dasharray="4 3" stroke-width="1"/><text x="150" y="50" stroke="none">d = ?</text>
      <text x="150" y="160" stroke="none">angles CCW from +x</text>`),
    resultant: svg(`<line x1="150" y1="20" x2="190" y2="20" stroke-width="1.5" marker-end="url(#ar2)"/><text x="160" y="14" stroke="none">100 E</text>
      <line x1="190" y1="20" x2="190" y2="110" stroke-width="1.5" marker-end="url(#ar2)"/><text x="196" y="70" stroke="none">300 S</text>
      <line x1="190" y1="110" x2="140" y2="135" stroke-width="1.5" marker-end="url(#ar2)"/><text x="150" y="152" stroke="none">150</text>
      <line x1="140" y1="135" x2="100" y2="75" stroke-width="1.5" marker-end="url(#ar2)"/><text x="80" y="110" stroke="none">200</text>
      <line x1="150" y1="20" x2="100" y2="75" stroke-dasharray="5 4" stroke-width="1.2"/><text x="40" y="50" stroke="none">R = ? (start → end)</text>
      <text x="10" y="165" stroke="none">one row per walk: x part, y part</text>`),
    compops: svg(`<text x="20" y="40" stroke="none" font-size="12">a·A + b·B + C = 0</text>
      <text x="20" y="80" stroke="none">î parts:  6a − 8b + 26 = 0</text><text x="20" y="104" stroke="none">ĵ parts: −8a + 3b + 19 = 0</text>
      <text x="20" y="145" stroke="none">a vector is 0 only if every part is 0</text>`),
    magangle: svg(`<line x1="40" y1="130" x2="200" y2="130" stroke-width="1.6" marker-end="url(#ar2)"/><text x="110" y="148" stroke="none">A</text>
      <line x1="40" y1="130" x2="198" y2="120" stroke-width="1.6" marker-end="url(#ar2)"/><text x="205" y="118" stroke="none">B (same size)</text>
      <path d="M90,130 A50,50 0 0 0 89.9,127" fill="none"/><text x="96" y="124" stroke="none">θ tiny</text>
      <text x="20" y="40" stroke="none">|A + B| = long (almost 2A)</text><text x="20" y="62" stroke="none">|A − B| = very short</text>
      <text x="20" y="84" stroke="none">ratio 100 → θ close to 0°</text>`),
    dot: svg(`<text x="20" y="34" stroke="none" font-size="12">C = x î + y ĵ   (z part = 0)</text>
      <text x="20" y="72" stroke="none">A·C = 4x + 8y = −16</text><text x="20" y="96" stroke="none">B·C = 6x − 2y = 18</text>
      <text x="20" y="136" stroke="none">2 equations, 2 unknowns → x, y → |C|</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l2',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: { polar: 'Polar ↔ Cartesian', distdisp: 'Distance vs displacement', resultant: 'Add vectors by components',
             compops: 'Component algebra', magangle: '|A ± B| and the angle', dot: 'Dot product' },
    q: {
      1: { level: 2, why: 'two conversions, then a distance', long: true, type: 'polar',
        ar: 'نقطتان في مستوى إحداثياتهما القطبية (2.50 m, 30.0°) و (3.80 m, 120.0°). أوجد: (a) الإحداثيات الديكارتية لهاتين النقطتين، (b) المسافة بينهما.',
        practice: {
          gen: R => { const v = { r1: R.step(1.5, 5, 0.1), t1: R.step(10, 80, 5), r2: R.step(1.5, 5, 0.1), t2: R.step(100, 170, 5) }; return Object.assign(v, q1(v)); },
          text: v => T`Two points in a plane have polar coordinates (${v.r1} m, ${v.t1}°) and (${v.r2} m, ${v.t2}°). Find (a) the Cartesian coordinates of both points and (b) the distance between them.`,
          parts: [ { label: '(a) x of point 1', unit: 'm', ans: v => v.x1, abs: 0.01 }, { label: '(a) y of point 1', unit: 'm', ans: v => v.y1, abs: 0.01 },
                   { label: '(a) x of point 2', unit: 'm', ans: v => v.x2, abs: 0.01 }, { label: '(a) y of point 2', unit: 'm', ans: v => v.y2, abs: 0.01 },
                   { label: '(b) distance', unit: 'm', ans: v => v.d } ],
          hints: [
            v => T`"polar coordinates $(r, \theta)$" → $r$ = distance from the origin, $\theta$ = angle CCW from +x. "Cartesian coordinates" → $(x, y) = ?$. "distance between them" → the length of the line joining the two points.`,
            v => T`Polar → Cartesian: $x = r\cos\theta$, $y = r\sin\theta$ for each point. Then $d = \sqrt{(\Delta x)^2 + (\Delta y)^2}$.`,
            v => T`Point 1: $x = ${v.r1}\cos ${v.t1}^\circ = ${N(v.x1)}$, $y = ${v.r1}\sin ${v.t1}^\circ = ${N(v.y1)}$. Point 2: $x = ${v.r2}\cos ${v.t2}^\circ = ${N(v.x2)}$ (negative: 2nd quadrant), $y = ${N(v.y2)}$. $d = \sqrt{(${N(v.x1)} - (${N(v.x2)}))^2 + (${N(v.y1)} - ${N(v.y2)})^2} = ${N(v.d)}$ m.` ] } },

      2: { level: 1, why: 'one formula each', type: 'distdisp',
        ar: 'متزلج ينزلق على مسار دائري نصف قطره 5.00 m. إذا تحرك حول نصف الدائرة، أوجد: (a) مقدار متجه الإزاحة، (b) المسافة التي قطعها. (c) ما مقدار الإزاحة إذا دار حول الدائرة كاملة؟',
        practice: {
          gen: R => ({ r: R.step(2, 12, 0.5) }),
          text: v => T`A skater glides along a circular path of radius ${v.r} m. If he goes around one half of the circle, find (a) the magnitude of his displacement and (b) how far he skated. (c) What is the magnitude of the displacement after a full circle?`,
          parts: [ { label: '(a) displacement', unit: 'm', ans: v => 2 * v.r }, { label: '(b) distance', unit: 'm', ans: v => Math.PI * v.r },
                   { label: '(c) displacement (full circle)', unit: 'm', ans: () => 0, abs: 0.01 } ],
          hints: [
            v => T`"displacement" → straight line from start to end. "how far he skated" → distance along the path. "full circle" → he ends where he started.`,
            v => T`Half a circle ends at the other end of a diameter: $|\Delta\vec r| = 2r$. The path is half the circumference: $\tfrac12(2\pi r)$.`,
            v => T`(a) $2(${v.r}) = ${N(2 * v.r)}$ m. (b) $\pi(${v.r}) = ${N(Math.PI * v.r)}$ m. (c) back at the start → $0$.` ] } },

      3: { level: 2, why: 'three vectors + a quadrant fix', long: true, type: 'resultant',
        ar: 'تتحرك عربة قطار الملاهي 200 ft أفقيًا، ثم ترتفع 135 ft بزاوية 30.0° فوق الأفقي، ثم تتحرك 135 ft بزاوية 40.0° لأسفل. ما إزاحتها من نقطة البداية؟',
        practice: {
          gen: R => { const v = { d1: R.step(100, 300, 10), L2: R.step(80, 200, 5), a2: R.step(15, 60, 5), L3: R.step(80, 200, 5), a3: R.step(15, 60, 5) }, s = q3(v);
                      return Math.abs(s.Ry) < 5 ? null : Object.assign(v, s); },
          text: v => T`A roller coaster car moves ${v.d1} ft horizontally, then rises ${v.L2} ft at ${v.a2}° above the horizontal, then travels ${v.L3} ft at ${v.a3}° downward. Find its displacement from the start: the magnitude, and the direction θ measured counter-clockwise from +x (0°–360°).`,
          parts: [ { label: 'magnitude R', unit: 'ft', ans: v => v.R }, { label: 'direction θ (CCW from +x)', unit: '°', ans: v => v.th, abs: 0.1 } ],
          hints: [
            v => T`"horizontally" → $(${v.d1}, 0)$. "rises … above the horizontal" → y part +. "downward" → y part −. "displacement from its starting point" → the resultant $\vec R$.`,
            v => T`Split every part into x and y ($L\cos\alpha$, $L\sin\alpha$), add the x parts and the y parts, then $R = \sqrt{R_x^2 + R_y^2}$ and $\theta$ from $\tan^{-1}(R_y/R_x)$ with the quadrant fix.`,
            v => T`$R_x = ${v.d1} + ${v.L2}\cos ${v.a2}^\circ + ${v.L3}\cos ${v.a3}^\circ = ${N(v.Rx)}$, $R_y = ${v.L2}\sin ${v.a2}^\circ - ${v.L3}\sin ${v.a3}^\circ = ${N(v.Ry)}$. $R = ${N(v.R)}$ ft. ${fixTxt(v.Rx, v.Ry)}: $\theta = ${N(v.th)}^\circ$.` ] } },

      4: { level: 1, why: 'add parts, then Pythagoras', type: 'compops',
        ar: T`إذا كان متجها الإزاحة $\vec A = (3\hat{\imath} - 4\hat{\jmath} + \hat{k})$ m و $\vec B = (2\hat{\imath} + 3\hat{\jmath} - 7\hat{k})$ m، أوجد مقدار كلٍّ من (a) $\vec C = \vec A + \vec B$ و (b) $\vec D = 2\vec A - \vec B$، واكتب كلًّا منهما بدلالة مركباته المتعامدة.`,
        practice: {
          gen: R => { const v = { a: [nz(R), nz(R), nz(R)], b: [nz(R), nz(R), nz(R)] }; v.c = v.a.map((x, i) => x + v.b[i]); v.dd = v.a.map((x, i) => 2 * x - v.b[i]);
                      v.C = Math.hypot(...v.c); v.D = Math.hypot(...v.dd); return v.C < 1 || v.D < 1 ? null : v; },
          text: v => T`$\vec A = (${vec(...v.a)})$ m and $\vec B = (${vec(...v.b)})$ m. Find the magnitudes of (a) $\vec C = \vec A + \vec B$ and (b) $\vec D = 2\vec A - \vec B$.`,
          parts: [ { label: '(a) |C|', unit: 'm', ans: v => v.C }, { label: '(b) |D|', unit: 'm', ans: v => v.D } ],
          hints: [
            v => T`"magnitude" → the length, $\sqrt{x^2 + y^2 + z^2}$. "$2\vec A$" → multiply every part of $\vec A$ by 2. "$-\vec B$" → change the sign of every part of $\vec B$.`,
            v => T`Work part by part ($\hat{\imath}$ with $\hat{\imath}$, $\hat{\jmath}$ with $\hat{\jmath}$, $\hat{k}$ with $\hat{k}$), then use Pythagoras in 3D.`,
            v => T`$\vec C = ${vec(...v.c)}$, $|\vec C| = \sqrt{${v.c.map(x => '(' + x + ')^2').join(' + ')}} = ${N(v.C)}$ m. $\vec D = ${vec(...v.dd)}$, $|\vec D| = ${N(v.D)}$ m.` ] } },

      5: { level: 2, why: 'read the figure, signs of the parts', long: true, type: 'resultant',
        ar: 'ثلاثة متجهات إزاحة لكرة كروكيه موضحة في الشكل، حيث |A| = 20.0 وحدة و |B| = 40.0 وحدة و |C| = 30.0 وحدة. أوجد: (a) المحصلة بصيغة متجهات الوحدة، (b) مقدار واتجاه الإزاحة المحصلة.',
        practice: {
          gen: R => { const v = { A: R.step(10, 40, 5), B: R.step(20, 60, 5), C: R.step(10, 50, 5) }, s = q5(v); return Math.abs(s.Ry) < 2 ? null : Object.assign(v, s); },
          text: v => T`Same figure: $\vec A$ points along +y, $\vec B$ is 45° above +x, $\vec C$ is 45° below +x, with |A| = ${v.A}, |B| = ${v.B}, |C| = ${v.C} units. Find the resultant's parts, its magnitude, and its direction θ (CCW from +x, 0°–360°).`,
          parts: [ { label: 'R_x', unit: 'units', ans: v => v.Rx }, { label: 'R_y', unit: 'units', ans: v => v.Ry },
                   { label: '|R|', unit: 'units', ans: v => v.R }, { label: 'θ (CCW from +x)', unit: '°', ans: v => v.th, abs: 0.1 } ],
          hints: [
            v => T`"along +y" → $(0, ${v.A})$. "45° above +x" → both parts +. "45° below +x" → x part +, y part −. "unit-vector notation" → $R_x\hat{\imath} + R_y\hat{\jmath}$.`,
            v => T`Components $L\cos 45^\circ$ and $L\sin 45^\circ$, add the columns, then Pythagoras and $\tan^{-1}$ with the quadrant fix.`,
            v => T`$R_x = (${v.B} + ${v.C})\cos 45^\circ = ${N(v.Rx)}$, $R_y = ${v.A} + (${v.B} - ${v.C})\sin 45^\circ = ${N(v.Ry)}$. $|\vec R| = ${N(v.R)}$. ${fixTxt(v.Rx, v.Ry)}: $\theta = ${N(v.th)}^\circ$.` ] } },

      6: { level: 2, why: 'two equations, two unknowns', type: 'compops',
        ar: T`إذا كان $\vec A = (6.00\hat{\imath} - 8.00\hat{\jmath})$ و $\vec B = (-8.00\hat{\imath} + 3.00\hat{\jmath})$ و $\vec C = (26.0\hat{\imath} + 19.0\hat{\jmath})$ وحدة، أوجد قيمتي a و b بحيث يكون $a\vec A + b\vec B + \vec C = 0$.`,
        practice: {
          gen: R => { const v = { a: nz(R), b: nz(R), A: [nz(R), nz(R)], B: [nz(R), nz(R)] };
                      if (Math.abs(v.A[0] * v.B[1] - v.A[1] * v.B[0]) < 5) return null;
                      v.C = [-(v.a * v.A[0] + v.b * v.B[0]), -(v.a * v.A[1] + v.b * v.B[1])]; return v.C[0] && v.C[1] ? v : null; },
          text: v => T`$\vec A = ${vec(...v.A)}$, $\vec B = ${vec(...v.B)}$ and $\vec C = ${vec(...v.C)}$ (units). Find $a$ and $b$ so that $a\vec A + b\vec B + \vec C = 0$.`,
          parts: [ { label: 'a', unit: '', ans: v => v.a, abs: 0.01 }, { label: 'b', unit: '', ans: v => v.b, abs: 0.01 } ],
          hints: [
            v => T`"$= 0$" → the zero vector: its $\hat{\imath}$ part AND its $\hat{\jmath}$ part are both 0.`,
            v => T`Write one equation for the $\hat{\imath}$ parts and one for the $\hat{\jmath}$ parts, then solve the two together.`,
            v => T`$\hat{\imath}$: $${v.A[0]}a ${sg(v.B[0])} ${Math.abs(v.B[0])}b ${sg(v.C[0])} ${Math.abs(v.C[0])} = 0$. $\hat{\jmath}$: $${v.A[1]}a ${sg(v.B[1])} ${Math.abs(v.B[1])}b ${sg(v.C[1])} ${Math.abs(v.C[1])} = 0$. Solving: $a = ${v.a}$, $b = ${v.b}$.` ] } },

      7: { level: 3, why: 'equation with cos θ (slide 28)', type: 'magangle',
        ar: 'متجهان A و B مقداراهما متساويان تمامًا. لكي يكون مقدار A + B أكبر بمئة مرة من مقدار A − B، ما الزاوية التي يجب أن تكون بينهما؟',
        practice: {
          gen: R => { const v = { n: R.pick([2, 3, 4, 5, 10, 20, 50, 100]) }; return Object.assign(v, q7(v)); },
          text: v => T`Two vectors $\vec A$ and $\vec B$ have equal magnitudes. The magnitude of $\vec A + \vec B$ is ${v.n} times the magnitude of $\vec A - \vec B$. What is the angle between them?`,
          parts: [ { label: 'θ', unit: '°', ans: v => v.th, abs: 0.1 } ],
          hints: [
            v => T`"equal magnitudes" → $B = A$. "${v.n} times" → $|\vec A + \vec B| = ${v.n}\,|\vec A - \vec B|$. "angle between them" → the $\theta$ in $2AB\cos\theta$.`,
            v => T`Use $|\vec A \pm \vec B| = \sqrt{A^2 + B^2 \pm 2AB\cos\theta}$, square both sides, put $B = A$ and divide by $2A^2$.`,
            v => T`$1 + \cos\theta = ${v.n * v.n}(1 - \cos\theta)$ → $${v.n * v.n + 1}\cos\theta = ${v.n * v.n - 1}$ → $\cos\theta = ${r(v.c)}$ → $\theta = ${N(v.th)}^\circ$.` ] } },

      8: { level: 3, why: 'four vectors + a quadrant fix', long: true, type: 'resultant',
        ar: 'شخص يتمشى ويتبع المسار الموضح في الشكل. تتكون الرحلة كلها من أربعة مسارات مستقيمة. في نهاية المشي، ما الإزاحة المحصلة للشخص مقيسةً من نقطة البداية؟',
        practice: {
          gen: R => { const v = { d1: R.step(50, 200, 10), d2: R.step(100, 400, 10), d3: R.step(80, 200, 10), al: R.pick([20, 30, 40, 45]), d4: R.step(100, 250, 10), be: R.pick([45, 50, 60, 70]) }, s = q8(v);
                      return Math.abs(s.Rx) < 10 || Math.abs(s.Ry) < 10 ? null : Object.assign(v, s); },
          text: v => T`A person walks ${v.d1} m east, then ${v.d2} m south, then ${v.d3} m at ${v.al}° south of west, then ${v.d4} m at ${v.be}° north of west. Find the resultant displacement from the start: magnitude, and direction θ (CCW from +x = east, 0°–360°).`,
          parts: [ { label: '|R|', unit: 'm', ans: v => v.R }, { label: 'θ (CCW from +x)', unit: '°', ans: v => v.th, abs: 0.1 } ],
          hints: [
            v => T`East = +x, north = +y. "south" → y −. "${v.al}° south of west" → start west, turn toward south: x −, y −. "${v.be}° north of west" → x −, y +. "resultant … from the starting point" → $\vec R$ = sum of all four.`,
            v => T`One row per walk with its x and y parts, add each column, then $|\vec R| = \sqrt{R_x^2 + R_y^2}$ and $\theta$ with the quadrant fix.`,
            v => T`$R_x = ${v.d1} - ${v.d3}\cos ${v.al}^\circ - ${v.d4}\cos ${v.be}^\circ = ${N(v.Rx)}$, $R_y = -${v.d2} - ${v.d3}\sin ${v.al}^\circ + ${v.d4}\sin ${v.be}^\circ = ${N(v.Ry)}$. $|\vec R| = ${N(v.R)}$ m. ${fixTxt(v.Rx, v.Ry)}: $\theta = ${N(v.th)}^\circ$.` ] } },

      9: { level: 2, why: 'components first, then the corners', long: true, type: 'polar',
        ar: 'المستطيل في الشكل أضلاعه موازية لمحوري x و y. متجها الموضع لركنين منه هما A = 10.0 m بزاوية 50.0° و B = 12.0 m بزاوية 30.0°. (a) أوجد محيط المستطيل. (b) أوجد مقدار واتجاه المتجه من نقطة الأصل إلى الركن العلوي الأيمن للمستطيل.',
        practice: {
          gen: R => { const v = { rA: R.step(5, 15, 0.5), al: R.step(40, 70, 5), rB: R.step(8, 18, 0.5), be: R.step(15, 35, 5) }, s = q9(v);
                      return s.w < 0.5 || s.h < 0.5 ? null : Object.assign(v, s); },
          text: v => T`A rectangle has sides parallel to the x and y axes. The position vectors of two corners are A = ${v.rA} m at ${v.al}° (upper-left corner) and B = ${v.rB} m at ${v.be}° (lower-right corner). Find (a) the perimeter, and (b) the magnitude and direction of the vector from the origin to the upper-right corner.`,
          parts: [ { label: '(a) perimeter', unit: 'm', ans: v => v.P }, { label: '(b) magnitude', unit: 'm', ans: v => v.R }, { label: '(b) θ from +x', unit: '°', ans: v => v.th, abs: 0.1 } ],
          hints: [
            v => T`"position vectors … at ${v.al}°" → polar $(r, \theta)$ → change to $(x, y)$. "sides parallel to the axes" → width = difference of the x's, height = difference of the y's. "upper right corner" → the larger x and the larger y.`,
            v => T`$x = r\cos\theta$, $y = r\sin\theta$ for A and B. $P = 2(w + h)$. The corner $(B_x, A_y)$ gives $R = \sqrt{B_x^2 + A_y^2}$ and $\theta = \tan^{-1}(A_y/B_x)$.`,
            v => T`$\vec A = (${N(v.Ax)}, ${N(v.Ay)})$, $\vec B = (${N(v.Bx)}, ${N(v.By)})$. $w = ${N(v.w)}$, $h = ${N(v.h)}$, $P = 2(${N(v.w)} + ${N(v.h)}) = ${N(v.P)}$ m. Corner $(${N(v.Bx)}, ${N(v.Ay)})$: $R = ${N(v.R)}$ m, $\theta = ${N(v.th)}^\circ$.` ] } },

      10: { level: 2, why: 'angle from the figure + cm → m', type: 'dot',
        ar: 'أوجد حاصل الضرب القياسي للمتجهين في الشكل.',
        practice: {
          gen: R => { const v = { F: R.step(10, 50, 0.1), v: R.step(5, 30, 0.1), a: R.int(95, 150), b: R.int(100, 165) }, s = q10(v);
                      return s.th < 5 || s.th > 80 ? null : Object.assign(v, s); },
          text: v => T`A force of ${v.F} N points ${v.a}° counter-clockwise from +y. A velocity of ${v.v} cm/s points ${v.b}° clockwise from +x. Find their scalar product $\vec F\cdot\vec v$ (in N·m/s = W).`,
          parts: [ { label: 'F·v', unit: 'W', ans: v => v.dot } ],
          hints: [
            v => T`"scalar product" → $\vec F\cdot\vec v = Fv\cos\theta$, θ = the angle BETWEEN them. "cm/s" → change to m/s first.`,
            v => T`Turn both directions into angles from +x: $90^\circ + ${v.a}^\circ$ and $360^\circ - ${v.b}^\circ$. Their difference is θ.`,
            v => T`$\theta = (360 - ${v.b}) - (90 + ${v.a}) = ${N(v.th)}^\circ$. $v = ${v.v}\times10^{-2}$ m/s. $\vec F\cdot\vec v = ${v.F} \times ${r(v.v / 100)} \times \cos ${N(v.th)}^\circ = ${N(v.dot)}$ W.` ] } },

      11: { level: 3, why: 'two dot products, trig algebra', long: true, type: 'dot',
        ar: T`ليكن $\vec B$ = 5.00 m بزاوية 60.0°، وليكن للمتجه $\vec C$ نفس مقدار $\vec A$ وزاوية اتجاه أكبر من زاوية $\vec A$ بمقدار 25.0°. إذا كان $\vec A\cdot\vec B = 30.0\ \text{m}^2$ و $\vec B\cdot\vec C = 35.0\ \text{m}^2$، فأوجد مقدار واتجاه $\vec A$.`,
        practice: {
          gen: R => { const be = R.step(30, 80, 5), Bm = R.step(3, 8, 0.5), de = R.step(15, 40, 5), A = R.step(4, 10, 0.5), tA = R.int(10, 80);
                      if (Math.abs(tA - be) > 70 || Math.abs(tA + de - be) > 70) return null;
                      const v = { be, Bm, de, P: r(Math.round(A * Bm * cos(tA - be) * 10) / 10), Q: r(Math.round(A * Bm * cos(tA + de - be) * 10) / 10) };
                      if (v.P < 1 || v.Q < 1) return null; const s = q11(v);
                      return s.c2 > 0.05 && s.th > 2 && s.th < 88 && s.A > 0 ? Object.assign(v, s) : null; },
          text: v => T`Let $\vec B$ = ${v.Bm} m at ${v.be}°. $\vec C$ has the same magnitude as $\vec A$, and its direction angle is ${v.de}° greater than that of $\vec A$. $\vec A\cdot\vec B = ${v.P}\ \text{m}^2$ and $\vec B\cdot\vec C = ${v.Q}\ \text{m}^2$. Find the magnitude and direction of $\vec A$.`,
          parts: [ { label: 'A', unit: 'm', ans: v => v.A }, { label: 'θ_A', unit: '°', ans: v => v.th, abs: 0.1 } ],
          hints: [
            v => T`"same magnitude as $\vec A$" → $|\vec C| = A$. "${v.de}° greater" → $\theta_C = \theta_A + ${v.de}^\circ$. Angles between: $\theta_A - ${v.be}^\circ$ and $\theta_A + ${v.de}^\circ - ${v.be}^\circ$.`,
            v => T`Method 2 for both: $${v.Bm}A\cos(\theta_A - ${v.be}^\circ) = ${v.P}$ and $${v.Bm}A\cos(\theta_A - ${r(v.g)}^\circ) = ${v.Q}$. Divide to remove $A$, expand both cosines, get $\tan\theta_A$.`,
            v => T`$\dfrac{\cos(\theta_A - ${r(v.g)}^\circ)}{\cos(\theta_A - ${v.be}^\circ)} = ${r(v.k)}$ → $${r(v.c1)}\cos\theta_A = ${r(v.c2)}\sin\theta_A$ → $\tan\theta_A = ${r(v.c1 / v.c2)}$ → $\theta_A = ${N(v.th)}^\circ$. Then $A = \dfrac{${v.P}}{${v.Bm}\cos(${N(v.th)}^\circ - ${v.be}^\circ)} = ${N(v.A)}$ m.` ] } },

      12: { level: 2, why: 'two equations, two unknowns', type: 'dot',
        ar: T`متجهان $\vec A = 4\hat{\imath} + 8\hat{\jmath}$ و $\vec B = 6\hat{\imath} - 2\hat{\jmath}$. حاصل الضرب القياسي لـ $\vec A$ ومتجه ثالث $\vec C$ يساوي −16، وحاصل الضرب القياسي لـ $\vec B$ و $\vec C$ يساوي +18. المركبة z للمتجه $\vec C$ تساوي صفرًا. ما مقدار $\vec C$؟`,
        practice: {
          gen: R => { const v = { a1: nz(R), a2: nz(R), b1: nz(R), b2: nz(R), cx: R.int(-6, 6), cy: R.int(-6, 6) };
                      if (!v.cx || !v.cy || Math.abs(v.a1 * v.b2 - v.a2 * v.b1) < 5) return null;
                      v.P = v.a1 * v.cx + v.a2 * v.cy; v.Q = v.b1 * v.cx + v.b2 * v.cy; return Object.assign(v, q12(v)); },
          text: v => T`$\vec A = ${vec(v.a1, v.a2)}$ and $\vec B = ${vec(v.b1, v.b2)}$. A third vector $\vec C$ (z part 0) has $\vec A\cdot\vec C = ${v.P}$ and $\vec B\cdot\vec C = ${v.Q}$. Find $C_x$, $C_y$ and the magnitude of $\vec C$.`,
          parts: [ { label: 'C_x', unit: '', ans: v => v.x, abs: 0.01 }, { label: 'C_y', unit: '', ans: v => v.y, abs: 0.01 }, { label: '|C|', unit: '', ans: v => v.C } ],
          hints: [
            v => T`"scalar product" → dot product. "z component of $\vec C$ is 0" → $\vec C = x\hat{\imath} + y\hat{\jmath}$. "magnitude" → $\sqrt{x^2 + y^2}$.`,
            v => T`The angle is unknown, so use method 1 (components) for both dot products: two equations in $x$ and $y$. Solve them together.`,
            v => T`$${v.a1}x ${sg(v.a2)} ${Math.abs(v.a2)}y = ${v.P}$ and $${v.b1}x ${sg(v.b2)} ${Math.abs(v.b2)}y = ${v.Q}$ → $x = ${N(v.x)}$, $y = ${N(v.y)}$ → $|\vec C| = \sqrt{${N(v.x)}^2 + (${N(v.y)})^2} = ${N(v.C)}$.` ] } }
    },

    /* ---------- "Solve it with me" cards: one per question TYPE ---------- */
    cards: [
      { type: 'polar', attach: 1, title: 'Polar ↔ Cartesian',
        keywords: [ ['polar coordinates', '(r,\\ \\theta)'], ['(2.50 m, 30.0°)', 'r = 2.50\\ \\text{m},\\ \\theta = 30^\\circ'], ['(3.80 m, 120.0°)', 'r = 3.80\\ \\text{m},\\ \\theta = 120^\\circ'],
                    ['Cartesian coordinates', '(x,\\ y) = ?'], ['distance between them', 'd = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}'] ],
        givens: [ ['r_1,\\ \\theta_1', '2.50,\\ 30^\\circ', 'm, °', 'point 1'], ['r_2,\\ \\theta_2', '3.80,\\ 120^\\circ', 'm, °', 'point 2'],
                  ['(x,\\ y)', '?', 'm', 'for both points'], ['d', '?', 'm', 'wanted'] ],
        diagram: DG.polar,
        choose: { prompt: 'You have $(r, \\theta)$ and want $(x, y)$. Which formulas?', correct: 'A',
                  options: [ ['A', 'x = r\\cos\\theta,\\ \\ y = r\\sin\\theta', ''], ['B', 'r = \\sqrt{x^2 + y^2},\\ \\ \\theta = \\tan^{-1}(y/x)', ''] ],
                  why: 'Polar → Cartesian uses cos for x and sin for y (slide 9). B goes the other way.' },
        solve: [ 'Point 1: $x = 2.50\\cos 30^\\circ = 2.17$ m, $y = 2.50\\sin 30^\\circ = 1.25$ m', 'Point 2: $x = 3.80\\cos 120^\\circ = -1.90$ m, $y = 3.80\\sin 120^\\circ = 3.29$ m',
                 '$\\Delta x = 2.17 - (-1.90) = 4.07$, $\\Delta y = 1.25 - 3.29 = -2.04$', '$d = \\sqrt{4.07^2 + 2.04^2} = 4.55$ m' ],
        check: [ '120° is in the 2nd quadrant, so x must be negative ✓', 'A distance is never negative ✓ · units m ✓' ] },

      { type: 'resultant', attach: 8, title: 'Add vectors by components',
        keywords: [ ['four straight-line paths', '\\vec R = \\vec d_1 + \\vec d_2 + \\vec d_3 + \\vec d_4'], ['resultant displacement', '\\vec R = ?'],
                    ['measured from the starting point', '\\text{from Start to End}'], ['30.0° (below −x)', 'x<0,\\ y<0'], ['60.0° (above −x)', 'x<0,\\ y>0'] ],
        givens: [ ['\\vec d_1', '100\\ \\text{E}', 'm', '(100, 0)'], ['\\vec d_2', '300\\ \\text{S}', 'm', '(0, −300)'], ['\\vec d_3', '150', 'm', '30° south of west'],
                  ['\\vec d_4', '200', 'm', '60° north of west'], ['|\\vec R|,\\ \\theta', '?', 'm, °', 'wanted'] ],
        diagram: DG.resultant,
        choose: { prompt: 'How do you add the four walks?', correct: 'B',
                  options: [ ['A', '100 + 300 + 150 + 200', ''], ['B', 'R_x = \\Sigma x,\\ \\ R_y = \\Sigma y', ''] ],
                  why: 'Directions count: add the x parts and the y parts separately (slide 24). Adding the sizes (A) gives the distance walked, not the displacement.' },
        solve: [ '$\\vec d_3 = (-150\\cos 30^\\circ,\\ -150\\sin 30^\\circ) = (-129.9,\\ -75)$', '$\\vec d_4 = (-200\\cos 60^\\circ,\\ +200\\sin 60^\\circ) = (-100,\\ 173.2)$',
                 '$R_x = 100 + 0 - 129.9 - 100 = -129.9$ m', '$R_y = 0 - 300 - 75 + 173.2 = -201.8$ m', '$|\\vec R| = \\sqrt{129.9^2 + 201.8^2} = 240$ m',
                 '$\\tan^{-1}(-201.8 / -129.9) = 57.2^\\circ$, 3rd quadrant → $+180^\\circ$ → $\\theta = 237^\\circ$' ],
        check: [ 'Both parts are negative, so R points down-left (3rd quadrant), as in the figure ✓', '240 m is less than the 750 m walked: displacement ≤ distance ✓' ] },

      { type: 'compops', attach: 6, title: 'Component algebra',
        keywords: [ ['determine a and b', 'a = ?,\\ b = ?'], ['aA + bB + C = 0', '\\text{every part} = 0'] ],
        givens: [ ['\\vec A', '6\\hat{\\imath} - 8\\hat{\\jmath}', '', ''], ['\\vec B', '-8\\hat{\\imath} + 3\\hat{\\jmath}', '', ''], ['\\vec C', '26\\hat{\\imath} + 19\\hat{\\jmath}', '', ''], ['a,\\ b', '?', '', 'numbers (scalars)'] ],
        diagram: DG.compops,
        choose: { prompt: 'One vector equation, two unknowns. How many ordinary equations do you get?', correct: 'B',
                  options: [ ['A', '\\text{one, from the magnitudes}', ''], ['B', '\\text{two: the } \\hat{\\imath} \\text{ parts and the } \\hat{\\jmath} \\text{ parts}', ''] ],
                  why: 'A vector is zero only when each component is zero, so the î parts give one equation and the ĵ parts another.' },
        solve: [ '$\\hat{\\imath}$: $6a - 8b + 26 = 0$', '$\\hat{\\jmath}$: $-8a + 3b + 19 = 0$', '×4 and ×3: $24a - 32b = -104$, $-24a + 9b = -57$', 'Add: $-23b = -161$ → $b = 7$', '$6a = 56 - 26 = 30$ → $a = 5$' ],
        check: [ '$6(5) - 8(7) + 26 = 0$ ✓', '$-8(5) + 3(7) + 19 = 0$ ✓' ] },

      { type: 'magangle', attach: 7, title: '|A ± B| and the angle',
        keywords: [ ['precisely equal magnitudes', 'A = B'], ['one hundred times larger', '|\\vec A + \\vec B| = 100\\,|\\vec A - \\vec B|'], ['angle between them', '\\theta = ?'] ],
        givens: [ ['A,\\ B', 'A = B', '', 'same size'], ['\\text{ratio}', '100', '', '|A + B| ÷ |A − B|'], ['\\theta', '?', '°', 'wanted'] ],
        diagram: DG.magangle,
        choose: { prompt: 'You know sizes and a ratio, and want the angle between the vectors. Which formula?', correct: 'A',
                  options: [ ['A', '|\\vec A \\pm \\vec B| = \\sqrt{A^2 + B^2 \\pm 2AB\\cos\\theta}', ''], ['B', '\\vec R = (A_x + B_x)\\hat{\\imath} + (A_y + B_y)\\hat{\\jmath}', ''] ],
                  why: 'No components are given, only sizes and θ: the formula of slide 27.' },
        solve: [ 'Square: $A^2 + B^2 + 2AB\\cos\\theta = 10000(A^2 + B^2 - 2AB\\cos\\theta)$', '$B = A$: $2A^2(1 + \\cos\\theta) = 10000 \\cdot 2A^2(1 - \\cos\\theta)$',
                 'Divide by $2A^2$: $1 + \\cos\\theta = 10000 - 10000\\cos\\theta$', '$10001\\cos\\theta = 9999$ → $\\theta = 1.15^\\circ$' ],
        check: [ 'Almost parallel vectors: A + B is long and A − B is tiny, so θ near 0° makes sense ✓', 'cos θ is between −1 and 1 ✓' ] },

      { type: 'dot', attach: 12, title: 'Dot product',
        keywords: [ ['scalar product of A and C is −16', '\\vec A\\cdot\\vec C = -16'], ['scalar product of B and C is +18', '\\vec B\\cdot\\vec C = 18'],
                    ['z component of C is 0', '\\vec C = x\\hat{\\imath} + y\\hat{\\jmath}'], ['magnitude of C', '|\\vec C| = ?'] ],
        givens: [ ['\\vec A', '4\\hat{\\imath} + 8\\hat{\\jmath}', '', ''], ['\\vec B', '6\\hat{\\imath} - 2\\hat{\\jmath}', '', ''], ['\\vec A\\cdot\\vec C', '-16', '', ''], ['\\vec B\\cdot\\vec C', '18', '', ''],
                  ['x,\\ y', '?', '', 'parts of C'], ['|\\vec C|', '?', '', 'wanted'] ],
        diagram: DG.dot,
        choose: { prompt: 'The angles are unknown but A and B are in components. Which dot-product method?', correct: 'B',
                  options: [ ['A', '\\vec A\\cdot\\vec C = AC\\cos\\theta', ''], ['B', '\\vec A\\cdot\\vec C = A_xC_x + A_yC_y', ''] ],
                  why: 'Method 1 (slide 39) uses components, and it turns each dot product into an equation in x and y.' },
        solve: [ '$4x + 8y = -16$ (1)', '$6x - 2y = 18$ (2)', '(1)×6 and (2)×4: $24x + 48y = -96$, $24x - 8y = 72$', 'Subtract: $56y = -168$ → $y = -3$', '$4x - 24 = -16$ → $x = 2$', '$|\\vec C| = \\sqrt{2^2 + 3^2} = \\sqrt{13} = 3.61$' ],
        check: [ '$\\vec A\\cdot\\vec C = 4(2) + 8(-3) = -16$ ✓', '$\\vec B\\cdot\\vec C = 6(2) - 2(-3) = 18$ ✓', 'A magnitude is positive ✓' ] }
    ]
  };
})();
