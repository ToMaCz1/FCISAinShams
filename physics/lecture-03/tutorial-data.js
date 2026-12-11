/* Physics 1 · Lecture 3 · Tutorial 3 (Motion in two dimensions) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards) · assets/practice.js (practice)
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: find an in-between value first, choose the equation, or a sign/unit step.
     Hard = stages or two objects, a quadratic, or an unknown speed inside the path equation.   long = about 4+ separate calculations.
   Up = +, origin at the launch point, g = 9.8 m/s² (the lecture's values).
   Translations (ar) and hints are study aids (AI-assisted). The worked solutions on the page stay lecture-only. */
(function(){
  const T = String.raw, D = Math.PI / 180, G = 9.8;
  const N = x => {                                        // short display number (KaTeX-safe)
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    return String(+x.toFixed(a >= 100 ? 1 : a >= 1 ? 2 : 3));
  };
  const cos = d => Math.cos(d * D), sin = d => Math.sin(d * D), tan = d => Math.tan(d * D);
  const sg = v => v < 0 ? '-' : '+';
  const nz = (R, a, b) => { let v = 0; while (!v) v = R.int(a, b); return v; };

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const q1 = v => ({ rx: v.A * v.t, ry: v.B * v.t - 4.9 * v.t * v.t, vx: v.A, vy: v.B - G * v.t });
  const q2 = v => { const x = v.vix * v.t2 + .5 * v.ax * v.t2 * v.t2, y = v.viy * v.t2 + .5 * v.ay * v.t2 * v.t2, vx = v.vix + v.ax * v.t2, vy = v.viy + v.ay * v.t2;
                    return { fx: v.vix + v.ax * v.t1, fy: v.viy + v.ay * v.t1, x, y, vx, vy, sp: Math.hypot(vx, vy), am: Math.hypot(v.ax, v.ay) }; };
  const q3 = v => { const t = v.V / v.ay, y = v.V * t - .5 * v.ay * t * t, x = .5 * v.ax * t * t; return { t, x, y, d: Math.hypot(x, y) }; };
  const q4 = v => { const vx = v.v * cos(v.th), vy = -v.v * sin(v.th), x = vx * v.t, H = -(vy * v.t - 4.9 * v.t * v.t), tc = (vy + Math.sqrt(vy * vy + 4 * 4.9 * v.D)) / (2 * 4.9);
                    return { vx, vy, x, H, tc }; };
  const q5 = v => { const vx = v.v * cos(v.th), vy = v.v * sin(v.th), tt = v.X / vx, y = vy * tt - 4.9 * tt * tt, va = Math.sqrt(2 * G * y), tu = va / G;
                    return { vx, vy, tt, y, va, tu, tw: tt - tu }; };
  const q6 = v => { const dy = v.hoop - v.hp, k = v.d * tan(v.th) - dy, v2 = G * v.d * v.d / (2 * cos(v.th) ** 2 * k); return { dy, k, v2, vi: Math.sqrt(v2) }; };
  const q7 = v => { const vm = v.vk * 1000, Rm = v.Rk * 1000, s2 = G * Rm / (vm * vm), th = Math.asin(s2) / D / 2; return { vm, Rm, s2, th, T: 2 * vm * sin(th) / G }; };
  const q8 = v => ({ g: v.v * v.v / v.R });
  const q9 = v => { const v1 = Math.sqrt(2 * v.a * v.L), t1 = v1 / v.a, vx = v1 * cos(v.al), vy0 = -v1 * sin(v.al), vyf = -Math.sqrt(vy0 * vy0 + 2 * G * v.H);
                    const t2 = (vyf - vy0) / -G; return { v1, t1, vx, vy0, vyf, vf: Math.hypot(vx, vyf), ang: Math.atan(-vyf / vx) / D, t2, tot: t1 + t2, dx: vx * t2 }; };

  /* ---------- tiny diagrams for the thinking cards (currentColor = theme text) ---------- */
  const svg = body => `<svg viewBox="0 0 280 170" width="280" height="170" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const DG = {
    kin2d: svg(`<text x="40" y="22" stroke="none" font-size="12">x column</text><text x="170" y="22" stroke="none" font-size="12">y column</text>
      <line x1="140" y1="10" x2="140" y2="130" stroke-width=".8" opacity=".5"/>
      <text x="20" y="50" stroke="none">v_xi = 3, v_xf = 9</text><text x="150" y="50" stroke="none">v_yi = −2, v_yf = 7</text>
      <text x="20" y="74" stroke="none">a_x = ?</text><text x="150" y="74" stroke="none">a_y = ?</text>
      <line x1="40" y1="100" x2="240" y2="100" stroke-width="1.2" marker-end="url(#ar3)"/><text x="105" y="118" stroke="none">same t = 3 s</text>
      <text x="20" y="158" stroke="none">start at the origin: x_i = y_i = 0</text>`),
    proj: svg(`<rect x="20" y="30" width="34" height="120" fill="none" stroke-width="1.2"/><line x1="10" y1="150" x2="270" y2="150" stroke-width="1"/>
      <line x1="54" y1="30" x2="100" y2="47" stroke-width="1.6" marker-end="url(#ar3)"/><text x="104" y="52" stroke="none">8 m/s, 20° below</text>
      <path d="M54,30 Q130,58 190,150" fill="none" stroke-dasharray="4 3"/><text x="58" y="22" stroke="none">(0, 0)  up = +</text>
      <text x="196" y="140" stroke="none">Δy = −h</text><text x="110" y="164" stroke="none">x = ?   t = 3 s</text>`),
    target: svg(`<line x1="10" y1="150" x2="270" y2="150" stroke-width="1"/><circle cx="40" cy="100" r="4" stroke="none"/><text x="20" y="92" stroke="none">(0, 0)</text>
      <line x1="40" y1="100" x2="72" y2="73" stroke-width="1.6" marker-end="url(#ar3)"/><text x="76" y="72" stroke="none">v_i = ?, 40°</text>
      <path d="M40,100 Q140,10 230,76" fill="none" stroke-dasharray="4 3"/><line x1="214" y1="78" x2="246" y2="78" stroke-width="2.2"/><text x="200" y="94" stroke="none">(10, 1.05)</text>
      <line x1="40" y1="100" x2="40" y2="150" stroke-width=".8"/><text x="44" y="130" stroke="none">2.00 m</text><text x="150" y="164" stroke="none">hoop 3.05 m high</text>`),
    range: svg(`<line x1="10" y1="140" x2="270" y2="140" stroke-width="1"/><path d="M30,140 Q140,-40 250,140" fill="none" stroke-width="1.4"/>
      <line x1="140" y1="50" x2="140" y2="140" stroke-dasharray="3 3"/><text x="146" y="100" stroke="none">h</text><text x="120" y="44" stroke="none">v_y = 0</text>
      <line x1="30" y1="155" x2="250" y2="155" stroke-width=".8"/><text x="132" y="167" stroke="none">R</text>
      <text x="60" y="130" stroke="none">t_h</text><text x="200" y="130" stroke="none">t_h</text><text x="10" y="20" stroke="none">lands at the launch level → symmetric</text>`),
    twostage: svg(`<path d="M10,20 L130,110 L130,160" fill="none" stroke-width="1.4"/><line x1="130" y1="160" x2="270" y2="160" stroke-dasharray="6 4" opacity=".7"/>
      <text x="40" y="40" stroke="none">stage 1: straight line</text><text x="58" y="54" stroke="none">a = 4, from rest, 50 m</text>
      <path d="M130,110 Q170,130 200,160" fill="none" stroke-dasharray="4 3"/><text x="150" y="104" stroke="none">stage 2: projectile</text><text x="160" y="118" stroke="none">a = −g</text>
      <text x="96" y="140" stroke="none">30 m</text><text x="134" y="122" stroke="none">↘ 37°</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l3',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: { rt: 'r(t) → differentiate', kin2d: '2-D constant acceleration', proj: 'Projectile, landing below the launch',
             target: 'Projectile through a given point', range: 'Range & max-height formulas', twostage: 'Two stages' },
    q: {
      1: { level: 2, why: 'derivatives, then put t = 3', long: true, type: 'rt',
        ar: T`تُضرب كرة جولف من على قاعدتها عند حافة جُرف. إحداثياها x و y كدالتين في الزمن: $x = (18.0\ \text{m/s})t$ و $y = (4.00\ \text{m/s})t - (4.90\ \text{m/s}^2)t^2$. (a) اكتب تعبيرًا متجهًا لموضع الكرة كدالة في الزمن باستخدام متجهي الوحدة $\hat{\imath}$ و $\hat{\jmath}$. وبالتفاضل أوجد (b) متجه السرعة $\vec v$ كدالة في الزمن، (c) متجه التسارع $\vec a$ كدالة في الزمن، ثم أوجدها عند t = 3.00 s.`,
        practice: {
          gen: R => { const v = { A: R.int(8, 25), B: R.int(2, 12), t: R.int(1, 5) }; return Object.assign(v, q1(v)); },
          text: v => T`A ball's coordinates are $x = (${v.A}\ \text{m/s})t$ and $y = (${v.B}\ \text{m/s})t - (4.90\ \text{m/s}^2)t^2$. Find $\vec r$, $\vec v$ and $\vec a$ at $t = ${v.t}$ s.`,
          parts: [ { label: 'r_x', unit: 'm', ans: v => v.rx, abs: 0.05 }, { label: 'r_y', unit: 'm', ans: v => v.ry, abs: 0.05 },
                   { label: 'v_x', unit: 'm/s', ans: v => v.vx, abs: 0.05 }, { label: 'v_y', unit: 'm/s', ans: v => v.vy, abs: 0.05 }, { label: 'a_y', unit: 'm/s²', ans: () => -9.8, abs: 0.05 } ],
          hints: [
            v => T`"vector expression … using $\hat{\imath}$ and $\hat{\jmath}$" → $\vec r = x\hat{\imath} + y\hat{\jmath}$. "by taking derivatives" → $\vec v = d\vec r/dt$, $\vec a = d\vec v/dt$.`,
            v => T`Differentiate each part on its own: $${v.A}t \to ${v.A}$, $${v.B}t \to ${v.B}$, $4.9t^2 \to 9.8t$. Then put $t = ${v.t}$ in.`,
            v => T`$\vec r = ${v.A}t\,\hat{\imath} + (${v.B}t - 4.9t^2)\hat{\jmath}$ → at ${v.t} s: $(${N(v.rx)}\hat{\imath} ${sg(v.ry)} ${N(Math.abs(v.ry))}\hat{\jmath})$ m. $\vec v = ${v.A}\hat{\imath} + (${v.B} - 9.8t)\hat{\jmath}$ → $(${v.A}\hat{\imath} ${sg(v.vy)} ${N(Math.abs(v.vy))}\hat{\jmath})$ m/s. $\vec a = -9.8\hat{\jmath}$ m/s².` ] } },

      2: { level: 2, why: 'a first, then r(t) and v(t)', long: true, type: 'kin2d',
        ar: T`عند t = 0، جُسيم يتحرك في المستوى xy بتسارع ثابت، سرعته $\vec v_i = (3.00\hat{\imath} - 2.00\hat{\jmath})$ m/s وهو عند نقطة الأصل. عند t = 3.00 s تصبح سرعته $\vec v = (9.00\hat{\imath} + 7.00\hat{\jmath})$ m/s. أوجد: (a) التسارع، (b) متجه الموضع ومتجه السرعة عند أي زمن t، (c) إحداثيات الجسيم وسرعته القياسية عند t = 2.00 s.`,
        practice: {
          gen: R => { const v = { vix: R.int(-5, 5), viy: R.int(-5, 5), ax: nz(R, -4, 4), ay: nz(R, -4, 4), t1: R.int(2, 5), t2: R.int(1, 4) }; Object.assign(v, q2(v));
                      return v.t1 === v.t2 || v.sp < 0.5 ? null : v; },
          text: v => T`At $t = 0$ a particle is at the origin with $\vec v_i = (${v.vix}\hat{\imath} ${sg(v.viy)} ${Math.abs(v.viy)}\hat{\jmath})$ m/s. It has constant acceleration, and at $t = ${v.t1}$ s its velocity is $(${v.fx}\hat{\imath} ${sg(v.fy)} ${Math.abs(v.fy)}\hat{\jmath})$ m/s. Find $a_x$, $a_y$, then the coordinates and the speed at $t = ${v.t2}$ s.`,
          parts: [ { label: 'a_x', unit: 'm/s²', ans: v => v.ax, abs: 0.01 }, { label: 'a_y', unit: 'm/s²', ans: v => v.ay, abs: 0.01 },
                   { label: `x at t₂`, unit: 'm', ans: v => v.x, abs: 0.05 }, { label: `y at t₂`, unit: 'm', ans: v => v.y, abs: 0.05 }, { label: 'speed at t₂', unit: 'm/s', ans: v => v.sp } ],
          hints: [
            v => T`"constant acceleration" → the kinematic equations work in x and in y. "at the origin" → $x_i = y_i = 0$. "speed" → $\sqrt{v_x^2 + v_y^2}$.`,
            v => T`Equation 1 in each column gives $a_x$ and $a_y$. Then equation 2 gives $x$ and $y$, and equation 1 gives $v_x$, $v_y$ at $t = ${v.t2}$ s.`,
            v => T`$${v.fx} = ${v.vix} + ${v.t1}a_x$ → $a_x = ${v.ax}$; $${v.fy} = ${v.viy} + ${v.t1}a_y$ → $a_y = ${v.ay}$. At ${v.t2} s: $x = ${v.vix}(${v.t2}) + \tfrac12(${v.ax})(${v.t2})^2 = ${N(v.x)}$, $y = ${N(v.y)}$ m; $v = (${N(v.vx)}, ${N(v.vy)})$ → speed $= ${N(v.sp)}$ m/s.` ] } },

      3: { level: 2, why: 'max y means the vertical velocity is 0: get t first', long: true, type: 'kin2d',
        ar: T`عند t = 0، يغادر جُسيم نقطة الأصل بسرعة 5.0 m/s في اتجاه y الموجب، وتسارعه $\vec a = (3.0\hat{\imath} - 2.0\hat{\jmath})$ m/s². في اللحظة التي يصل فيها الجسيم إلى أكبر إحداثي y، كم يبعد عن نقطة الأصل؟`,
        practice: {
          gen: R => { const v = { V: R.step(2, 10, 0.5), ax: R.step(1, 5, 0.5), ay: R.step(1, 5, 0.5) }; return Object.assign(v, q3(v)); },
          text: v => T`At $t = 0$ a particle leaves the origin at ${v.V} m/s in the +y direction, with $\vec a = (${v.ax}\hat{\imath} - ${v.ay}\hat{\jmath})$ m/s². When it reaches its maximum y coordinate, how far is it from the origin?`,
          parts: [ { label: 't at max y', unit: 's', ans: v => v.t }, { label: 'distance from the origin', unit: 'm', ans: v => v.d } ],
          hints: [
            v => T`"in the positive y direction" → $v_{yi} = ${v.V}$, $v_{xi} = 0$. "maximum y coordinate" → $v_{yf} = 0$. "how far … from the origin" → $d = \sqrt{x^2 + y^2}$.`,
            v => T`Equation 1 in y with $v_{yf} = 0$ gives t. Then equation 2 in y and in x (same t), then Pythagoras.`,
            v => T`$0 = ${v.V} - ${v.ay}t$ → $t = ${N(v.t)}$ s. $y = ${v.V}t - \tfrac12(${v.ay})t^2 = ${N(v.y)}$ m, $x = \tfrac12(${v.ax})t^2 = ${N(v.x)}$ m. $d = \sqrt{${N(v.x)}^2 + ${N(v.y)}^2} = ${N(v.d)}$ m.` ] } },

      4: { level: 3, why: 'a negative vertical velocity, and a quadratic in (c)', long: true, type: 'proj',
        ar: T`تُقذف كرة من نافذة في طابق علوي من مبنى بسرعة ابتدائية $v_0$ = 8.00 m/s بزاوية θ = 20.0° تحت الأفقي، وتصطدم بالأرض بعد t = 3.00 s. (a) على أي بُعد أفقي من قاعدة المبنى تصطدم الكرة بالأرض؟ (b) أوجد الارتفاع الذي قُذفت منه الكرة. (c) كم من الوقت تستغرق الكرة لتصل إلى نقطة تقع 10.0 m تحت مستوى الإطلاق؟`,
        practice: {
          gen: R => { const v = { v: R.int(4, 15), th: R.step(10, 45, 5), t: R.step(2, 4, 0.5), D: R.step(5, 20, 5) }; Object.assign(v, q4(v)); return v.D > 0.8 * v.H ? null : v; },
          text: v => T`A ball is thrown from a window at ${v.v} m/s, ${v.th}° below the horizontal, and hits the ground ${v.t} s later. Find (a) how far from the building it lands, (b) the height of the window, (c) the time to reach ${v.D} m below the launch level.`,
          parts: [ { label: '(a) x', unit: 'm', ans: v => v.x }, { label: '(b) height', unit: 'm', ans: v => v.H }, { label: '(c) t', unit: 's', ans: v => v.tc } ],
          hints: [
            v => T`"below the horizontal" → $v_{yi} = -v_i\sin\theta$ (up = +). "strikes the ground" → $\Delta y = -h$. "${v.D} m below the level of launching" → $\Delta y = -${v.D}$.`,
            v => T`x: $\Delta x = v_{xi}t$. y: $\Delta y = v_{yi}t - \tfrac12gt^2$. For (c) this is a quadratic in t: keep the positive root.`,
            v => T`$v_{xi} = ${N(v.vx)}$, $v_{yi} = ${N(v.vy)}$ m/s. (a) $${N(v.vx)} \times ${v.t} = ${N(v.x)}$ m. (b) $\Delta y = ${N(v.vy)}(${v.t}) - 4.9(${v.t})^2 = -${N(v.H)}$ → ${N(v.H)} m. (c) $4.9t^2 + ${N(-v.vy)}t - ${v.D} = 0$ → $t = ${N(v.tc)}$ s.` ] } },

      5: { level: 3, why: 'two objects meet: arrow and apple', long: true, type: 'target',
        ar: 'رامي سهام يطلق سهمًا بسرعة 45.0 m/s بزاوية 50.0° مع الأفقي. مساعد يقف على أرض مستوية على بُعد 150 m أفقيًا من نقطة الإطلاق يقذف تفاحة رأسيًا لأعلى بأقل سرعة ابتدائية لازمة لتلتقي بمسار السهم. (a) ما السرعة الابتدائية للتفاحة؟ (b) بعد كم ثانية من إطلاق السهم يجب قذف التفاحة حتى يصيبها السهم؟',
        practice: {
          gen: R => { const v = { v: R.int(30, 60), th: R.step(35, 65, 5), X: R.step(80, 200, 10) }; Object.assign(v, q5(v)); return v.y < 5 || v.tw < 0.2 ? null : v; },
          text: v => T`An arrow is shot at ${v.v} m/s, ${v.th}° above the horizontal. ${v.X} m downrange, an apple is thrown straight up with the minimum speed needed to meet the arrow's path. Find (a) the apple's initial speed and (b) how long after the arrow the apple must be thrown.`,
          parts: [ { label: '(a) apple speed', unit: 'm/s', ans: v => v.va }, { label: '(b) throw time', unit: 's', ans: v => v.tw } ],
          hints: [
            v => T`"${v.X} m downrange" → the arrow's $\Delta x = ${v.X}$. "minimum initial speed … to meet the path" → the apple just reaches the arrow's height there: its $v_f = 0$ at that height.`,
            v => T`Arrow: $t_{hit} = ${v.X}/(v_i\cos\theta)$, then its $y$ at $t_{hit}$. Apple: $0 = v^2 - 2gy$ and $0 = v - gt_{up}$. Throw it at $t_{hit} - t_{up}$.`,
            v => T`$t_{hit} = ${v.X}/${N(v.vx)} = ${N(v.tt)}$ s. $y = ${N(v.vy)}(${N(v.tt)}) - 4.9(${N(v.tt)})^2 = ${N(v.y)}$ m. Apple: $v = \sqrt{2(9.8)(${N(v.y)})} = ${N(v.va)}$ m/s, $t_{up} = ${N(v.tu)}$ s. Throw at $${N(v.tt)} - ${N(v.tu)} = ${N(v.tw)}$ s.` ] } },

      6: { level: 3, why: 'the unknown launch speed sits inside the path equation', type: 'target',
        ar: 'لاعب كرة سلة طوله 2.00 m يقف على الأرض على بُعد 10.0 m من السلة كما في الشكل. إذا قذف الكرة بزاوية 40.0° مع الأفقي، فما السرعة الابتدائية اللازمة لتمر الكرة في الحلقة دون أن تصطدم باللوح الخلفي؟ ارتفاع السلة 3.05 m.',
        practice: {
          gen: R => { const v = { hp: R.step(1.7, 2.2, 0.05), hoop: 3.05, d: R.step(4, 12, 0.5), th: R.step(35, 60, 5) }; Object.assign(v, q6(v)); return v.k < 0.5 ? null : v; },
          text: v => T`A player releases the ball ${v.hp} m above the floor, ${v.d} m (horizontally) from a basket that is 3.05 m high. He shoots at ${v.th}° above the horizontal. What initial speed puts the ball through the hoop?`,
          parts: [ { label: 'v_i', unit: 'm/s', ans: v => v.vi } ],
          hints: [
            v => T`"${v.hp} m" and "3.05 m" → the hoop is $\Delta y = 3.05 - ${v.hp} = ${N(v.dy)}$ m above the release point. "${v.d} m from the basket" → $\Delta x = ${v.d}$ m.`,
            v => T`t is not asked, and $v_i$ is unknown: use the path equation $y = x\tan\theta - \tfrac12g\left(\frac{x}{v_i\cos\theta}\right)^2$ and solve for $v_i$.`,
            v => T`$${N(v.dy)} = ${v.d}\tan ${v.th}^\circ - 4.9\,\dfrac{${v.d}^2}{v_i^2\cos^2 ${v.th}^\circ}$ → $v_i^2 = \dfrac{9.8(${v.d})^2}{2\cos^2 ${v.th}^\circ\,(${N(v.d * tan(v.th))} - ${N(v.dy)})} = ${N(v.v2)}$ → $v_i = ${N(v.vi)}$ m/s.` ] } },

      7: { level: 2, why: 'R backwards, pick the angle, then t', type: 'range',
        ar: 'السرعة الابتدائية لقذيفة مدفع 0.20 km/s. إذا كان يجب أن تصيب القذيفة هدفًا على مسافة أفقية 3.0 km من المدفع، فما أقل زمن طيران للقذيفة؟',
        practice: {
          gen: R => { const v = { vk: R.step(0.1, 0.4, 0.05), Rk: R.step(0.5, 8, 0.5) }; Object.assign(v, q7(v)); return v.s2 > 0.98 ? null : v; },
          text: v => T`A cannon ball leaves at ${v.vk} km/s and must hit a target on the same level ${v.Rk} km away. What is the minimum time of flight?`,
          parts: [ { label: 'θ (smaller angle)', unit: '°', ans: v => v.th, abs: 0.1 }, { label: 'minimum time', unit: 's', ans: v => v.T } ],
          hints: [
            v => T`"km/s", "km" → change to m/s and m first. "horizontal distance" on the same level → the range R. "minimum time" → of the two angles, take the smaller one.`,
            v => T`$R = \dfrac{v_i^2\sin 2\theta}{g}$ → $\sin 2\theta = \dfrac{gR}{v_i^2}$. Then $t_R = \dfrac{2v_i\sin\theta}{g}$.`,
            v => T`$\sin 2\theta = \dfrac{9.8(${N(v.Rm)})}{${N(v.vm)}^2} = ${N(v.s2)}$ → $2\theta = ${N(2 * v.th)}^\circ$ → $\theta = ${N(v.th)}^\circ$. $t_R = \dfrac{2(${N(v.vm)})\sin ${N(v.th)}^\circ}{9.8} = ${N(v.T)}$ s.` ] } },

      8: { level: 1, why: 'one formula: maximum range = v²/g', type: 'range',
        ar: 'رائدة فضاء على كوكب غريب وجدت أنها تستطيع القفز لأقصى مسافة أفقية 15.0 m إذا كانت سرعتها الابتدائية 3.00 m/s. ما تسارع السقوط الحر على هذا الكوكب؟',
        practice: {
          gen: R => { const v = { R: R.step(5, 30, 1), v: R.step(2, 6, 0.5) }; return Object.assign(v, q8(v)); },
          text: v => T`On another planet, an astronaut's maximum horizontal jump is ${v.R} m when her initial speed is ${v.v} m/s. What is the free-fall acceleration there?`,
          parts: [ { label: 'g', unit: 'm/s²', ans: v => v.g } ],
          hints: [
            v => T`"maximum horizontal distance" → $R_{max}$, at 45°. "free-fall acceleration" → $g = ?$`,
            v => T`$R_{max} = \dfrac{v_i^2}{g}$, so $g = \dfrac{v_i^2}{R_{max}}$.`,
            v => T`$g = \dfrac{${v.v}^2}{${v.R}} = ${N(v.g)}$ m/s².` ] } },

      9: { level: 3, why: 'two stages: incline, then projectile', long: true, type: 'twostage',
        ar: 'سيارة متوقفة على منحدر شديد يطل على المحيط، يميل بزاوية 37.0° تحت الأفقي. ترك السائق المهمل السيارة على وضع المحايد، وفرامل اليد معطلة. تبدأ السيارة من السكون عند t = 0 وتتدحرج لأسفل المنحدر بتسارع ثابت 4.00 m/s²، فتقطع 50.0 m حتى حافة جُرف رأسي ارتفاعه 30.0 m فوق المحيط. أوجد: (a) سرعة السيارة عند حافة الجرف والزمن الذي تصل فيه، (b) سرعة السيارة المتجهة عند سقوطها في المحيط، (c) الزمن الكلي لحركة السيارة، (d) موضع السيارة عند سقوطها في المحيط بالنسبة لقاعدة الجرف.',
        practice: {
          gen: R => { const v = { al: R.step(20, 45, 1), a: R.step(2, 6, 0.5), L: R.step(20, 80, 5), H: R.step(10, 50, 5) }; return Object.assign(v, q9(v)); },
          text: v => T`A car starts from rest on an incline ${v.al}° below the horizontal and rolls down with $a = ${v.a}$ m/s² for ${v.L} m to the edge of a cliff ${v.H} m above the ocean. Find (a) its speed and time at the edge, (b) its speed and angle below the horizontal when it lands, (c) the total time, (d) how far from the base of the cliff it lands.`,
          parts: [ { label: '(a) speed at the edge', unit: 'm/s', ans: v => v.v1 }, { label: '(a) time at the edge', unit: 's', ans: v => v.t1 },
                   { label: '(b) landing speed', unit: 'm/s', ans: v => v.vf }, { label: '(b) angle below horizontal', unit: '°', ans: v => v.ang, abs: 0.1 },
                   { label: '(c) total time', unit: 's', ans: v => v.tot }, { label: '(d) Δx', unit: 'm', ans: v => v.dx } ],
          hints: [
            v => T`"starting from rest" → $v_i = 0$ on the incline. "edge of a vertical cliff" → stage 2 starts there with the speed of stage 1, ${v.al}° below the horizontal. "${v.H} m above the ocean" → $\Delta y = -${v.H}$ m.`,
            v => T`Stage 1 (straight line): $v^2 = 2aL$, $v = at$. Stage 2 (projectile): $v_{xi} = v\cos\alpha$, $v_{yi} = -v\sin\alpha$, $v_{yf}^2 = v_{yi}^2 - 2g\Delta y$, $t_2 = (v_{yf} - v_{yi})/(-g)$, $\Delta x = v_{xi}t_2$.`,
            v => T`$v = \sqrt{2(${v.a})(${v.L})} = ${N(v.v1)}$ m/s, $t_1 = ${N(v.t1)}$ s. $v_{xi} = ${N(v.vx)}$, $v_{yi} = ${N(v.vy0)}$, $v_{yf} = ${N(v.vyf)}$ m/s → $${N(v.vf)}$ m/s at $${N(v.ang)}^\circ$ below. $t_2 = ${N(v.t2)}$ s, total $${N(v.tot)}$ s. $\Delta x = ${N(v.vx)} \times ${N(v.t2)} = ${N(v.dx)}$ m.` ] } }
    },

    /* ---------- "Solve it with me" cards: one per question TYPE ---------- */
    cards: [
      { type: 'kin2d', attach: 2, title: '2-D constant acceleration',
        keywords: [ ['constant acceleration', '\\text{the kinematic equations, in x and in y}'], ['is at the origin', 'x_i = 0,\\ y_i = 0'],
                    ['v_i = (3.00î − 2.00ĵ) m/s', 'v_{xi} = 3,\\ v_{yi} = -2'], ['At t = 3.00 s … v = (9.00î + 7.00ĵ)', 'v_{xf} = 9,\\ v_{yf} = 7'], ['speed', '\\sqrt{v_x^2 + v_y^2}'] ],
        givens: [ ['v_{xi},\\ v_{yi}', '3,\\ -2', 'm/s', 'at t = 0'], ['v_{xf},\\ v_{yf}', '9,\\ 7', 'm/s', 'at t = 3 s'], ['a_x,\\ a_y', '?', 'm/s²', '(a)'],
                  ['\\vec r(t),\\ \\vec v(t)', '?', '', '(b)'], ['(x, y),\\ \\text{speed}', '?', 'm, m/s', '(c) at t = 2 s'] ],
        diagram: DG.kin2d,
        choose: { prompt: 'You know v<sub>i</sub>, v<sub>f</sub> and t in each direction. Which equation gives a<sub>x</sub> and a<sub>y</sub>?', correct: 'A',
                  options: [ ['A', 'v_{xf} = v_{xi} + a_x t,\\ \\ v_{yf} = v_{yi} + a_y t', ''], ['B', 'x_f - x_i = v_{xi}t + \\tfrac12 a_x t^2', ''] ],
                  why: 'Equation 1 has v<sub>i</sub>, v<sub>f</sub>, a and t: only a is unknown. Equation 2 needs the position, which is not given at t = 3 s.' },
        solve: [ 'x: $9 = 3 + 3a_x$ → $a_x = 2$ m/s²', 'y: $7 = -2 + 3a_y$ → $a_y = 3$ m/s²', '$\\vec r = (3t + t^2)\\hat{\\imath} + (-2t + 1.5t^2)\\hat{\\jmath}$ m',
                 '$\\vec v = (3 + 2t)\\hat{\\imath} + (-2 + 3t)\\hat{\\jmath}$ m/s', 't = 2: $(10, 2)$ m and $\\vec v = 7\\hat{\\imath} + 4\\hat{\\jmath}$', 'speed $= \\sqrt{49 + 16} = 8.06$ m/s' ],
        check: [ 'Check v(t) at t = 3: $(3 + 6, -2 + 9) = (9, 7)$ ✓', 'At t = 0, r(t) gives (0, 0), the origin ✓' ] },

      { type: 'proj', attach: 4, title: 'Projectile, landing below the launch',
        keywords: [ ['20.0° below the horizontal', 'v_{yi} = -v_i\\sin 20^\\circ'], ['strikes the ground t = 3.00 s later', 't = 3\\ \\text{s},\\ \\Delta y = -h'],
                    ['how far horizontally', '\\Delta x = ?'], ['10.0 m below the level of launching', '\\Delta y = -10\\ \\text{m}'] ],
        givens: [ ['v_i', '8.00', 'm/s', ''], ['\\theta', '20^\\circ', '°', 'below the horizontal'], ['t', '3.00', 's', 'to the ground'], ['a_y', '-9.8', 'm/s²', 'free fall'],
                  ['\\Delta x,\\ h', '?', 'm', '(a), (b)'], ['t', '?', 's', '(c) for Δy = −10 m'] ],
        diagram: DG.proj,
        choose: { prompt: 'It lands BELOW the launch point. How do you find the height?', correct: 'B',
                  options: [ ['A', 'h = \\dfrac{v_i^2\\sin^2\\theta}{2g}', ''], ['B', '\\Delta y = v_{yi}t - \\tfrac12 gt^2', ''] ],
                  why: 'The h formula is the max height above the launch, and here the ball never goes up. Slide 24: use Δy = v<sub>yi</sub>t − ½gt² and solve.' },
        solve: [ '$v_{xi} = 8\\cos 20^\\circ = 7.52$ m/s, $v_{yi} = -8\\sin 20^\\circ = -2.74$ m/s', '(a) $\\Delta x = 7.52 \\times 3 = 22.6$ m',
                 '(b) $\\Delta y = -2.74(3) - 4.9(9) = -52.3$ m → height 52.3 m', '(c) $-10 = -2.74t - 4.9t^2$ → $4.9t^2 + 2.74t - 10 = 0$', '$t = (-2.74 + 14.27)/9.8 = 1.18$ s' ],
        check: [ '1.18 s is less than 3 s, because 10 m is less than 52.3 m ✓', 'Δy is negative: the ball is below the window ✓' ] },

      { type: 'target', attach: 6, title: 'Projectile through a given point',
        keywords: [ ['2.00 m tall', '\\text{release at } y = 2.00\\ \\text{m}'], ['10.0 m from the basket', '\\Delta x = 10\\ \\text{m}'], ['basket height is 3.05 m', '\\Delta y = 3.05 - 2.00 = 1.05\\ \\text{m}'],
                    ['40.0° angle with the horizontal', '\\theta_i = 40^\\circ'], ['what initial speed', 'v_i = ?'] ],
        givens: [ ['\\Delta x', '10.0', 'm', 'to the hoop'], ['\\Delta y', '1.05', 'm', 'hoop above the hands'], ['\\theta_i', '40^\\circ', '°', ''], ['v_i', '?', 'm/s', 'wanted'] ],
        diagram: DG.target,
        choose: { prompt: 'You know a point (x, y) on the path but not t or v<sub>i</sub>. Which equation?', correct: 'A',
                  options: [ ['A', 'y = x\\tan\\theta_i - \\tfrac12 g\\left(\\frac{x}{v_i\\cos\\theta_i}\\right)^2', ''], ['B', 'R = \\dfrac{v_i^2\\sin 2\\theta_i}{g}', ''] ],
                  why: 'The path equation works for any point on the path (slide 14). R only works when it lands at the launch level, and the hoop is 1.05 m higher.' },
        solve: [ '$1.05 = 10\\tan 40^\\circ - 4.9\\left(\\frac{10}{v_i\\cos 40^\\circ}\\right)^2$', '$10\\tan 40^\\circ = 8.39$, $\\cos^2 40^\\circ = 0.587$', '$\\frac{490}{0.587\\,v_i^2} = 8.39 - 1.05 = 7.34$',
                 '$v_i^2 = \\frac{490}{0.587 \\times 7.34} = 113.7$', '$v_i = 10.7$ m/s' ],
        check: [ 'Put 10.7 m/s back: t = 10/(10.7 cos 40°) = 1.22 s, y = 10 tan 40° − 4.9(1.22)² ≈ 1.1 m, close to 1.05 m (10.7 is rounded) ✓', 'Units: m/s ✓' ] },

      { type: 'range', attach: 7, title: 'Range & max-height formulas',
        keywords: [ ['0.20 km/s', 'v_i = 200\\ \\text{m/s}'], ['horizontal distance of 3.0 km', 'R = 3000\\ \\text{m (same level)}'], ['minimum time of flight', 't_R = ?\\ \\text{(smaller angle)}'] ],
        givens: [ ['v_i', '200', 'm/s', 'from 0.20 km/s'], ['R', '3000', 'm', 'from 3.0 km'], ['\\theta', '?', '°', 'two angles fit'], ['t_R', '?', 's', 'wanted'] ],
        diagram: DG.range,
        choose: { prompt: 'The target is on the same level. Which formula gives the angle?', correct: 'A',
                  options: [ ['A', 'R = \\dfrac{v_i^2\\sin 2\\theta_i}{g}', ''], ['B', 'h = \\dfrac{v_i^2\\sin^2\\theta_i}{2g}', ''] ],
                  why: 'R and v<sub>i</sub> are known and the motion is symmetric, so R gives sin 2θ. Nothing is said about the height.' },
        solve: [ '$\\sin 2\\theta = \\frac{9.8 \\times 3000}{200^2} = 0.735$', '$2\\theta = 47.3^\\circ$ → $\\theta = 23.7^\\circ$ (or $66.3^\\circ$)', 'Smaller angle → smaller $v_{yi}$ → shorter flight: $\\theta = 23.7^\\circ$',
                 '$t_R = \\frac{2(200)\\sin 23.7^\\circ}{9.8} = 16.4$ s' ],
        check: [ '23.7° + 66.3° = 90°: the two angles of slide 20 ✓', 'With 66.3° the time would be 37.4 s, longer ✓' ] },

      { type: 'twostage', attach: 9, title: 'Two stages',
        keywords: [ ['starting from rest', 'v_i = 0'], ['rolls down the incline … 4.00 m/s²', 'a = 4\\ \\text{m/s}^2\\ \\text{(stage 1)}'], ['traveling 50.0 m', '\\Delta x_1 = 50\\ \\text{m}'],
                    ['37.0° below the horizontal', 'v_{yi} = -v\\sin 37^\\circ\\ \\text{(stage 2)}'], ['30.0 m above the ocean', '\\Delta y = -30\\ \\text{m}'] ],
        givens: [ ['v_i,\\ a,\\ L', '0,\\ 4,\\ 50', 'm/s, m/s², m', 'stage 1'], ['\\alpha', '37^\\circ', '°', 'below horizontal'], ['\\Delta y', '-30', 'm', 'stage 2'],
                  ['v,\\ t_1', '?', 'm/s, s', '(a)'], ['v_f,\\ \\theta', '?', 'm/s, °', '(b)'], ['t,\\ \\Delta x', '?', 's, m', '(c), (d)'] ],
        diagram: DG.twostage,
        choose: { prompt: 'Stage 2 starts at the cliff edge. What is its initial velocity?', correct: 'B',
                  options: [ ['A', 'v_{xi} = 0,\\ v_{yi} = 0', ''], ['B', 'v_{xi} = 20\\cos 37^\\circ,\\ v_{yi} = -20\\sin 37^\\circ', ''] ],
                  why: 'The end of stage 1 is the start of stage 2: the car leaves the edge at 20 m/s along the incline, 37° below the horizontal.' },
        solve: [ 'Stage 1: $v^2 = 2(4)(50) = 400$ → $v = 20$ m/s; $20 = 4t$ → $t_1 = 5$ s', 'Stage 2: $v_{xi} = 16$, $v_{yi} = -12$ m/s',
                 '$v_{yf}^2 = 144 + 2(9.8)(30) = 732$ → $v_{yf} = -27.1$ m/s', '$v_f = \\sqrt{16^2 + 27.1^2} = 31.5$ m/s at $59.4^\\circ$ below the horizontal',
                 '$t_2 = (-27.1 + 12)/(-9.8) = 1.53$ s → total 6.53 s', '$\\Delta x = 16 \\times 1.53 = 24.5$ m' ],
        check: [ 'The car goes faster when it lands (31.5 &gt; 20 m/s): it fell 30 m ✓', 'v<sub>x</sub> stayed 16 m/s in stage 2 ✓' ] }
    ]
  };
})();
