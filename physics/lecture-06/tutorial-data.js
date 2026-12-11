/* Physics 1 · Lecture 6 · Tutorials 6 (revision) and 7 (Ch. 6, circular motion) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards) · assets/practice.js (practice)
   Question keys are the badges on the page: '6.1'…'6.5' (Tutorial 6), '7.1'…'7.5' (Tutorial 7).
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: an in-between value first, a unit change, or choosing the right side (top/bottom).
     Hard = stages, two objects, two unknowns solved together, a quadratic, or a range (smallest and largest).   long = about 4+ separate calculations.
   g = 9.8 m/s² (the lecture's value). No official answer sheets exist yet for these tutorials; the answers are worked out on the page.
   Translations (ar) and hints are study aids (AI-assisted). The worked solutions on the page stay lecture-only. */
(function(){
  const T = String.raw, D = Math.PI / 180, G = 9.8;
  const N = x => {                                        // short display number (KaTeX-safe)
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    return String(+x.toFixed(a >= 100 ? 1 : a >= 1 ? 2 : 3));
  };
  const cos = d => Math.cos(d * D), sin = d => Math.sin(d * D), tan = d => Math.tan(d * D);
  const ang = (x, y) => { let a = Math.atan2(y, x) / D; if (a < 0) a += 360; return a; };   // CCW from +x, 0–360
  const sg = v => v < 0 ? '-' : '+';

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const s61 = v => { const tm = 2 * v.vm / v.ac; return { tm, vp: v.ac * tm, xp: v.vm * tm }; };
  const s62 = v => { const s1 = v.v0 * v.tb + .5 * v.ar * v.tb * v.tb, v1 = v.v0 + v.ar * v.tb, y1 = s1 * sin(v.th), vy = v1 * sin(v.th);
                     const ym = y1 + vy * vy / (2 * G), tu = vy / G, td = Math.sqrt(2 * ym / G); return { s1, v1, y1, vy, ym, tu, td, tt: v.tb + tu + td }; };
  const s63 = v => { const ax = (v.vfx - v.vix) / v.t1, ay = (v.vfy - v.viy) / v.t1, t = v.t2;
                     const X = v.rix + v.vix * t + .5 * ax * t * t, Y = v.riy + v.viy * t + .5 * ay * t * t, Vx = v.vix + ax * t, Vy = v.viy + ay * t;
                     return { ax, ay, aAng: ang(ax, ay), X, Y, Vx, Vy, vAng: ang(Vx, Vy) }; };
  const s64 = v => { const a = G * sin(v.th), d = v.h / sin(v.th), sp = Math.sqrt(2 * a * d), t1 = sp / a, vx = sp * cos(v.th), vy = sp * sin(v.th);
                     const t2 = (-vy + Math.sqrt(vy * vy + 2 * G * v.H)) / G; return { a, d, sp, t1, vx, vy, t2, R: vx * t2, tt: t1 + t2 }; };
  const s65 = v => { const W = v.m * G, s = sin(v.th), c = cos(v.th); return { W, pmin: W / (s + v.mu * c), pmax: W / (s - v.mu * c) }; };
  const s71 = v => { const r = v.rc / 100, sp = v.vc / 100; return { r, sp, mu: sp * sp / (r * G) }; };
  const s72 = v => { const Tn = v.m * G / cos(v.th); return { Tn, hz: Tn * sin(v.th), vt: Tn * cos(v.th), ac: G * tan(v.th) }; };
  const s73 = v => { const c = v.D / 2 / v.Ls, s = Math.sqrt(1 - c * c), r = v.Ls * s, W = v.m * G, need = v.m * v.v * v.v / r, dif = W / c, sum = need / s;
                     return { c, s, r, W, need, dif, sum, tu: (sum + dif) / 2, tl: (sum - dif) / 2, thd: Math.acos(c) / D }; };
  const s74 = v => ({ nA: v.m * (G + v.vA * v.vA / v.rA), vB: Math.sqrt(G * v.rB) });
  const s75 = v => { const ar = v.v * v.v / v.r, at = G * sin(v.th), Tn = v.m * (ar + G * cos(v.th)); return { ar, at, Tn, a: Math.hypot(ar, at), phi: Math.atan(at / ar) / D }; };

  /* ---------- tiny diagrams for the thinking cards (currentColor = theme text) ---------- */
  const svg = body => `<svg viewBox="0 0 280 170" width="280" height="170" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar6" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const DG = {
    twostage: svg(`<line x1="10" y1="150" x2="270" y2="150" stroke-width="1"/><line x1="20" y1="150" x2="80" y2="70" stroke-width="2"/><text x="34" y="98" stroke="none">1: a = 30</text>
      <path d="M80,70 Q150,-40 240,150" fill="none" stroke-dasharray="4 4" stroke-width="1.2"/><text x="150" y="40" stroke="none">2: free fall</text><text x="48" y="146" stroke="none">53°</text><circle cx="80" cy="70" r="3" stroke="none"/><text x="86" y="84" stroke="none">engine fails</text>`),
    wallFric: svg(`<line x1="200" y1="10" x2="200" y2="160" stroke-width="2"/><rect x="160" y="60" width="40" height="40" fill="none"/><line x1="110" y1="140" x2="158" y2="84" stroke-width="2" marker-end="url(#ar6)"/><text x="104" y="120" stroke="none">P, 50°</text>
      <line x1="180" y1="100" x2="180" y2="150" stroke-width="1.6" marker-end="url(#ar6)"/><text x="184" y="148" stroke="none">mg</text><line x1="160" y1="70" x2="126" y2="70" stroke-width="1.6" marker-end="url(#ar6)"/><text x="120" y="64" stroke="none">n</text>
      <line x1="206" y1="80" x2="206" y2="40" stroke-width="1.6" marker-end="url(#ar6)"/><line x1="214" y1="80" x2="214" y2="120" stroke-width="1.6" marker-end="url(#ar6)" opacity=".5"/><text x="220" y="62" stroke="none">f up (P min)</text><text x="220" y="118" stroke="none">f down (P max)</text>`),
    fricC: svg(`<ellipse cx="120" cy="96" rx="100" ry="40" fill="none" stroke-width="1.2"/><circle cx="120" cy="96" r="3" stroke="none"/><circle cx="190" cy="96" r="7" fill="none" stroke-width="1.6"/>
      <line x1="190" y1="96" x2="140" y2="96" stroke-width="2" marker-end="url(#ar6)"/><text x="150" y="88" stroke="none">f</text><line x1="120" y1="96" x2="183" y2="96" stroke-dasharray="2 3" stroke-width=".7"/><text x="140" y="112" stroke="none">r = 0.3 m</text><text x="196" y="72" stroke="none">v = 0.5 m/s</text><text x="10" y="20" stroke="none">top view: only f is sideways</text>`),
    conical: svg(`<line x1="100" y1="12" x2="180" y2="12" stroke-width="1.4"/><line x1="140" y1="12" x2="140" y2="150" stroke-dasharray="3 3" stroke-width=".7"/><line x1="140" y1="12" x2="190" y2="120" stroke-width="1.4"/>
      <circle cx="190" cy="120" r="6" fill="none" stroke-width="1.6"/><line x1="190" y1="120" x2="172" y2="80" stroke-width="2" marker-end="url(#ar6)"/><text x="160" y="74" stroke="none">T</text><line x1="190" y1="120" x2="190" y2="160" stroke-width="2" marker-end="url(#ar6)"/><text x="196" y="158" stroke="none">mg</text>
      <line x1="190" y1="128" x2="150" y2="128" stroke-width="1.4" marker-end="url(#ar6)" stroke-dasharray="3 2"/><text x="120" y="142" stroke="none">T sin θ</text><text x="146" y="48" stroke="none">θ</text>`),
    twoString: svg(`<rect x="60" y="8" width="10" height="154" fill="none"/><line x1="70" y1="30" x2="160" y2="85" stroke-width="1.4"/><line x1="70" y1="140" x2="160" y2="85" stroke-width="1.4"/><circle cx="160" cy="85" r="6" fill="none" stroke-width="1.6"/>
      <line x1="160" y1="85" x2="124" y2="63" stroke-width="2" marker-end="url(#ar6)"/><text x="112" y="56" stroke="none">T_u</text><line x1="160" y1="85" x2="124" y2="107" stroke-width="2" marker-end="url(#ar6)"/><text x="110" y="124" stroke="none">T_l</text>
      <line x1="160" y1="85" x2="160" y2="125" stroke-width="2" marker-end="url(#ar6)"/><text x="166" y="124" stroke="none">mg</text><text x="176" y="40" stroke="none">cos θ = 1.5/2</text><text x="176" y="56" stroke="none">r = 2 sin θ</text>`),
    dipHill: svg(`<path d="M6,60 C30,60 40,140 80,140 C120,140 130,40 160,34 C190,30 210,60 230,90" fill="none" stroke-width="1.4"/><circle cx="80" cy="140" r="5" stroke="none"/><text x="70" y="160" stroke="none">A</text>
      <line x1="80" y1="140" x2="80" y2="100" stroke-width="2" marker-end="url(#ar6)"/><text x="86" y="108" stroke="none">n</text><text x="92" y="128" stroke="none">centre above</text>
      <circle cx="160" cy="34" r="5" stroke="none"/><text x="156" y="22" stroke="none">B</text><line x1="160" y1="34" x2="160" y2="74" stroke-width="2" marker-end="url(#ar6)"/><text x="166" y="72" stroke="none">mg (n = 0)</text><text x="170" y="90" stroke="none">centre below</text>`),
    ropeAngle: svg(`<line x1="90" y1="12" x2="170" y2="12" stroke-width="1.4"/><line x1="130" y1="12" x2="130" y2="150" stroke-dasharray="3 3" stroke-width=".7"/><line x1="130" y1="12" x2="170" y2="122" stroke-width="1.4"/>
      <circle cx="170" cy="122" r="6" fill="none" stroke-width="1.6"/><line x1="170" y1="122" x2="154" y2="78" stroke-width="2" marker-end="url(#ar6)"/><text x="142" y="76" stroke="none">T</text>
      <line x1="170" y1="122" x2="170" y2="164" stroke-width="2" marker-end="url(#ar6)"/><text x="176" y="160" stroke="none">mg</text><text x="136" y="50" stroke="none">20°</text>
      <text x="186" y="112" stroke="none">mg cos θ: along the cord (out)</text><text x="186" y="128" stroke="none">mg sin θ: along the path</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l6',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: { meeting: 'Meeting problem (one at constant speed, one speeding up)', twostage: 'Two stages: engine on, then free fall', kin2d: '2-D constant acceleration (î, ĵ)',
             inclineProj: 'Down a smooth incline, then a projectile', wallFric: 'Static friction: smallest and largest push',
             fricC: 'Friction is the centripetal force', conical: 'Conical pendulum', twoString: 'Two strings: two unknowns in a circle',
             dipHill: 'Bottom of a dip, top of a hill', ropeAngle: 'A rope at an angle in a vertical circle' },
    q: {
      '6.1': { level: 2, why: 'two motions with one meeting time: set the two positions equal and factorise', type: 'meeting',
        ar: T`سائق يقود سيارته على طريق مستقيم بسرعة ثابتة 15.0 m/s. في اللحظة التي يمر فيها بشرطي مرور متوقف بدراجته النارية، يبدأ الشرطي بالتسارع بمعدل 2.00 m/s² ليلحق به. بفرض أن الشرطي يحافظ على هذا التسارع، (a) أوجد الزمن اللازم ليصل الشرطي إلى السائق. أوجد (b) سرعة الشرطي و(c) إزاحته الكلية عندما يلحق بالسائق.`,
        practice: {
          gen: R => { const v = { vm: R.step(8, 30, .5), ac: R.step(1, 5, .5) }; return Object.assign(v, s61(v)); },
          text: v => T`A motorist drives at a constant ${v.vm} m/s. As she passes a parked police officer, he starts from rest with an acceleration of ${v.ac} m/s². Find (a) the time he needs to reach her, (b) his speed then, (c) his displacement then.`,
          parts: [ { label: '(a) t', unit: 's', ans: v => v.tm }, { label: '(b) v', unit: 'm/s', ans: v => v.vp }, { label: '(c) Δx', unit: 'm', ans: v => v.xp } ],
          hints: [
            v => T`"constant speed" → the motorist: $x_m = ${v.vm}t$. "starts … accelerate at ${v.ac} m/s²" from a parked bike → the officer: $v_i = 0$, $x_p = \tfrac12 (${v.ac})t^2$. "reach / overtake" → same place at the same time: $x_p = x_m$.`,
            v => T`$\tfrac12 (${v.ac})t^2 = ${v.vm}t$ → take $t$ out: $t\left(\tfrac12 (${v.ac})t - ${v.vm}\right) = 0$, and $t = 0$ is the start. Then $v = at$ and $\Delta x = ${v.vm}t$.`,
            v => T`$t = \dfrac{2(${v.vm})}{${v.ac}} = ${N(v.tm)}$ s. $v = ${v.ac} \times ${N(v.tm)} = ${N(v.vp)}$ m/s. $\Delta x = ${v.vm} \times ${N(v.tm)} = ${N(v.xp)}$ m.` ] } },

      '6.2': { level: 3, why: 'two stages: a straight line with the engine, then free fall; split the speed into parts; up and down separately', long: true, type: 'twostage',
        ar: T`مقلاع (منجنيق) يطلق صاروخًا بزاوية 53.0° فوق الأفقي بسرعة ابتدائية 100 m/s. يبدأ محرك الصاروخ بالاحتراق فورًا، ولمدة 3.00 s يتحرك الصاروخ على خط حركته الأصلي بتسارع 30.0 m/s². ثم يتعطل المحرك ويتحرك الصاروخ سقوطًا حرًا. أوجد (a) أقصى ارتفاع يصل إليه الصاروخ، (b) زمن طيرانه الكلي.`,
        practice: {
          gen: R => { const v = { th: R.step(30, 70, 1), v0: R.step(50, 150, 10), ar: R.step(10, 40, 5), tb: R.step(2, 5, .5) }; return Object.assign(v, s62(v)); },
          text: v => T`A rocket is launched at ${v.th}° above the horizontal at ${v.v0} m/s. For ${v.tb} s it moves along that line with an acceleration of ${v.ar} m/s²; then its engine fails and it is in free fall. Find (a) the maximum altitude, (b) the total time of flight (it lands at the launch level).`,
          parts: [ { label: '(a) y_max', unit: 'm', ans: v => v.ym }, { label: '(b) t', unit: 's', ans: v => v.tt } ],
          hints: [
            v => T`"moves along its initial line … acceleration ${v.ar} m/s²" → stage 1 is a straight line at ${v.th}°: $\Delta s = v_i t + \tfrac12 a t^2$. "engine fails … free fall" → stage 2: $a_y = -9.8$, starting with the speed and height at the end of stage 1.`,
            v => T`End of stage 1: $\Delta s = ${N(v.s1)}$ m, $v = ${N(v.v1)}$ m/s. Height $y_1 = \Delta s \sin ${v.th}^\circ$, $v_y = v \sin ${v.th}^\circ$. Rise: $\Delta y = v_y^2/(2g)$. Time up $v_y/g$, time down $\sqrt{2y_{max}/g}$.`,
            v => T`$y_1 = ${N(v.y1)}$ m, $v_y = ${N(v.vy)}$ m/s. $y_{max} = ${N(v.y1)} + \dfrac{${N(v.vy)}^2}{19.6} = ${N(v.ym)}$ m. $t = ${v.tb} + ${N(v.tu)} + ${N(v.td)} = ${N(v.tt)}$ s.` ] } },

      '6.3': { level: 2, why: 'a = Δv/t in each direction, then the position equation with t = 25 s, and the quadrant rule for the angles', long: true, type: 'kin2d',
        ar: T`سمكة تسبح في مستوى أفقي سرعتها $\vec v_i = (4.00\hat{\imath} + 1.00\hat{\jmath})$ m/s عند نقطة في المحيط موضعها بالنسبة لصخرة معينة $\vec r_i = (10.0\hat{\imath} - 4.00\hat{\jmath})$ m. بعد أن تسبح السمكة بتسارع ثابت لمدة 20.0 s تصبح سرعتها $\vec v = (20.0\hat{\imath} - 5.00\hat{\jmath})$ m/s. (a) ما مركبات تسارع السمكة؟ (b) ما اتجاه تسارعها بالنسبة لمتجه الوحدة $\hat{\imath}$؟ (c) إذا حافظت السمكة على تسارع ثابت، فأين تكون عند t = 25.0 s وفي أي اتجاه تتحرك؟`,
        practice: {
          gen: R => { const v = { vix: R.int(-5, 8), viy: R.int(-4, 4), rix: R.int(-10, 20), riy: R.int(-10, 10), t1: R.step(10, 30, 5) };
                      v.vfx = v.vix + R.int(-20, 20); v.vfy = v.viy + R.int(-15, 15); v.t2 = v.t1 + R.step(5, 10, 5);
                      if (v.vfx === v.vix || v.vfy === v.viy) return null; Object.assign(v, s63(v)); return Math.abs(v.Vx) < .5 || Math.abs(v.Vy) < .5 ? null : v; },
          text: v => T`A fish has $\vec v_i = (${v.vix}\hat{\imath} ${sg(v.viy)} ${Math.abs(v.viy)}\hat{\jmath})$ m/s at $\vec r_i = (${v.rix}\hat{\imath} ${sg(v.riy)} ${Math.abs(v.riy)}\hat{\jmath})$ m. After ${v.t1} s of constant acceleration its velocity is $(${v.vfx}\hat{\imath} ${sg(v.vfy)} ${Math.abs(v.vfy)}\hat{\jmath})$ m/s. Find (a) $a_x$, $a_y$, (b) the direction of $\vec a$ (θ CCW from +x, 0–360°), (c) its position at t = ${v.t2} s and the direction it moves then (θ CCW from +x).`,
          parts: [ { label: '(a) a_x', unit: 'm/s²', ans: v => v.ax, abs: .005 }, { label: '(a) a_y', unit: 'm/s²', ans: v => v.ay, abs: .005 }, { label: '(b) θ of a', unit: '°', ans: v => v.aAng, abs: .1 },
                   { label: '(c) x', unit: 'm', ans: v => v.X, abs: .5 }, { label: '(c) y', unit: 'm', ans: v => v.Y, abs: .5 }, { label: '(c) θ of v', unit: '°', ans: v => v.vAng, abs: .1 } ],
          hints: [
            v => T`"constant acceleration" → the 2-D equations of Lecture 3, one for x and one for y. "After ${v.t1} s … its velocity is" → $\vec v_f$ at $t = ${v.t1}$ s. "where is it at t = ${v.t2} s" → $\vec r$ at $t = ${v.t2}$ s.`,
            v => T`$a_x = \dfrac{v_{xf} - v_{xi}}{t}$, $a_y = \dfrac{v_{yf} - v_{yi}}{t}$. Then $x = x_i + v_{xi}t + \tfrac12 a_x t^2$ (same for y), $v_x = v_{xi} + a_x t$. Angle: $\tan^{-1}(y/x)$ + the quadrant fix.`,
            v => T`$a_x = ${N(v.ax)}$, $a_y = ${N(v.ay)}$ m/s² → $\theta = ${N(v.aAng)}^\circ$. At ${v.t2} s: $x = ${N(v.X)}$ m, $y = ${N(v.Y)}$ m; $\vec v = (${N(v.Vx)}, ${N(v.Vy)})$ m/s → $${N(v.vAng)}^\circ$.` ] } },

      '6.4': { level: 3, why: 'two stages: a smooth incline (Newton), then a projectile with a quadratic for the time', long: true, type: 'inclineProj',
        ar: T`كتلة كتلتها m = 2.00 kg تُترك من السكون على ارتفاع h = 0.500 m فوق سطح طاولة، عند قمة مستوى مائل بزاوية θ = 30.0° كما في الشكل P5.101. المستوى المائل أملس ومثبت على طاولة ارتفاعها H = 2.00 m. (a) أوجد تسارع الكتلة أثناء انزلاقها على المستوى المائل. (b) ما سرعة الكتلة لحظة مغادرتها المستوى المائل؟ (c) على أي بُعد من الطاولة تصطدم الكتلة بالأرض؟ (d) ما الزمن المنقضي من لحظة ترك الكتلة حتى اصطدامها بالأرض؟`,
        practice: {
          gen: R => { const v = { th: R.step(20, 45, 5), h: R.step(.3, 1, .1), H: R.step(1, 3, .5) }; return Object.assign(v, s64(v)); },
          text: v => T`A block is released from rest at the top of a smooth ${v.th}° incline, ${v.h} m above a table top. The incline ends at the table's edge; the table is ${v.H} m high. Find (a) the acceleration on the incline, (b) its speed as it leaves the incline, (c) how far from the table it lands, (d) the total time from release to the floor.`,
          parts: [ { label: '(a) a', unit: 'm/s²', ans: v => v.a }, { label: '(b) v', unit: 'm/s', ans: v => v.sp }, { label: '(c) R', unit: 'm', ans: v => v.R }, { label: '(d) t', unit: 's', ans: v => v.tt } ],
          hints: [
            v => T`"frictionless incline" → $a = g\sin\theta$ along the slope. "released from rest" → $v_i = 0$. "leaves the incline" → a projectile, moving ${v.th}° below the horizontal, falling ${v.H} m.`,
            v => T`Slope length $d = h/\sin\theta$, then $v^2 = 2ad$ and $t_1 = v/a$. In the air: $v_x = v\cos\theta$, $v_{yi} = -v\sin\theta$, $-H = v_{yi}t - 4.9t^2$ → $t_2$, and $R = v_x t_2$.`,
            v => T`$a = ${N(v.a)}$ m/s², $d = ${N(v.d)}$ m, $v = ${N(v.sp)}$ m/s, $t_1 = ${N(v.t1)}$ s. $4.9t^2 + ${N(v.vy)}t - ${v.H} = 0$ → $t_2 = ${N(v.t2)}$ s. $R = ${N(v.vx)} \times ${N(v.t2)} = ${N(v.R)}$ m. Total $${N(v.tt)}$ s.` ] } },

      '6.5': { level: 3, why: 'two cases (about to slide down / up) give a range; P has parts in two directions', type: 'wallFric',
        ar: T`كتلة كتلتها 3.00 kg تُدفع نحو حائط بقوة $\vec P$ تصنع زاوية θ = 50.0° مع الأفقي كما في الشكل P5.66. معامل الاحتكاك السكوني بين الكتلة والحائط 0.250. أوجد القيم الممكنة لمقدار $\vec P$ التي تجعل الكتلة تبقى ساكنة.`,
        practice: {
          gen: R => { const v = { m: R.step(1, 6, .5), th: R.step(30, 70, 5), mu: R.step(.1, .5, .05) }; if (sin(v.th) - v.mu * cos(v.th) < .1) return null; return Object.assign(v, s65(v)); },
          text: v => T`A ${v.m} kg block is pushed against a vertical wall by a force P at ${v.th}° above the horizontal (pushing up and into the wall). The coefficient of static friction is ${v.mu}. Find the smallest and the largest P that keep the block still.`,
          parts: [ { label: 'P min', unit: 'N', ans: v => v.pmin }, { label: 'P max', unit: 'N', ans: v => v.pmax } ],
          hints: [
            v => T`"remain stationary" → $\Sigma F = 0$ both ways, with friction at most $\mu_s n$. "possible values" → two limits: about to slide down (friction up) and about to slide up (friction down).`,
            v => T`Into the wall: $n = P\cos ${v.th}^\circ$. Up/down: $P\sin ${v.th}^\circ \pm \mu_s P\cos ${v.th}^\circ = mg$ (+ for P min, − for P max).`,
            v => T`$mg = ${N(v.W)}$ N. $P_{min} = \dfrac{${N(v.W)}}{\sin ${v.th}^\circ + ${v.mu}\cos ${v.th}^\circ} = ${N(v.pmin)}$ N. $P_{max} = \dfrac{${N(v.W)}}{\sin ${v.th}^\circ - ${v.mu}\cos ${v.th}^\circ} = ${N(v.pmax)}$ N.` ] } },

      '7.1': { level: 2, why: 'cm → m first; then friction = mv²/r with n = mg, and the mass cancels', type: 'fricC',
        ar: T`عملة معدنية موضوعة على بُعد 30.0 cm من مركز قرص دوّار أفقي تنزلق عندما تصبح سرعتها 50.0 cm/s. (a) ما القوة التي تسبب التسارع المركزي عندما تكون العملة ساكنة بالنسبة للقرص؟ (b) ما معامل الاحتكاك السكوني بين العملة والقرص؟`,
        practice: {
          gen: R => { const v = { rc: R.int(10, 50), vc: R.step(20, 120, 5) }; Object.assign(v, s71(v)); return v.mu > 1.2 || v.mu < .02 ? null : v; },
          text: v => T`A coin ${v.rc} cm from the centre of a turning horizontal turntable slips when its speed reaches ${v.vc} cm/s. Find the coefficient of static friction between the coin and the turntable.`,
          parts: [ { label: 'μ_s', unit: '', ans: v => v.mu } ],
          hints: [
            v => T`"slips when its speed is" → friction is at its maximum: $f = \mu_s n$. "horizontal turntable" → $n = mg$, and friction is the only sideways force, so it is the centripetal force. "${v.rc} cm", "${v.vc} cm/s" → change to m and m/s.`,
            v => T`$\mu_s m g = \dfrac{m v^2}{r}$ → m cancels → $\mu_s = \dfrac{v^2}{r g}$.`,
            v => T`$r = ${N(v.r)}$ m, $v = ${N(v.sp)}$ m/s. $\mu_s = \dfrac{${N(v.sp)}^2}{${N(v.r)} \times 9.8} = ${N(v.mu)}$.` ] } },

      '7.2': { level: 2, why: 'tension from the vertical balance first, then its two parts and a = T sin θ / m', type: 'conical',
        ar: T`لديك بندول مخروطي ثقله 80.0 kg معلّق بسلك طوله 10.0 m يصنع زاوية 5.00° مع الرأسي (الشكل P6.9). أوجد (a) المركبتين الأفقية والرأسية للقوة التي يؤثر بها السلك على البندول، (b) التسارع القطري (المركزي) للثقل.`,
        practice: {
          gen: R => { const v = { m: R.step(20, 120, 5), L: R.int(2, 15), th: R.int(3, 40) }; return Object.assign(v, s72(v)); },
          text: v => T`A conical pendulum has a ${v.m} kg bob on a ${v.L} m wire at ${v.th}° to the vertical. Find (a) the horizontal and vertical components of the wire's force on the bob, (b) the radial acceleration of the bob.`,
          parts: [ { label: '(a) horizontal', unit: 'N', ans: v => v.hz }, { label: '(a) vertical', unit: 'N', ans: v => v.vt }, { label: '(b) a_c', unit: 'm/s²', ans: v => v.ac } ],
          hints: [
            v => T`"force exerted by the wire" → the tension $T$, along the wire. "horizontal and vertical components" → $T\sin\theta$ and $T\cos\theta$ (θ from the vertical). "radial acceleration" → $a_c$, toward the centre.`,
            v => T`Up/down: $T\cos\theta = mg$. Toward the centre: $T\sin\theta = m a_c$ (slide 22). The length ${v.L} m is not needed.`,
            v => T`$T\cos ${v.th}^\circ = mg = ${N(v.vt)}$ N → $T = ${N(v.Tn)}$ N. $T\sin ${v.th}^\circ = ${N(v.hz)}$ N. $a_c = ${N(v.hz)}/${v.m} = ${N(v.ac)}$ m/s².` ] } },

      '7.3': { level: 3, why: 'geometry for the angle and the radius first, then two unknown tensions from two equations', long: true, type: 'twoString',
        ar: T`جسم كتلته 4.00 kg مربوط بقضيب رأسي بخيطين كما في الشكل P6.11. يدور الجسم في دائرة أفقية بسرعة ثابتة 6.00 m/s. أوجد الشد في (a) الخيط العلوي، (b) الخيط السفلي.`,
        practice: {
          gen: R => { const v = { m: R.step(1, 8, .5), Ls: R.step(1, 3, .5), v: R.step(3, 10, .5) }; v.D = R.step(1, 2 * v.Ls * .9, .5);
                      Object.assign(v, s73(v)); return v.tl < 1 || v.c > .95 || v.c < .2 ? null : v; },
          text: v => T`A ${v.m} kg object is tied to a vertical rod by two strings, each ${v.Ls} m long, tied to the rod ${v.D} m apart. It goes round a horizontal circle at a constant ${v.v} m/s with both strings tight. Find the tension in (a) the upper string, (b) the lower string.`,
          parts: [ { label: '(a) T_upper', unit: 'N', ans: v => v.tu }, { label: '(b) T_lower', unit: 'N', ans: v => v.tl } ],
          hints: [
            v => T`"two strings" → two unknowns, $T_u$ (up and in) and $T_l$ (down and in). "horizontal circle at constant speed" → up/down: $\Sigma F_y = 0$; toward the rod: $\Sigma F = mv^2/r$. The knots are ${v.D} m apart, so each string goes ${N(v.D / 2)} m up or down.`,
            v => T`$\cos\theta = \dfrac{${N(v.D / 2)}}{${v.Ls}}$, $r = ${v.Ls}\sin\theta$. Up/down: $(T_u - T_l)\cos\theta = mg$. In: $(T_u + T_l)\sin\theta = mv^2/r$. Add the two results.`,
            v => T`$\cos\theta = ${N(v.c)}$, $\sin\theta = ${N(v.s)}$, $r = ${N(v.r)}$ m. $T_u - T_l = ${N(v.dif)}$, $T_u + T_l = \dfrac{${N(v.need)}}{${N(v.s)}} = ${N(v.sum)}$. $T_u = ${N(v.tu)}$ N, $T_l = ${N(v.tl)}$ N.` ] } },

      '7.4': { level: 2, why: 'pick the right sign at each point (centre above at A, below at B); at B the limit is n = 0', type: 'dipHill',
        ar: T`عربة أفعوانية كتلتها 500 kg وهي محمّلة بالركاب بالكامل. (a) إذا كانت سرعة العربة 20.0 m/s عند النقطة Ⓐ، فما القوة التي يؤثر بها المسار على العربة عند هذه النقطة؟ (b) ما أقصى سرعة يمكن أن تكون للعربة عند Ⓑ وتبقى على المسار؟`,
        practice: {
          gen: R => { const v = { m: R.step(200, 800, 50), vA: R.int(10, 30), rA: R.int(5, 20), rB: R.int(8, 30) }; return Object.assign(v, s74(v)); },
          text: v => T`A ${v.m} kg roller-coaster car moves at ${v.vA} m/s at the bottom A of a dip of radius ${v.rA} m. Later it goes over the top B of a hill of radius ${v.rB} m. Find (a) the force of the track on the car at A, (b) the maximum speed at B for which it stays on the track.`,
          parts: [ { label: '(a) n_A', unit: 'N', ans: v => v.nA }, { label: '(b) v_max at B', unit: 'm/s', ans: v => v.vB } ],
          hints: [
            v => T`"force exerted by the track" → the normal force $n$. A is the bottom of a dip → the centre is above. B is the top of a hill → the centre is below. "maximum speed … still remain on the track" → the track pushes nothing: $n = 0$.`,
            v => T`A: $n - mg = \dfrac{mv^2}{r}$ → $n = m(g + v^2/r)$. B: $mg - n = \dfrac{mv^2}{r}$ with $n = 0$ → $v = \sqrt{g r}$.`,
            v => T`$n_A = ${v.m}\left(9.8 + \dfrac{${v.vA}^2}{${v.rA}}\right) = ${N(v.nA)}$ N. $v_B = \sqrt{9.8 \times ${v.rB}} = ${N(v.vB)}$ m/s.` ] } },

      '7.5': { level: 3, why: 'non-uniform: split mg along the cord and along the path, then add the two accelerations at 90°', long: true, type: 'ropeAngle',
        ar: T`أحد طرفي حبل مثبت، ويُربط بطرفه الآخر جسم صغير كتلته 0.500 kg، ويتأرجح في جزء من دائرة رأسية نصف قطرها 2.00 m كما في الشكل P6.18. عندما تكون θ = 20.0° تكون سرعة الجسم 8.00 m/s. في هذه اللحظة أوجد (a) الشد في الخيط، (b) المركبتين المماسية والقطرية للتسارع، (c) التسارع الكلي.`,
        practice: {
          gen: R => { const v = { m: R.step(.2, 2, .1), r: R.step(.5, 3, .25), th: R.step(5, 60, 5), v: R.step(2, 10, .5) }; return Object.assign(v, s75(v)); },
          text: v => T`A ${v.m} kg object on a cord of length ${v.r} m swings in a vertical circle below the fixed end. When the cord is at ${v.th}° from the vertical, the speed is ${v.v} m/s. Find (a) the tension, (b) $a_t$ and $a_r$, (c) the total acceleration and its angle from the cord.`,
          parts: [ { label: '(a) T', unit: 'N', ans: v => v.Tn }, { label: '(b) a_t', unit: 'm/s²', ans: v => v.at }, { label: '(b) a_r', unit: 'm/s²', ans: v => v.ar },
                   { label: '(c) |a|', unit: 'm/s²', ans: v => v.a }, { label: '(c) angle', unit: '°', ans: v => v.phi, abs: .1 } ],
          hints: [
            v => T`"swings in a vertical circle" → non-uniform: both $a_r$ and $a_t$. "θ = ${v.th}°" from the vertical below the fixed end → $mg\cos\theta$ lies along the cord (away from the centre), $mg\sin\theta$ along the path.`,
            v => T`Along the cord: $T - mg\cos\theta = \dfrac{mv^2}{r}$. Along the path: $mg\sin\theta = m a_t$ → $a_t = g\sin\theta$. $a_r = v^2/r$, $|\vec a| = \sqrt{a_r^2 + a_t^2}$, angle $\tan^{-1}(a_t/a_r)$.`,
            v => T`$a_r = \dfrac{${v.v}^2}{${v.r}} = ${N(v.ar)}$, $a_t = 9.8\sin ${v.th}^\circ = ${N(v.at)}$ m/s². $T = ${v.m}(${N(v.ar)} + 9.8\cos ${v.th}^\circ) = ${N(v.Tn)}$ N. $|\vec a| = ${N(v.a)}$ m/s² at $${N(v.phi)}^\circ$ from the cord.` ] } }
    },

    /* ---------- "Solve it with me" cards: one per question TYPE ---------- */
    cards: [
      { type: 'twostage', attach: '6.2', title: 'Two stages: engine on, then free fall',
        keywords: [ ['at an angle of 53.0° … initial speed of 100 m/s', '\\theta = 53^\\circ,\\ v_i = 100'], ['for 3.00 s … along its initial line … 30.0 m/s²', '\\text{stage 1: a line},\\ a = 30'],
                    ['engine fails … free fall', '\\text{stage 2: } a_y = -9.8'], ['maximum altitude', 'v_y = 0'], ['total time of flight', 't_1 + t_{up} + t_{down}'] ],
        givens: [ ['v_i', '100', 'm/s', 'at 53°'], ['a', '30.0', 'm/s²', 'stage 1 only'], ['t_1', '3.00', 's', 'stage 1'], ['y_{max},\\ t', '?', 'm, s', ''] ],
        diagram: DG.twostage,
        choose: { prompt: 'In stage 1 the rocket moves along a straight line at 53°. What do you find first?', correct: 'A',
                  options: [ ['A', '\\Delta s = v_i t + \\tfrac12 a t^2,\\ v = v_i + at\\ \\text{along the line}', ''], ['B', 'y = v_{yi}t - \\tfrac12 g t^2\\ \\text{right away}', ''] ],
                  why: 'With the engine on, the acceleration (30 m/s²) is along the line, not −g. Use the 1-D equations along the line first, then split Δs and v into x and y parts.' },
        solve: [ '$\\Delta s = 100(3) + \\tfrac12(30)(9) = 435$ m, $v = 190$ m/s', '$y_1 = 435\\sin 53^\\circ = 347$ m, $v_y = 190\\sin 53^\\circ = 151.7$ m/s', 'Rise: $\\Delta y = 151.7^2/19.6 = 1175$ m → $y_{max} = 1522$ m ≈ 1.52 km', '$t = 3 + 15.5 + 17.6 = 36.1$ s' ],
        check: [ 'The engine part is short (3 s) but gives most of the speed ✓', 'Down takes longer than up (it falls farther than it rose in stage 2) ✓' ] },

      { type: 'wallFric', attach: '6.5', title: 'Static friction: smallest and largest push',
        keywords: [ ['pushed up against a wall by a force P … 50.0° with the horizontal', 'P\\cos 50^\\circ\\ \\text{in},\\ P\\sin 50^\\circ\\ \\text{up}'], ['coefficient of static friction 0.250', 'f \\le 0.25\\,n'],
                    ['remain stationary', '\\Sigma F = 0'], ['possible values', 'P_{min} \\le P \\le P_{max}'] ],
        givens: [ ['m', '3.00', 'kg', 'mg = 29.4 N'], ['\\theta', '50^\\circ', '°', 'from the horizontal'], ['\\mu_s', '0.250', '', ''], ['P', '?', 'N', 'a range'] ],
        diagram: DG.wallFric,
        choose: { prompt: 'For the smallest P, which way does friction point?', correct: 'A',
                  options: [ ['A', '\\text{up: the block is about to slide down}', ''], ['B', '\\text{down}', ''] ],
                  why: 'With too small a push the block would slide down, so friction (which opposes that) points up and helps P hold the weight. For the largest P it would slide up, so friction points down.' },
        solve: [ '$n = P\\cos 50^\\circ$', 'P min: $P\\sin 50^\\circ + 0.25P\\cos 50^\\circ = 29.4$ → $P = 31.7$ N', 'P max: $P\\sin 50^\\circ - 0.25P\\cos 50^\\circ = 29.4$ → $P = 48.6$ N', '$31.7 \\le P \\le 48.6$ N' ],
        check: [ 'P min &lt; P max ✓', 'With no friction P would be mg/sin 50° = 38.4 N: it lies between the two ✓' ] },

      { type: 'fricC', attach: '7.1', title: 'Friction is the centripetal force',
        keywords: [ ['30.0 cm from the center', 'r = 0.3\\ \\text{m}'], ['slips when its speed is 50.0 cm/s', 'f = f_{max} = \\mu_s n,\\ v = 0.5'], ['rotating, horizontal turntable', 'n = mg'], ['coefficient of static friction', '\\mu_s = ?'] ],
        givens: [ ['r', '0.300', 'm', 'from 30.0 cm'], ['v', '0.500', 'm/s', 'from 50.0 cm/s'], ['m', '—', '', 'not given: it cancels'], ['\\mu_s', '?', '', ''] ],
        diagram: DG.fricC,
        choose: { prompt: 'Which equation finds μ<sub>s</sub>?', correct: 'B',
                  options: [ ['A', '\\mu_s = \\dfrac{v^2}{r}', ''], ['B', '\\mu_s m g = \\dfrac{m v^2}{r} \\Rightarrow \\mu_s = \\dfrac{v^2}{r g}', ''] ],
                  why: 'Friction (μ<sub>s</sub>mg at the moment it slips) is the only force toward the centre, so it equals mv²/r. The mass cancels, as on the flat curve (slide 37). v²/r alone is a<sub>c</sub>, not μ.' },
        solve: [ '$r = 0.300$ m, $v = 0.500$ m/s', '$\\mu_s = \\dfrac{0.5^2}{0.3 \\times 9.8} = \\dfrac{0.25}{2.94}$', '$\\mu_s = 0.0850$' ],
        check: [ 'No units: a coefficient ✓', 'Small, as the coin moves slowly ✓' ] },

      { type: 'conical', attach: '7.2', title: 'Conical pendulum',
        keywords: [ ['conical pendulum', '\\text{horizontal circle},\\ T\\ \\text{and}\\ mg'], ['80.0-kg bob', 'm = 80'], ['angle of 5.00° with the vertical', '\\theta = 5^\\circ\\ \\text{from the vertical}'],
                    ['horizontal and vertical components of the force exerted by the wire', 'T\\sin\\theta,\\ T\\cos\\theta'], ['radial acceleration', 'a_c'] ],
        givens: [ ['m', '80.0', 'kg', ''], ['L', '10.0', 'm', 'not needed'], ['\\theta', '5.00^\\circ', '°', ''], ['T\\sin\\theta,\\ T\\cos\\theta,\\ a_c', '?', 'N, m/s²', ''] ],
        diagram: DG.conical,
        choose: { prompt: 'Which equation gives the tension first?', correct: 'A',
                  options: [ ['A', 'T\\cos\\theta = mg', ''], ['B', 'T = mg', ''] ],
                  why: 'Up/down there is no acceleration: the vertical part of T balances the weight (slide 20). T is a little more than mg because only its cos θ part holds the weight.' },
        solve: [ '$T = \\dfrac{80 \\times 9.8}{\\cos 5^\\circ} = 787$ N', 'Vertical: $T\\cos 5^\\circ = 784$ N; horizontal: $T\\sin 5^\\circ = 68.6$ N', '$a_c = 68.6/80 = 0.857$ m/s²' ],
        check: [ 'The horizontal part is small, as the angle is small ✓', '$a_c = g\\tan 5^\\circ = 0.857$ ✓' ] },

      { type: 'twoString', attach: '7.3', title: 'Two strings: two unknowns in a circle',
        keywords: [ ['attached to a vertical rod by two strings', 'T_u,\\ T_l'], ['horizontal circle at constant speed 6.00 m/s', '\\Sigma F_y = 0,\\ \\Sigma F_c = mv^2/r'], ['2.00 m strings, 3.00 m apart', '\\cos\\theta = 1.5/2'] ],
        givens: [ ['m', '4.00', 'kg', 'mg = 39.2 N'], ['v', '6.00', 'm/s', ''], ['\\cos\\theta,\\ r', '0.75,\\ 1.32', '—, m', 'from the figure'], ['T_u,\\ T_l', '?', 'N', ''] ],
        diagram: DG.twoString,
        choose: { prompt: 'Which pair of equations do you solve?', correct: 'B',
                  options: [ ['A', 'T_u = mg,\\ \\ T_l = \\dfrac{mv^2}{r}', ''], ['B', '(T_u - T_l)\\cos\\theta = mg,\\ \\ (T_u + T_l)\\sin\\theta = \\dfrac{mv^2}{r}', ''] ],
                  why: 'Both strings pull toward the rod, so both help the centripetal force. Up/down, the upper string pulls up and the lower one pulls down. Two unknowns need both equations together.' },
        solve: [ '$T_u - T_l = 39.2/0.75 = 52.3$ N', '$T_u + T_l = \\dfrac{4(36)/1.32}{0.661} = 164.6$ N', 'Add: $T_u = 108$ N, then $T_l = 56.2$ N' ],
        check: [ 'The upper string carries more (it also holds the weight) ✓', 'Both positive: both strings are tight ✓' ] },

      { type: 'dipHill', attach: '7.4', title: 'Bottom of a dip, top of a hill',
        keywords: [ ['500 kg', 'm = 500'], ['speed of 20.0 m/s at point A', 'v_A = 20'], ['force exerted by the track', 'n'], ['maximum speed … at B … still remain on the track', 'n_B = 0'] ],
        givens: [ ['m', '500', 'kg', ''], ['r_A,\\ v_A', '10,\\ 20', 'm, m/s', 'A: bottom of a dip'], ['r_B', '15', 'm', 'B: top of a hill'], ['n_A,\\ v_B', '?', 'N, m/s', ''] ],
        diagram: DG.dipHill,
        choose: { prompt: 'At B the car rides on top of the hill. Which equation?', correct: 'A',
                  options: [ ['A', 'mg - n = \\dfrac{mv^2}{r}', ''], ['B', 'n + mg = \\dfrac{mv^2}{r}', ''] ],
                  why: 'On top of the track, n pushes up (away from the centre) and mg points down (toward it): mg − n = mv²/r, like the Ferris wheel seat (slide 26). n + mg is for upside down inside a loop.' },
        solve: [ 'A: $n = 500(9.8 + 400/10) = 2.49 \\times 10^4$ N, up', 'B: $n = 0$ → $mg = \\dfrac{mv^2}{r}$', '$v_{max} = \\sqrt{9.8 \\times 15} = 12.1$ m/s' ],
        check: [ 'At A, n is about 5 times mg: the riders feel very heavy ✓', 'v<sub>max</sub> has no m: any car leaves the hill above 12.1 m/s ✓' ] },

      { type: 'ropeAngle', attach: '7.5', title: 'A rope at an angle in a vertical circle',
        keywords: [ ['swings in a section of a vertical circle', '\\text{non-uniform: } a_r,\\ a_t'], ['radius 2.00 m', 'r = 2'], ['θ = 20.0° … speed 8.00 m/s', '\\theta = 20^\\circ,\\ v = 8'],
                    ['tension in the string', 'T'], ['tangential and radial components', 'a_t,\\ a_r'], ['total acceleration', '\\sqrt{a_r^2 + a_t^2}'] ],
        givens: [ ['m', '0.500', 'kg', ''], ['r', '2.00', 'm', ''], ['\\theta,\\ v', '20^\\circ,\\ 8', '°, m/s', ''], ['T,\\ a_t,\\ a_r,\\ a', '?', 'N, m/s²', ''] ],
        diagram: DG.ropeAngle,
        choose: { prompt: 'Along the cord (toward the fixed end), which equation?', correct: 'B',
                  options: [ ['A', 'T - mg = \\dfrac{mv^2}{r}', ''], ['B', 'T - mg\\cos\\theta = \\dfrac{mv^2}{r}', ''] ],
                  why: 'Only the part of mg along the cord, mg cos θ (pointing away from the centre), goes in this equation (slide 31). mg sin θ lies along the path and gives a<sub>t</sub>.' },
        solve: [ '$a_r = 8^2/2 = 32.0$ m/s²', '$T = 0.5(32 + 9.8\\cos 20^\\circ) = 20.6$ N', '$a_t = 9.8\\sin 20^\\circ = 3.35$ m/s²', '$|\\vec a| = \\sqrt{32^2 + 3.35^2} = 32.2$ m/s², $\\tan^{-1}(3.35/32) = 5.98^\\circ$ from the cord' ],
        check: [ 'T is more than mg = 4.9 N: it also gives mv²/r ✓', 'a<sub>t</sub> &lt; g ✓' ] }
    ]
  };
})();
