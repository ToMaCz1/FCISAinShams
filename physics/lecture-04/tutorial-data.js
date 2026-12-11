/* Physics 1 · Lecture 4 · Tutorial 4 (The laws of motion) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards) · assets/practice.js (practice)
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: an in-between value first, or a simple pair of connected bodies (no friction, no incline).
     Hard = two unknowns solved together with trig, or connected bodies with an incline or friction.   long = about 4+ separate calculations.
   Up = +, + along each body's motion for connected bodies, g = 9.8 m/s² (the lecture's value).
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
  const vec = (x, y) => `${N(x)}\\hat{\\imath} ${sg(y)} ${N(Math.abs(y))}\\hat{\\jmath}`;
  const ang = (x, y) => { let a = Math.atan2(y, x) / D; if (a < 0) a += 360; return a; };

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const q1 = v => { const Fx = v.a1 + v.a2 + v.c3, Fy = v.b1 + v.b2, F = Math.hypot(Fx, Fy), th = ang(Fx, Fy), sp = v.A * v.t;
                    return { Fx, Fy, F, th, m: F / v.A, sp, vx: sp * cos(th), vy: sp * sin(th) }; };
  const q2 = v => { const ax = 2 * v.p, ay = 6 * v.r * v.t, am = Math.hypot(ax, ay); return { ax, ay, am, F: v.m * am }; };
  const q3 = v => { const k = sin(v.t1) + cos(v.t1) / cos(v.t2) * sin(v.t2), T1 = v.W / k; return { k, T1, T2: T1 * cos(v.t1) / cos(v.t2), T3: v.W }; };
  const q4 = v => { const a1 = v.vm / v.ta, a3 = -v.vm / v.tc; return { a1, a3, Sa: v.m * G, Sb: v.m * (G + a1), Sc: v.m * G, Sd: v.m * (G + a3) }; };
  const q5 = v => { const a = v.mh * G / (v.mh + v.mt); return { a, T: v.mt * a }; };
  const q6 = v => { const pull = v.m2 * G * sin(v.th), a = (pull - v.m1 * G) / (v.m1 + v.m2); return { pull, a, T: v.m1 * (a + G) }; };
  const q7 = v => { const a = (v.F - v.mu * (v.m1 + v.m2) * G) / (v.m1 + v.m2); return { a, T: v.m1 * a + v.mu * v.m1 * G }; };
  const q8 = v => { const ph = v.be - v.al, along = v.W * sin(v.al), perp = v.W * cos(v.al), sp = sin(ph), cp = cos(ph);
                    const Fa = (along - v.mu * perp) / (cp - v.mu * sp), Fb = (along + v.mu * perp) / (cp + v.mu * sp);
                    return { ph, along, perp, sp, cp, Fa, Fb, fs0: v.mu * perp, fsk: v.mu * sp, na: perp - Fa * sp, nb: perp - Fb * sp }; };
  const q9 = v => { const s = G * sin(v.th), a = s * (v.mB - v.mS) / (v.mB + v.mS); return { s, a, T: v.mS * (a + s) }; };

  /* ---------- tiny diagrams for the thinking cards (currentColor = theme text) ---------- */
  const svg = body => `<svg viewBox="0 0 280 170" width="280" height="170" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar4" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const DG = {
    netF: svg(`<line x1="20" y1="90" x2="260" y2="90" stroke-width=".6" opacity=".5"/><line x1="140" y1="10" x2="140" y2="160" stroke-width=".6" opacity=".5"/>
      <circle cx="140" cy="90" r="5" stroke="none"/><line x1="140" y1="90" x2="34" y2="92" stroke-width="2" marker-end="url(#ar4)"/><text x="30" y="82" stroke="none">ΣF = −42î − 1ĵ</text>
      <text x="40" y="112" stroke="none">3rd quadrant → θ = 181°</text><text x="150" y="40" stroke="none">a = 3.75 m/s² along ΣF</text><text x="150" y="150" stroke="none">from rest, t = 10 s</text>`),
    equil: svg(`<line x1="10" y1="16" x2="270" y2="16" stroke-width="1.2"/><line x1="110" y1="90" x2="70" y2="16" stroke-width="1.4"/><line x1="110" y1="90" x2="250" y2="16" stroke-width="1.4"/>
      <line x1="110" y1="90" x2="110" y2="130" stroke-width="1.4"/><circle cx="110" cy="90" r="3" stroke="none"/><rect x="92" y="130" width="36" height="26" fill="none"/>
      <text x="62" y="58" stroke="none">T₁ 60°</text><text x="180" y="46" stroke="none">T₂ 25°</text><text x="116" y="118" stroke="none">T₃ = W</text>
      <text x="150" y="100" stroke="none">knot: ΣFx = 0, ΣFy = 0</text>`),
    elevator: svg(`<rect x="30" y="20" width="90" height="130" fill="none" stroke-width="1.2"/><rect x="58" y="96" width="34" height="40" fill="none"/><line x1="50" y1="140" x2="100" y2="140" stroke-width="3"/>
      <text x="56" y="160" stroke="none">scale reads S</text><line x1="190" y1="80" x2="190" y2="30" stroke-width="2" marker-end="url(#ar4)"/><text x="196" y="44" stroke="none">S</text>
      <rect x="176" y="80" width="28" height="28" fill="none"/><line x1="190" y1="108" x2="190" y2="150" stroke-width="2" marker-end="url(#ar4)"/><text x="196" y="146" stroke="none">mg</text>
      <text x="216" y="96" stroke="none">S − mg = ma</text>`),
    connected: svg(`<path d="M120,40 L230,150 L120,150 Z" fill="none" stroke-width="1.2"/><circle cx="114" cy="33" r="8" fill="none"/><line x1="106" y1="33" x2="106" y2="80" stroke-width="1.2"/>
      <rect x="92" y="80" width="28" height="26" fill="none"/><text x="96" y="97" stroke="none">m₁</text><rect x="160" y="78" width="30" height="22" fill="none" transform="rotate(45 175 89)"/>
      <text x="196" y="80" stroke="none">m₂</text><line x1="120" y1="38" x2="164" y2="78" stroke-width="1.2"/><text x="30" y="70" stroke="none">T up</text><text x="30" y="126" stroke="none">m₁g down</text>
      <text x="206" y="124" stroke="none">m₂g sinθ</text><text x="140" y="164" stroke="none">θ = 55°</text>`),
    inclineF: svg(`<path d="M10,150 L270,150 L270,30 Z" fill="none" stroke-width="1.2"/><rect x="140" y="80" width="40" height="26" fill="none" transform="rotate(-24.8 160 93)"/>
      <line x1="96" y1="132" x2="146" y2="92" stroke-width="2" marker-end="url(#ar4)"/><text x="94" y="110" stroke="none">F at 40°</text><text x="20" y="142" stroke="none">25°</text>
      <text x="170" y="60" stroke="none">(a) f up the slope</text><text x="170" y="74" stroke="none">(b) f down the slope</text><text x="150" y="164" stroke="none">W = 75 N</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l4',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: { netF: 'Net force ↔ acceleration (vectors)', rtF: 'x(t), y(t) → a → net force', equil: 'Equilibrium of a knot',
             elevator: 'Apparent weight in an elevator', connected: 'Connected bodies (string & pulley)', inclineF: 'Incline with friction & a push' },
    q: {
      1: { level: 2, why: 'add the forces, then angle with the quadrant, mass, speed and components', long: true, type: 'netF',
        ar: T`ثلاث قوى تؤثر على جسم: $\vec F_1 = (-2.00\hat{\imath} + 2.00\hat{\jmath})$ N و $\vec F_2 = (5.00\hat{\imath} - 3.00\hat{\jmath})$ N و $\vec F_3 = (-45.0\hat{\imath})$ N. مقدار تسارع الجسم 3.75 m/s². (a) ما اتجاه التسارع؟ (b) ما كتلة الجسم؟ (c) إذا بدأ الجسم من السكون، فما سرعته بعد 10.0 s؟ (d) ما مركبات سرعة الجسم بعد 10.0 s؟`,
        practice: {
          gen: R => { const v = { a1: R.int(-8, 8), b1: R.int(-8, 8), a2: R.int(-8, 8), b2: R.int(-8, 8), c3: R.int(-50, 50), A: R.step(1, 6, 0.25), t: R.int(2, 12) };
                      Object.assign(v, q1(v)); return v.F < 3 || Math.abs(v.Fx) < 0.5 || Math.abs(v.Fy) < 0.5 ? null : v; },
          text: v => T`Forces $\vec F_1 = (${v.a1}\hat{\imath} ${sg(v.b1)} ${Math.abs(v.b1)}\hat{\jmath})$ N, $\vec F_2 = (${v.a2}\hat{\imath} ${sg(v.b2)} ${Math.abs(v.b2)}\hat{\jmath})$ N and $\vec F_3 = (${v.c3}\hat{\imath})$ N act on an object whose acceleration has magnitude ${v.A} m/s². Find (a) the direction of $\vec a$ (θ CCW from +x, 0°–360°), (b) the mass, (c) the speed after ${v.t} s from rest, (d) the velocity components then.`,
          parts: [ { label: '(a) θ', unit: '°', ans: v => v.th, abs: 0.1 }, { label: '(b) m', unit: 'kg', ans: v => v.m }, { label: '(c) speed', unit: 'm/s', ans: v => v.sp },
                   { label: '(d) v_x', unit: 'm/s', ans: v => v.vx, abs: 0.05 }, { label: '(d) v_y', unit: 'm/s', ans: v => v.vy, abs: 0.05 } ],
          hints: [
            v => T`"three forces acting" → add them: $\sum\vec F = \vec F_1 + \vec F_2 + \vec F_3$. "acceleration of magnitude" → $|\vec a|$ only; its direction is the direction of $\sum\vec F$. "initially at rest" → $v_i = 0$.`,
            v => T`$\sum F_x$, $\sum F_y$ → $|\sum\vec F|$ and θ (fix the quadrant). Then $m = |\sum\vec F| / a$, $v = at$, and $v_x = v\cos\theta$, $v_y = v\sin\theta$.`,
            v => T`$\sum\vec F = (${vec(v.Fx, v.Fy)})$ N, $|\sum\vec F| = ${N(v.F)}$ N, θ = ${N(v.th)}°. $m = ${N(v.F)}/${v.A} = ${N(v.m)}$ kg. $v = ${v.A} \times ${v.t} = ${N(v.sp)}$ m/s → $v_x = ${N(v.vx)}$, $v_y = ${N(v.vy)}$ m/s.` ] } },

      2: { level: 2, why: 'derivatives twice, then the magnitude, then ΣF = ma', type: 'rtF',
        ar: T`جسم كتلته 3.00 kg يتحرك في مستوى، وإحداثياه $x = 5t^2 - 1$ و $y = 3t^3 + 2$ (x و y بالمتر و t بالثانية). أوجد مقدار القوة المحصلة المؤثرة على الجسم عند t = 2.00 s.`,
        practice: {
          gen: R => { const v = { p: R.int(1, 8), q: R.int(-5, 5), r: R.int(1, 5), s: R.int(-5, 5), t: R.int(1, 4), m: R.step(1, 6, 0.5) }; return Object.assign(v, q2(v)); },
          text: v => T`A ${v.m}-kg object moves with $x = ${v.p}t^2 ${sg(v.q)} ${Math.abs(v.q)}$ and $y = ${v.r}t^3 ${sg(v.s)} ${Math.abs(v.s)}$ (m, s). Find $a_x$, $a_y$ and the magnitude of the net force at $t = ${v.t}$ s.`,
          parts: [ { label: 'a_x', unit: 'm/s²', ans: v => v.ax, abs: 0.01 }, { label: 'a_y', unit: 'm/s²', ans: v => v.ay, abs: 0.01 }, { label: 'ΣF', unit: 'N', ans: v => v.F } ],
          hints: [
            v => T`"x and y coordinates given by" → $\vec r(t)$. "net force" → $\sum F = m|\vec a|$, so you need $\vec a$.`,
            v => T`Differentiate twice: $\vec v = d\vec r/dt$, $\vec a = d\vec v/dt$. Put $t = ${v.t}$, then $|\vec a| = \sqrt{a_x^2 + a_y^2}$.`,
            v => T`$a_x = ${2 * v.p}$, $a_y = ${6 * v.r}t = ${v.ay}$ m/s². $|\vec a| = \sqrt{${v.ax}^2 + ${v.ay}^2} = ${N(v.am)}$ m/s². $\sum F = ${v.m} \times ${N(v.am)} = ${N(v.F)}$ N.` ] } },

      3: { level: 3, why: 'two unknown tensions solved together, with sin and cos', type: 'equil',
        ar: T`كيس أسمنت وزنه W = 325 N معلق بثلاثة أسلاك كما في الشكل P5.18. سلكان منها يصنعان زاويتين θ₁ = 60.0° و θ₂ = 25.0° مع الأفقي. إذا كان النظام في حالة اتزان، فأوجد قوى الشد T₁ و T₂ و T₃ في الأسلاك.`,
        practice: {
          gen: R => { const v = { W: R.step(100, 500, 25), t1: R.step(20, 70, 5), t2: R.step(15, 65, 5) }; return Object.assign(v, q3(v)); },
          text: v => T`A weight W = ${v.W} N hangs from wire $T_3$, tied at a knot to wire $T_1$ at ${v.t1}° (left) and wire $T_2$ at ${v.t2}° (right) to the horizontal. In equilibrium, find $T_1$, $T_2$ and $T_3$.`,
          parts: [ { label: 'T₁', unit: 'N', ans: v => v.T1 }, { label: 'T₂', unit: 'N', ans: v => v.T2 }, { label: 'T₃', unit: 'N', ans: v => v.T3 } ],
          hints: [
            v => T`"in equilibrium" → $\sum F_x = 0$ and $\sum F_y = 0$ at the knot. The weight hangs at rest → $T_3 = W$.`,
            v => T`x: $T_2\cos ${v.t2}^\circ = T_1\cos ${v.t1}^\circ$ (1). y: $T_1\sin ${v.t1}^\circ + T_2\sin ${v.t2}^\circ = ${v.W}$ (2). Put (1) into (2).`,
            v => T`$T_1\left(\sin ${v.t1}^\circ + \frac{\cos ${v.t1}^\circ}{\cos ${v.t2}^\circ}\sin ${v.t2}^\circ\right) = ${v.W}$ → $${N(v.k)}\,T_1 = ${v.W}$ → $T_1 = ${N(v.T1)}$ N. $T_2 = ${N(v.T2)}$ N, $T_3 = ${v.W}$ N.` ] } },

      4: { level: 2, why: 'find a in each stage first, then S = m(g + a)', long: true, type: 'elevator',
        ar: T`رجل كتلته 72.0 kg يقف على ميزان زنبركي داخل مصعد. يبدأ المصعد من السكون ويصعد حتى يصل إلى أقصى سرعة 1.20 m/s خلال 0.800 s، ثم يتحرك بهذه السرعة الثابتة لمدة 5.00 s التالية، ثم يتحرك بتسارع منتظم في اتجاه y السالب لمدة 1.50 s حتى يتوقف. ماذا يقرأ الميزان (a) قبل أن يبدأ المصعد الحركة؟ (b) خلال أول 0.800 s؟ (c) أثناء حركة المصعد بسرعة ثابتة؟ (d) أثناء تباطئه؟`,
        practice: {
          gen: R => { const v = { m: R.int(45, 100), vm: R.step(0.8, 3, 0.2), ta: R.step(0.5, 2, 0.1), tc: R.step(0.8, 3, 0.1) }; return Object.assign(v, q4(v)); },
          text: v => T`A ${v.m}-kg person stands on a scale in an elevator. From rest it goes up, reaching ${v.vm} m/s in ${v.ta} s, moves at that constant speed, then slows down uniformly and stops in ${v.tc} s. What does the scale read (a) at rest, (b) while speeding up, (c) at constant speed, (d) while slowing down?`,
          parts: [ { label: '(a)', unit: 'N', ans: v => v.Sa }, { label: '(b)', unit: 'N', ans: v => v.Sb }, { label: '(c)', unit: 'N', ans: v => v.Sc }, { label: '(d)', unit: 'N', ans: v => v.Sd } ],
          hints: [
            v => T`"scale register" → the normal force $S$ from the scale. "starting from rest … attaining ${v.vm} m/s in ${v.ta} s" → $a = \Delta v/\Delta t$ up. "constant speed" → $a = 0$. "comes to rest" → $v_f = 0$.`,
            v => T`Up = +: $S - mg = ma$ → $S = m(g + a)$. Find a in each stage: $a = ${v.vm}/${v.ta}$, then $0$, then $(0 - ${v.vm})/${v.tc}$.`,
            v => T`(a) $S = ${v.m}(9.8) = ${N(v.Sa)}$ N. (b) $a = ${N(v.a1)}$ → $S = ${v.m}(9.8 + ${N(v.a1)}) = ${N(v.Sb)}$ N. (c) ${N(v.Sc)} N. (d) $a = ${N(v.a3)}$ → $S = ${N(v.Sd)}$ N.` ] } },

      5: { level: 2, why: 'two bodies on one string, no friction: add the two equations', type: 'connected',
        ar: T`جسم كتلته 5.00 kg موضوع على طاولة أفقية عديمة الاحتكاك، ومتصل بخيط يمر على بكرة ثم يُربط بجسم معلق كتلته 9.00 kg كما في الشكل P5.24. ارسم مخطط الجسم الحر لكلا الجسمين، وأوجد تسارع الجسمين وقوة الشد في الخيط.`,
        practice: {
          gen: R => { const v = { mt: R.step(1, 12, 0.5), mh: R.step(1, 12, 0.5) }; return Object.assign(v, q5(v)); },
          text: v => T`A ${v.mt}-kg block on a frictionless horizontal table is tied by a string over a pulley to a hanging ${v.mh}-kg block. Find the acceleration and the tension.`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => v.a }, { label: 'T', unit: 'N', ans: v => v.T } ],
          hints: [
            v => T`"frictionless" → no $f$. "connected to a string … over a pulley" → the same $T$ and the same $a$ for both blocks.`,
            v => T`Table block: $T = m_2 a$ (1). Hanging block (down = +): $m_1 g - T = m_1 a$ (2). Add them: T cancels.`,
            v => T`$a = \dfrac{${v.mh}(9.8)}{${v.mh} + ${v.mt}} = ${N(v.a)}$ m/s². $T = ${v.mt} \times ${N(v.a)} = ${N(v.T)}$ N.` ] } },

      6: { level: 3, why: 'two bodies, one of them on an incline (weight split into parts)', type: 'connected',
        ar: T`جسمان متصلان بخيط خفيف يمر على بكرة عديمة الاحتكاك كما في الشكل P5.42. اعتبر المستوى المائل عديم الاحتكاك، و m₁ = 2.00 kg و m₂ = 6.00 kg و θ = 55.0°. (a) ارسم مخطط الجسم الحر لكلا الجسمين. أوجد (b) مقدار تسارع الجسمين، (c) قوة الشد في الخيط.`,
        practice: {
          gen: R => { const v = { m1: R.step(1, 6, 0.5), m2: R.step(2, 12, 0.5), th: R.step(25, 70, 5) }; Object.assign(v, q6(v)); return v.a < 0.3 ? null : v; },
          text: v => T`$m_1 = ${v.m1}$ kg hangs from a string over a pulley; the string goes to $m_2 = ${v.m2}$ kg on a frictionless incline at θ = ${v.th}°, which slides down. Find the acceleration and the tension.`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => v.a }, { label: 'T', unit: 'N', ans: v => v.T } ],
          hints: [
            v => T`"incline is frictionless" → no $f$; only $m_2 g\sin\theta$ pulls $m_2$ along the incline. "light string … pulley" → same $T$, same $a$.`,
            v => T`$m_2$ (down the incline = +): $m_2 g\sin\theta - T = m_2 a$ (1). $m_1$ (up = +): $T - m_1 g = m_1 a$ (2). Add (1) + (2).`,
            v => T`$${v.m2}(9.8)\sin ${v.th}^\circ - ${v.m1}(9.8) = ${v.m1 + v.m2}a$ → $${N(v.pull - v.m1 * G)} = ${v.m1 + v.m2}a$ → $a = ${N(v.a)}$ m/s². $T = ${v.m1}(${N(v.a)} + 9.8) = ${N(v.T)}$ N.` ] } },

      7: { level: 3, why: 'two bodies with friction on each one', type: 'connected',
        ar: T`جسمان متصلان بحبل مهمل الكتلة يُسحبان بقوة أفقية كما في الشكل P5.65. افترض أن F = 68.0 N و m₁ = 12.0 kg و m₂ = 18.0 kg، ومعامل الاحتكاك الحركي بين كل جسم والسطح μk = 0.100. (a) ارسم مخطط الجسم الحر لكل جسم. أوجد (b) تسارع النظام، (c) قوة الشد T في الحبل.`,
        practice: {
          gen: R => { const v = { m1: R.int(4, 20), m2: R.int(4, 20), mu: R.step(0.05, 0.4, 0.05), F: R.int(20, 150) }; Object.assign(v, q7(v)); return v.a < 0.2 ? null : v; },
          text: v => T`Two blocks, $m_1 = ${v.m1}$ kg (behind) and $m_2 = ${v.m2}$ kg (in front), are tied by a rope. A horizontal force F = ${v.F} N pulls $m_2$. $\mu_k = ${v.mu}$ for both. Find the acceleration and the tension in the rope.`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => v.a }, { label: 'T', unit: 'N', ans: v => v.T } ],
          hints: [
            v => T`"coefficient of kinetic friction … each block" → $f = \mu_k n$ on both, with $n = mg$ (horizontal surface). "rope of negligible mass" → same $T$, same $a$.`,
            v => T`$m_2$: $F - T - \mu_k m_2 g = m_2 a$ (1). $m_1$: $T - \mu_k m_1 g = m_1 a$ (2). Add them: T cancels.`,
            v => T`$${v.F} - ${v.mu}(${v.m1 + v.m2})(9.8) = ${v.m1 + v.m2}a$ → $a = ${N(v.a)}$ m/s². $T = ${v.m1}(${N(v.a)}) + ${v.mu}(${v.m1})(9.8) = ${N(v.T)}$ N.` ] } },

      8: { level: 3, why: 'angled push on an incline, static friction, two cases', long: true, type: 'inclineF',
        ar: T`جسم وزنه 75.0 N يستقر على مستوى يميل بزاوية 25.0° على الأفقي. تؤثر عليه قوة F بزاوية 40.0° مع الأفقي، تدفعه لأعلى المستوى. معاملا الاحتكاك السكوني والحركي بين الجسم والمستوى هما 0.363 و 0.156 على الترتيب. (a) ما أقل قيمة لـ F تمنع الجسم من الانزلاق لأسفل المستوى؟ (b) ما أقل قيمة لـ F تجعل الجسم يبدأ الحركة لأعلى المستوى؟`,
        practice: {
          gen: R => { const v = { W: R.step(40, 150, 5), al: R.step(20, 40, 1), be: 0, mu: R.step(0.1, 0.4, 0.01) }; v.be = v.al + R.step(5, 25, 1);
                      Object.assign(v, q8(v)); return v.Fa < 0.5 || v.na <= 0 || v.nb <= 0 ? null : v; },
          text: v => T`A block weighing ${v.W} N rests on a plane inclined at ${v.al}°. A force F at ${v.be}° to the horizontal pushes it up the plane. $\mu_s = ${v.mu}$. Find the minimum F that (a) stops it slipping down, (b) starts it moving up.`,
          parts: [ { label: '(a) F', unit: 'N', ans: v => v.Fa }, { label: '(b) F', unit: 'N', ans: v => v.Fb } ],
          hints: [
            v => T`"prevent … from slipping down" → just before motion, friction $f_s = \mu_s n$ points UP the incline. "start … moving up" → friction points DOWN. F makes $${v.be}^\circ - ${v.al}^\circ = ${v.ph}^\circ$ with the incline.`,
            v => T`Perpendicular: $n = W\cos ${v.al}^\circ - F\sin ${v.ph}^\circ$. Along: (a) $F\cos ${v.ph}^\circ + \mu_s n - W\sin ${v.al}^\circ = 0$; (b) $F\cos ${v.ph}^\circ - \mu_s n - W\sin ${v.al}^\circ = 0$.`,
            v => T`$n = ${N(v.perp)} - ${N(v.sp)}F$, $f_s = ${N(v.fs0)} - ${N(v.fsk)}F$. (a) $${N(v.cp - v.fsk)}F = ${N(v.along - v.fs0)}$ → $F = ${N(v.Fa)}$ N. (b) $${N(v.cp + v.fsk)}F = ${N(v.along + v.fs0)}$ → $F = ${N(v.Fb)}$ N.` ] } },

      9: { level: 3, why: 'two bodies on two inclines: weight parts along each slope', type: 'connected',
        ar: T`جسمان كتلتاهما 3.50 kg و 8.00 kg متصلان بخيط عديم الكتلة يمر على بكرة عديمة الاحتكاك كما في الشكل P5.68. المستويان المائلان عديما الاحتكاك. أوجد (a) مقدار تسارع كل جسم، (b) قوة الشد في الخيط.`,
        practice: {
          gen: R => { const v = { mS: R.step(1, 8, 0.5), mB: R.step(2, 15, 0.5), th: R.step(20, 60, 5) }; Object.assign(v, q9(v)); return v.mB - v.mS < 1 ? null : v; },
          text: v => T`Blocks of ${v.mS} kg and ${v.mB} kg sit on two frictionless inclines, both at ${v.th}°, joined by a string over a pulley at the top. Find the acceleration and the tension.`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => v.a }, { label: 'T', unit: 'N', ans: v => v.T } ],
          hints: [
            v => T`"inclines are frictionless" → only $mg\sin\theta$ pulls each block along its slope. The heavier block (${v.mB} kg) slides down; the other goes up.`,
            v => T`${v.mB} kg: $${v.mB}g\sin\theta - T = ${v.mB}a$ (1). ${v.mS} kg: $T - ${v.mS}g\sin\theta = ${v.mS}a$ (2). Add them.`,
            v => T`$g\sin ${v.th}^\circ = ${N(v.s)}$. $(${v.mB} - ${v.mS})(${N(v.s)}) = ${v.mB + v.mS}a$ → $a = ${N(v.a)}$ m/s². $T = ${v.mS}(${N(v.a)} + ${N(v.s)}) = ${N(v.T)}$ N.` ] } }
    },

    /* ---------- "Solve it with me" cards: one per question TYPE ---------- */
    cards: [
      { type: 'netF', attach: 1, title: 'Net force ↔ acceleration',
        keywords: [ ['three forces acting', '\\sum\\vec F = \\vec F_1 + \\vec F_2 + \\vec F_3'], ['acceleration of magnitude 3.75', '|\\vec a| = 3.75\\ \\text{m/s}^2'],
                    ['direction of the acceleration', '\\text{direction of } \\sum\\vec F'], ['initially at rest', 'v_i = 0'], ['velocity components', 'v_x = v\\cos\\theta,\\ v_y = v\\sin\\theta'] ],
        givens: [ ['\\vec F_1,\\ \\vec F_2,\\ \\vec F_3', '(-2, 2),\\ (5, -3),\\ (-45, 0)', 'N', ''], ['|\\vec a|', '3.75', 'm/s²', ''], ['t', '10.0', 's', 'from rest'],
                  ['\\theta,\\ m', '?', '°, kg', '(a), (b)'], ['v,\\ v_x,\\ v_y', '?', 'm/s', '(c), (d)'] ],
        diagram: DG.netF,
        choose: { prompt: 'Only the size of a is given. How do you find its direction?', correct: 'A',
                  options: [ ['A', '\\vec a \\parallel \\sum\\vec F:\\ \\theta = \\tan^{-1}\\frac{\\sum F_y}{\\sum F_x}\\ (+\\text{quadrant fix})', ''], ['B', '\\theta = \\tan^{-1}\\frac{3.75}{10}', ''] ],
                  why: 'Newton\'s 2nd law: Σ<b>F</b> = m<b>a</b>, so <b>a</b> points along ΣF (slide 10). Find ΣF by components, then its angle.' },
        solve: [ '$\\sum\\vec F = (-2 + 5 - 45)\\hat{\\imath} + (2 - 3)\\hat{\\jmath} = -42\\hat{\\imath} - 1\\hat{\\jmath}$ N', '$|\\sum\\vec F| = \\sqrt{42^2 + 1^2} = 42.0$ N',
                 '$\\tan^{-1}(1/42) = 1.36^\\circ$, 3rd quadrant → $\\theta = 181^\\circ$', '$m = 42 / 3.75 = 11.2$ kg', '$v = 0 + 3.75(10) = 37.5$ m/s',
                 '$v_x = 37.5\\cos 181.4^\\circ = -37.5$, $v_y = 37.5\\sin 181.4^\\circ = -0.893$ m/s' ],
        check: [ 'ΣF points left and a little down, so a and v point there too: both components negative ✓', '11.2 × 3.75 = 42 N ✓' ] },

      { type: 'equil', attach: 3, title: 'Equilibrium of a knot',
        keywords: [ ['in equilibrium', '\\sum F_x = 0,\\ \\sum F_y = 0'], ['hangs', 'T_3 = W'], ['angles 60.0° and 25.0° with the horizontal', 'T_1\\cos 60^\\circ,\\ T_2\\cos 25^\\circ\\ \\text{(x parts)}'], ['find the tensions', 'T_1,\\ T_2,\\ T_3 = ?'] ],
        givens: [ ['W', '325', 'N', 'the bag'], ['\\theta_1,\\ \\theta_2', '60^\\circ,\\ 25^\\circ', '°', 'from the horizontal'], ['T_1,\\ T_2,\\ T_3', '?', 'N', ''] ],
        diagram: DG.equil,
        choose: { prompt: 'At the knot there are two unknowns, T<sub>1</sub> and T<sub>2</sub>. Which equations?', correct: 'B',
                  options: [ ['A', 'T_1 + T_2 = 325', ''], ['B', 'T_2\\cos 25^\\circ = T_1\\cos 60^\\circ,\\ \\ T_1\\sin 60^\\circ + T_2\\sin 25^\\circ = 325', ''] ],
                  why: 'Forces are vectors: add their x parts and their y parts separately (slides 29, 37). The wires are slanted, so T<sub>1</sub> + T<sub>2</sub> is not the vertical sum.' },
        solve: [ '$T_3 = W = 325$ N', 'x: $T_2 = T_1\\cos 60^\\circ / \\cos 25^\\circ$ … (1)', 'y: $T_1\\sin 60^\\circ + T_2\\sin 25^\\circ = 325$ … (2)', '(1) in (2): $1.099\\,T_1 = 325$ → $T_1 = 296$ N', '$T_2 = 296\\cos 60^\\circ / \\cos 25^\\circ = 163$ N' ],
        check: [ 'y: 296 sin 60° + 163 sin 25° = 256 + 69 = 325 ✓', 'The steeper wire (60°) holds more: T<sub>1</sub> &gt; T<sub>2</sub> ✓' ] },

      { type: 'elevator', attach: 4, title: 'Apparent weight in an elevator',
        keywords: [ ['spring scale … register', 'S = n\\ \\text{(the normal force)}'], ['starting from rest … 1.20 m/s in 0.800 s', 'a = \\frac{1.2 - 0}{0.8}\\ \\text{(up)}'], ['constant speed', 'a = 0'],
                    ['acceleration in the negative y direction … comes to rest', 'a = \\frac{0 - 1.2}{1.5}\\ \\text{(down)}'] ],
        givens: [ ['m', '72.0', 'kg', ''], ['a_b', '1.5', 'm/s²', 'speeding up'], ['a_c', '0', 'm/s²', 'constant speed'], ['a_d', '-0.8', 'm/s²', 'slowing down'], ['S', '?', 'N', '(a)–(d)'] ],
        diagram: DG.elevator,
        choose: { prompt: 'Up = +. Which equation gives the scale reading S?', correct: 'A',
                  options: [ ['A', 'S - mg = ma \\;\\Rightarrow\\; S = m(g + a)', ''], ['B', 'S = mg\\ \\text{always}', ''] ],
                  why: 'Slide 14: n − mg = ma when a ≠ 0; S = mg only when a = 0 (at rest or constant speed).' },
        solve: [ '(a) $a = 0$: $S = 72(9.8) = 706$ N', '(b) $a = 1.2/0.8 = 1.5$: $S = 72(11.3) = 814$ N', '(c) $a = 0$: $S = 706$ N', '(d) $a = -1.2/1.5 = -0.8$: $S = 72(9.0) = 648$ N' ],
        check: [ 'Speeding up going up feels heavier (814 &gt; 706), slowing down feels lighter (648 &lt; 706) ✓', 'Units: kg × m/s² = N ✓' ] },

      { type: 'connected', attach: 6, title: 'Connected bodies (string & pulley)',
        keywords: [ ['connected by a light string … pulley', '\\text{same } T,\\ \\text{same } a'], ['incline is frictionless', 'f = 0'], ['θ = 55.0°', 'm_2 g\\sin 55^\\circ\\ \\text{along the incline}'],
                    ['magnitude of the acceleration', 'a = ?'], ['tension in the string', 'T = ?'] ],
        givens: [ ['m_1', '2.00', 'kg', 'hanging'], ['m_2', '6.00', 'kg', 'on the incline'], ['\\theta', '55^\\circ', '°', ''], ['a,\\ T', '?', 'm/s², N', ''] ],
        diagram: DG.connected,
        choose: { prompt: 'Which force pulls m<sub>2</sub> down the incline?', correct: 'B',
                  options: [ ['A', 'm_2 g', ''], ['B', 'm_2 g\\sin\\theta', ''] ],
                  why: 'On an incline, only the part of the weight along the surface, mg sinθ, acts along the motion; mg cosθ is balanced by n (slide 20).' },
        solve: [ '$m_2$: $6(9.8)\\sin 55^\\circ - T = 6a$ … (1)', '$m_1$: $T - 2(9.8) = 2a$ … (2)', '(1) + (2): $48.17 - 19.6 = 8a$', '$a = 3.57$ m/s²', '$T = 2(3.57) + 19.6 = 26.74$ N' ],
        check: [ 'T is between m<sub>1</sub>g = 19.6 N and m<sub>2</sub>g sinθ = 48.2 N ✓', 'Check (1): 48.17 − 26.74 = 21.43 = 6 × 3.57 ✓' ] },

      { type: 'inclineF', attach: 8, title: 'Incline with friction & a push',
        keywords: [ ['weighing 75.0 N', 'mg = 75\\ \\text{N}'], ['inclined at 25.0°', '\\theta = 25^\\circ'], ['at 40.0° to the horizontal', '40^\\circ - 25^\\circ = 15^\\circ\\ \\text{to the incline}'],
                    ['prevent … slipping down', 'f_s\\ \\text{up the incline}'], ['start … moving up', 'f_s\\ \\text{down the incline}'], ['static … 0.363', '\\mu_s = 0.363'] ],
        givens: [ ['W', '75.0', 'N', ''], ['\\theta', '25^\\circ', '°', 'incline'], ['\\varphi', '15^\\circ', '°', 'F to the incline'], ['\\mu_s', '0.363', '', 'just before motion'], ['F_{min}', '?', 'N', '(a), (b)'] ],
        diagram: DG.inclineF,
        choose: { prompt: 'What is the normal force here?', correct: 'B',
                  options: [ ['A', 'n = 75\\cos 25^\\circ', ''], ['B', 'n = 75\\cos 25^\\circ - F\\sin 15^\\circ', ''] ],
                  why: 'F has a part F sin 15° that pulls away from the surface, so the surface pushes less: n is not just mg cosθ. Friction then is μ<sub>s</sub>n.' },
        solve: [ '$n = 67.97 - 0.259F$, $f_s = 0.363n = 24.67 - 0.094F$', '(a) $F\\cos 15^\\circ + f_s - 31.70 = 0$ → $0.872F = 7.02$', '$F = 8.05$ N', '(b) $F\\cos 15^\\circ - f_s - 31.70 = 0$ → $1.060F = 56.37$', '$F = 53.2$ N' ],
        check: [ '(b) is much bigger than (a): to push up, F must beat gravity AND friction ✓', 'n stays positive: 67.97 − 0.259(53.2) = 54.2 N ✓' ] }
    ]
  };
})();
