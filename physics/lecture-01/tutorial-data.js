/* Physics 1 · Lecture 1 · Tutorial 1 — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards, equations) · assets/practice.js (practice)
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: find an in-between value first, choose the equation, or a sign/unit step.
     Hard = stages or two objects (meeting), a quadratic, or derivatives.   long = about 4+ separate calculations.
   Translations (ar) and hints are study aids (AI-assisted). The worked solutions on the page stay lecture-only. */
(function(){
  const T = String.raw, g = 9.8;
  const r = x => +(+x).toFixed(4);                       // clean float noise for display
  const N = x => {                                        // short display number (KaTeX-safe)
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    if (a >= 1e4) { const e = Math.floor(Math.log10(a)); return `${+(x / 10 ** e).toFixed(2)} \\times 10^{${e}}`; }
    return String(+x.toFixed(a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3));
  };
  const co = (k, v) => (k === 1 ? '' : k) + v;            // 1·t^3 → t^3

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const q9  = v => { const t = (v.v2 * v.d + g / 2 * v.d * v.d) / (v.v2 - v.v1 + g * v.d); return { t, y: v.v1 * t - g / 2 * t * t }; };
  const q10 = v => { const t = v.h / (v.v1 + v.v2); return { t, y: v.v2 * t - g / 2 * t * t }; };
  const q11 = v => { const sK = Math.sqrt(v.aK), sS = Math.sqrt(v.aS), t = sS * v.d / (sK - sS);
                     return { t, x: v.aK * t * t / 2, vK: v.aK * t, vS: v.aS * (t + v.d), sK, sS }; };
  const q12 = v => { const h0 = v.c * v.T ** 3, v0 = 3 * v.c * v.T ** 2; return { h0, v0, t: (v0 + Math.sqrt(v0 * v0 + 2 * g * h0)) / g }; };
  const q13 = v => { const t1 = (-336 + Math.sqrt(336 * 336 + 4 * (g / 2) * 336 * v.T)) / g; return { t1, h: g / 2 * t1 * t1 }; };
  const q14 = v => { const t = Math.sqrt(2 * v.h / g); return { t, d: v.v * t }; };
  const q15 = v => { const t1 = (-v.v0 + Math.sqrt(v.v0 ** 2 + 2 * v.a * v.H)) / v.a, v1 = v.v0 + v.a * t1,
                     t2 = v1 / g, top = v.H + v1 * v1 / (2 * g), t3 = Math.sqrt(2 * top / g);
                     return { t1, v1, t2, up: v1 * v1 / (2 * g), top, t3, total: t1 + t2 + t3, vf: -Math.sqrt(2 * g * top) }; };

  /* ---------- tiny diagrams for the thinking cards (currentColor = theme text) ---------- */
  const svg = body => `<svg viewBox="0 0 280 160" width="280" height="160" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const upAxis = (x, y0, y1, lab) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke-width="1" marker-end="url(#ar)"/><text x="${x + 6}" y="${y1 + 8}" stroke="none">+ ${lab}</text>`;
  const D = {
    meeting: svg(`${upAxis(30, 145, 14, 'y (up)')}
      <line x1="22" y1="140" x2="270" y2="140" stroke-width="1" opacity=".5"/><text x="40" y="154" stroke="none">y = 0 · release point (both)</text>
      <line x1="90" y1="140" x2="90" y2="72" stroke-dasharray="2 3" opacity=".5"/><circle cx="90" cy="62" r="6" stroke="none"/><text x="100" y="52" stroke="none">ball · clock t</text>
      <line x1="180" y1="140" x2="180" y2="102" stroke-dasharray="2 3" opacity=".5"/><circle cx="180" cy="92" r="5" fill="none" stroke-width="1.5"/><text x="190" y="118" stroke="none">stone · clock t − 2</text>
      <line x1="60" y1="80" x2="250" y2="80" stroke-dasharray="5 4" stroke-width="1"/><text x="160" y="74" stroke="none">meet: y_ball = y_stone</text>`),
    twoStage: svg(`<line x1="20" y1="90" x2="268" y2="90" stroke-width="1" marker-end="url(#ar)"/><text x="244" y="108" stroke="none">+ x</text>
      <line x1="30" y1="82" x2="30" y2="98"/><text x="22" y="118" stroke="none">x = 0</text><text x="16" y="76" stroke="none">v = 0</text>
      <line x1="110" y1="82" x2="110" y2="98"/><text x="96" y="118" stroke="none">x₁, v₁</text>
      <line x1="220" y1="82" x2="220" y2="98"/><text x="210" y="118" stroke="none">x = ?</text>
      <path d="M32,60 Q70,40 108,60" fill="none" stroke-width="1.5" marker-end="url(#ar)"/><text x="42" y="36" stroke="none">stage 1 · a₁ = +2</text>
      <path d="M112,60 Q165,40 218,60" fill="none" stroke-width="1.5" marker-end="url(#ar)"/><text x="128" y="36" stroke="none">stage 2 · a₂ = −1</text>
      <text x="40" y="144" stroke="none">end of stage 1 = start of stage 2</text>`),
    freeFall: svg(`${upAxis(30, 150, 14, 'y (up)')}
      <line x1="22" y1="140" x2="270" y2="140" stroke-width="2"/><text x="150" y="154" stroke="none">ground · Δy = −24 m</text>
      <line x1="22" y1="70" x2="270" y2="70" stroke-dasharray="4 4" opacity=".6"/><text x="38" y="64" stroke="none">y = 0 · release (24 m up)</text>
      <rect x="120" y="58" width="28" height="12" rx="3" stroke="none"/><line x1="134" y1="58" x2="134" y2="22" stroke-width="1.5" marker-end="url(#ar)"/><text x="140" y="30" stroke="none">v_i = +36 m/s</text>
      <path d="M160,70 Q200,10 240,136" fill="none" stroke-dasharray="3 3" stroke-width="1"/><text x="200" y="100" stroke="none">a = −9.8</text>`),
    direct: svg(`<line x1="20" y1="90" x2="268" y2="90" stroke-width="1" marker-end="url(#ar)"/><text x="244" y="108" stroke="none">+ x</text>
      <line x1="40" y1="82" x2="40" y2="98"/><text x="22" y="118" stroke="none">v_i = 40</text>
      <line x1="230" y1="82" x2="230" y2="98"/><text x="200" y="118" stroke="none">v_f = 80</text>
      <line x1="40" y1="60" x2="230" y2="60" stroke-width="1" marker-end="url(#ar)"/><text x="100" y="52" stroke="none">Δx = 200 m</text>
      <text x="80" y="144" stroke="none">a = ? (constant) · t not given</text>`),
    xt: svg(`<line x1="30" y1="140" x2="268" y2="140" stroke-width="1" marker-end="url(#ar)"/><text x="252" y="154" stroke="none">t</text>
      <line x1="30" y1="150" x2="30" y2="14" stroke-width="1" marker-end="url(#ar)"/><text x="36" y="20" stroke="none">v</text>
      <path d="M30,40 Q90,150 150,40 T 260,-10" fill="none" stroke-width="1.5"/>
      <line x1="90" y1="95" x2="90" y2="140" stroke-dasharray="3 3"/><text x="70" y="154" stroke="none">t = 1 s</text>
      <line x1="60" y1="95" x2="125" y2="95" stroke-width="1"/><text x="130" y="100" stroke="none">slope = a = 0 → v is minimum</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l1',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: { direct: 'Direct kinematics', freefall: 'Free fall up/down', twostage: 'Two stages', meeting: 'Meeting problem', xt: 'x(t) → differentiate' },
    equations: [ ['1', 'v_f = v_i + at', '\\Delta x'], ['2', 'x_f - x_i = v_i t + \\tfrac12 a t^2', 'v_f'],
                 ['3', 'v_f^2 = v_i^2 + 2a(x_f - x_i)', 't'], ['4', 'x_f - x_i = \\tfrac12 (v_i + v_f)\\,t', 'a'] ],
    q: {
      1: { level: 2, why: 'find the total time first', type: 'direct',
        ar: 'يمشي شخص أولًا بسرعة ثابتة 5.00 m/s في خط مستقيم من النقطة A إلى النقطة B، ثم يعود من B إلى A بسرعة 3.00 m/s. احسب: (a) متوسط سرعته القياسية خلال الرحلة كلها. (b) سرعته المتجهة المتوسطة خلال الرحلة كلها.',
        practice: {
          gen: R => { const a = R.int(3, 8); return { a, b: R.int(2, a - 1) }; },
          text: v => T`A person walks at a constant speed of ${v.a} m/s along a straight line from A to B, then back from B to A at ${v.b} m/s. Over the whole trip, find (a) the average speed and (b) the average velocity.`,
          parts: [ { label: '(a) average speed', unit: 'm/s', ans: v => 2 * v.a * v.b / (v.a + v.b) },
                   { label: '(b) average velocity', unit: 'm/s', ans: () => 0, abs: 0.01 } ],
          hints: [
            v => T`"back from B to A" → ends where it started → $\Delta x = 0$. "average speed" → total distance ÷ total time. Call the distance AB $d$ (it will cancel).`,
            v => T`No kinematic equation needed: the speed is constant on each leg. Time of a leg $= d \div \text{speed}$. Average speed $= \dfrac{2d}{t_{total}}$, average velocity $= \dfrac{\Delta x}{t_{total}}$.`,
            v => T`$t_{total} = \dfrac{d}{${v.a}} + \dfrac{d}{${v.b}}$. (a) $\dfrac{2d}{t_{total}} = \dfrac{2(${v.a})(${v.b})}{${v.a} + ${v.b}} = ${N(2 * v.a * v.b / (v.a + v.b))}$ m/s (the $d$ cancels). (b) $\Delta x = 0$, so $v_{avg} = 0$.` ] } },

      2: { level: 2, why: 'cm → m, then equation 3', type: 'direct',
        ar: 'تُطلق رصاصة عبر لوح سُمكه 14.0 cm، وهي تتحرك عموديًا على سطحه. تدخل اللوح بسرعة 450 m/s وتخرج منه بسرعة 220 m/s. ما تسارعها أثناء مرورها عبر اللوح؟',
        practice: {
          gen: R => { const vi = R.step(300, 600, 10); return { d: R.step(5, 20, 0.5), vi, vo: R.step(100, vi - 80, 10) }; },
          text: v => T`A bullet goes through a board ${v.d} cm thick, moving perpendicular to its face. It enters at ${v.vi} m/s and comes out at ${v.vo} m/s. What is its acceleration in the board? <small>(Type $2.5\times10^5$ as 2.5e5.)</small>`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => (v.vo ** 2 - v.vi ** 2) / (2 * v.d / 100) } ],
          hints: [
            v => T`"${v.d} cm thick" → $\Delta x = ${r(v.d / 100)}$ m (cm → m first!). "enters at" → $v_i$, "comes out at" → $v_f$. "acceleration" → $a = ?$`,
            v => T`No time is given or asked → equation 3, the one without $t$: $v_f^2 = v_i^2 + 2a\,\Delta x$.`,
            v => T`$${v.vo}^2 = ${v.vi}^2 + 2a(${r(v.d / 100)})$ → $a = \dfrac{${v.vo ** 2} - ${v.vi ** 2}}{${r(2 * v.d / 100)}} = ${N((v.vo ** 2 - v.vi ** 2) / (2 * v.d / 100))}$ m/s². Negative: $a$ points to the − direction (opposite to the motion).` ] } },

      3: { level: 3, why: 'derivatives (x → v → a)', type: 'xt',
        ar: 'موضع جُسيم على محور x هو $x = (t^3 - 3t^2 + 6t)$ m عندما $t > 0$. أين يكون الجُسيم عندما يصل إلى أقل سرعة له (بعد t = 0)؟',
        practice: {
          gen: R => { const b = R.int(1, 3); return { b, c: R.int(3 * b * b + 1, 3 * b * b + 12) }; },
          text: v => T`A particle's position is $x = (t^3 - ${3 * v.b}t^2 + ${v.c}t)$ m for $t > 0$. Where is it when it reaches its minimum speed (after $t = 0$)?`,
          parts: [ { label: 'x', unit: 'm', ans: v => v.c * v.b - 2 * v.b ** 3 } ],
          hints: [
            v => T`"position … $x = \ldots$" → $x(t)$ is a formula → differentiate. "minimum speed" → $a = 0$ (slide 25). "Where" → $x = ?$`,
            v => T`Not the 4 equations: here $a$ changes with $t$. Use $v = \dfrac{dx}{dt}$, then $a = \dfrac{dv}{dt}$, and set $a = 0$.`,
            v => T`$v = 3t^2 - ${6 * v.b}t + ${v.c}$, $a = 6t - ${6 * v.b}$. $a = 0$ → $t = ${v.b}$ s, where $v = ${v.c - 3 * v.b * v.b}$ m/s (still +). $x(${v.b}) = ${v.b ** 3} - ${3 * v.b ** 3} + ${v.c * v.b} = ${v.c * v.b - 2 * v.b ** 3}$ m.` ] } },

      4: { level: 3, why: 'derivatives (a short one)', type: 'xt',
        ar: 'موضع جُسيم هو $x = (24t - 2t^3)$ m. ما مقدار تسارعه في اللحظة التي تكون فيها سرعته صفرًا؟',
        practice: {
          gen: R => { const B = R.int(1, 3), t0 = R.int(1, 3); return { B, t0, A: 3 * B * t0 * t0 }; },
          text: v => T`A particle's position is $x = (${v.A}t - ${co(v.B, 't^3')})$ m. What is the magnitude of its acceleration at the instant its velocity is zero?`,
          parts: [ { label: '|a|', unit: 'm/s²', ans: v => 6 * v.B * v.t0 } ],
          hints: [
            v => T`"magnitude" → drop the sign, $|a|$. "velocity is zero" → $v = 0$. "$x = \ldots$" → differentiate.`,
            v => T`$v = \dfrac{dx}{dt}$; set $v = 0$ to find $t$. Then $a = \dfrac{dv}{dt}$ at that $t$.`,
            v => T`$v = ${v.A} - ${3 * v.B}t^2 = 0$ → $t^2 = ${v.t0 * v.t0}$ → $t = ${v.t0}$ s. $a = -${6 * v.B}t = -${6 * v.B * v.t0}$ m/s², so $|a| = ${6 * v.B * v.t0}$ m/s².` ] } },

      5: { level: 2, why: 'find the start velocity first', type: 'direct',
        ar: 'يتحرك جُسيم بتسارع ثابت من x = 2.0 m إلى x = 8.0 m خلال 2.5 s. سرعته عند x = 8.0 m هي 2.8 m/s. ما تسارعه؟',
        practice: {
          gen: R => { const x1 = R.step(0, 4, 0.5), dx = R.step(4, 12, 0.5), t = R.step(1.5, 4, 0.5), avg = dx / t,
                            vf = r(Math.round(avg * (1.1 + 0.7 * R.real(0, 1, 3)) * 10) / 10), vi = 2 * avg - vf;
                      return vi < 0.2 || vf === r(avg) ? null : { x1, x2: r(x1 + dx), dx, t, vf, vi, a: (vf - vi) / t }; },
          text: v => T`A particle moves with constant acceleration from x = ${v.x1} m to x = ${v.x2} m in ${v.t} s. Its velocity at x = ${v.x2} m is ${v.vf} m/s. What is its acceleration?`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => v.a } ],
          hints: [
            v => T`"constant acceleration" → the 4 equations work. "from x = ${v.x1} to x = ${v.x2}" → $\Delta x = ${v.dx}$ m. "in ${v.t} s" → $t$. "velocity at x = ${v.x2}" → that is $v_f$. $v_i$ is NOT given.`,
            v => T`Two unknowns ($v_i$ and $a$). Equation 4 has no $a$ → find $v_i$ first. Then equation 1 gives $a$.`,
            v => T`$${v.dx} = \tfrac12(v_i + ${v.vf})(${v.t})$ → $v_i = ${N(v.vi)}$ m/s. Then $${v.vf} = ${N(v.vi)} + a(${v.t})$ → $a = ${N(v.a)}$ m/s².` ] } },

      6: { level: 1, why: 'direct substitution', type: 'direct',
        ar: 'سيارة على مسار مستقيم تتغير سرعتها من 40 m/s إلى 80 m/s خلال مسافة 200 m. ما تسارعها (الثابت)؟',
        practice: {
          gen: R => { const vi = R.step(10, 50, 5); return { vi, vf: vi + R.step(10, 60, 5), d: R.step(100, 400, 20) }; },
          text: v => T`A car on a straight track changes its velocity from ${v.vi} m/s to ${v.vf} m/s in ${v.d} m. What is its (constant) acceleration?`,
          parts: [ { label: 'a', unit: 'm/s²', ans: v => (v.vf ** 2 - v.vi ** 2) / (2 * v.d) } ],
          hints: [
            v => T`"from ${v.vi} m/s" → $v_i$. "to ${v.vf} m/s" → $v_f$. "in ${v.d} m" → $\Delta x$. "acceleration" → $a = ?$`,
            v => T`Time is not given and not asked → equation 3 (the one without $t$).`,
            v => T`$${v.vf}^2 = ${v.vi}^2 + 2a(${v.d})$ → $a = \dfrac{${v.vf ** 2} - ${v.vi ** 2}}{${2 * v.d}} = ${N((v.vf ** 2 - v.vi ** 2) / (2 * v.d))}$ m/s².` ] } },

      7: { level: 1, why: 'direct substitution', type: 'direct',
        ar: 'تزيد سيارة سرعتها من 30.0 m/s إلى 50.0 m/s خلال مسافة 180 m. إذا كان التسارع ثابتًا، فكم من الوقت يستغرق ذلك؟',
        practice: {
          gen: R => { const vi = R.step(10, 40, 5); return { vi, vf: vi + R.step(5, 30, 5), d: R.step(80, 300, 10) }; },
          text: v => T`A car speeds up from ${v.vi} m/s to ${v.vf} m/s over ${v.d} m. If the acceleration is constant, how much time does this take?`,
          parts: [ { label: 't', unit: 's', ans: v => 2 * v.d / (v.vi + v.vf) } ],
          hints: [
            v => T`"speeds up from … to …" → $v_i = ${v.vi}$, $v_f = ${v.vf}$. "over ${v.d} m" → $\Delta x$. "how much time" → $t = ?$`,
            v => T`$a$ is not given and not asked → equation 4 (the one without $a$).`,
            v => T`$${v.d} = \tfrac12(${v.vi} + ${v.vf})\,t$ → $t = \dfrac{2(${v.d})}{${v.vi + v.vf}} = ${N(2 * v.d / (v.vi + v.vf))}$ s.` ] } },

      8: { level: 3, why: 'two stages', long: true, type: 'twostage',
        ar: 'يبدأ جُسيم من السكون عند $x_i = 0$ ويتحرك لمدة 10 s بتسارع +2.0 cm/s². وخلال الـ 20 s التالية يكون تسارعه −1.0 cm/s². أين يكون في نهاية هذه الحركة؟',
        practice: {
          gen: R => { const a1 = R.step(1, 4, 0.5), t1 = R.int(5, 15), a2 = -R.step(0.5, 2, 0.5), t2 = R.int(10, 25),
                            x1 = a1 * t1 * t1 / 2, v1 = a1 * t1, dx2 = v1 * t2 + a2 * t2 * t2 / 2;
                      return { a1, t1, a2, t2, x1, v1, dx2, x: x1 + dx2 }; },
          text: v => T`A particle starts from rest at $x_i = 0$ and moves for ${v.t1} s with an acceleration of +${v.a1} cm/s². For the next ${v.t2} s its acceleration is ${v.a2} cm/s². Where is it at the end? (Answer in m.)`,
          parts: [ { label: 'x', unit: 'm', ans: v => v.x / 100 } ],
          hints: [
            v => T`"starts from rest" → $v_i = 0$. "$x_i = 0$" → origin. "For the next ${v.t2} s" → a second stage, which starts with the velocity at the END of stage 1 (not 0). Units are cm → give the answer in m.`,
            v => T`The acceleration changes → split the motion (slide 45). Each stage: equation 2 for the position, equation 1 for the velocity at its end.`,
            v => T`Stage 1: $x_1 = \tfrac12(${v.a1})(${v.t1})^2 = ${N(v.x1)}$ cm, $v_1 = ${v.a1}(${v.t1}) = ${N(v.v1)}$ cm/s. Stage 2: $\Delta x_2 = ${N(v.v1)}(${v.t2}) + \tfrac12(${v.a2})(${v.t2})^2 = ${N(v.dx2)}$ cm. $x = ${N(v.x1)} + ${N(v.dx2)} = ${N(v.x)}$ cm $= ${N(v.x / 100)}$ m.` ] } },

      9: { level: 3, why: 'two objects meet', long: true, type: 'meeting',
        ar: 'قُذفت كرة رأسيًا لأعلى بسرعة 20 m/s. وبعد ثانيتين قُذف حجر رأسيًا لأعلى من نفس الارتفاع بسرعة 24 m/s. على أي ارتفاع فوق نقطة القذف يتقابلان (يمر أحدهما بالآخر)؟',
        practice: {
          gen: R => { const v1 = R.int(15, 25), v = { v1, d: R.pick([1, 1.5, 2, 2.5]), v2: R.int(v1 + 2, v1 + 10) }, s = q9(v);
                      return s.t > v.d && s.t < 2 * v1 / g && s.y > 1 ? Object.assign(v, s) : null; },
          text: v => T`A ball is thrown straight up at ${v.v1} m/s. ${v.d} s later, a stone is thrown straight up from the same height at ${v.v2} m/s. At what height above the release point do they pass each other?`,
          parts: [ { label: 'height', unit: 'm', ans: v => v.y } ],
          hints: [
            v => T`"thrown straight up" → $v_i > 0$, $a = -9.8$. "${v.d} s later" → the stone's clock is $(t - ${v.d})$. "from the same height" → both start at $y = 0$. "pass each other" → $y_{ball} = y_{stone}$.`,
            v => T`Each object needs its position at time $t$, and $v_f$ is unknown → equation 2 for each one. Then set them equal: the $t^2$ terms cancel.`,
            v => T`$y_b = ${v.v1}t - 4.9t^2$, $y_s = ${v.v2}(t - ${v.d}) - 4.9(t - ${v.d})^2$. Set equal: $${v.v1}t = ${v.v2}t - ${r(v.v2 * v.d)} + ${r(g * v.d)}t - ${r(4.9 * v.d * v.d)}$ → $t = \dfrac{${r(v.v2 * v.d + 4.9 * v.d * v.d)}}{${r(v.v2 - v.v1 + g * v.d)}} = ${N(v.t)}$ s. $y = ${v.v1}(${N(v.t)}) - 4.9(${N(v.t)})^2 \approx ${N(v.y)}$ m.` ] } },

      10: { level: 3, why: 'two objects meet', type: 'meeting',
        ar: 'يُقذف جسم لأسفل بسرعة 10 m/s من ارتفاع 60 m فوق سطح الأرض. وفي نفس اللحظة يُقذف جسم ثانٍ لأعلى من الأرض بسرعة 40 m/s. على أي ارتفاع يتقابلان؟',
        practice: {
          gen: R => { const v = { h: R.step(40, 100, 5), v1: R.int(5, 20), v2: R.step(20, 50, 5) }, s = q10(v);
                      return s.y > 0.5 && s.y < v.h ? Object.assign(v, s) : null; },
          text: v => T`An object is thrown downward at ${v.v1} m/s from ${v.h} m above the ground. At the same instant, a second object is thrown upward from the ground at ${v.v2} m/s. At what height do they pass each other?`,
          parts: [ { label: 'height', unit: 'm', ans: v => v.y } ],
          hints: [
            v => T`Origin at the ground, up = +. "thrown downward … from ${v.h} m" → $y_i = ${v.h}$, $v_i = -${v.v1}$. "upward from the ground" → $y_i = 0$, $v_i = +${v.v2}$. "same instant" → same $t$. "pass each other" → $y_1 = y_2$.`,
            v => T`Equation 2 for each object (position at time $t$), then set them equal. The $-4.9t^2$ is the same on both sides, so it cancels.`,
            v => T`$y_1 = ${v.h} - ${v.v1}t - 4.9t^2$, $y_2 = ${v.v2}t - 4.9t^2$. $${v.h} - ${v.v1}t = ${v.v2}t$ → $t = \dfrac{${v.h}}{${v.v1 + v.v2}} = ${N(v.t)}$ s. $y = ${v.v2}(${N(v.t)}) - 4.9(${N(v.t)})^2 \approx ${N(v.y)}$ m.` ] } },

      11: { level: 3, why: 'two objects meet', long: true, type: 'meeting',
        ar: 'اشترت كاثي سيارة رياضية تسارعها 4.90 m/s². تتسابق مع ستان، وتسارع سيارته 3.50 m/s². يبدأ كلاهما من السكون، لكن ستان يغادر خط البداية قبل كاثي بـ 1.00 s. أوجد: (a) متى تلحق كاثي بستان، (b) المسافة التي تقطعها حتى تلحق به، (c) سرعة كلٍّ منهما في تلك اللحظة.',
        practice: {
          gen: R => { const aK = R.step(3, 6, 0.1), v = { aK, aS: R.step(2, r(aK - 0.5), 0.1), d: R.pick([0.5, 1, 1.5, 2]) };
                      if (v.aS >= aK) return null; const s = q11(v); return s.t > 0 && s.t < 40 ? Object.assign(v, s) : null; },
          text: v => T`Kathy's car accelerates at ${v.aK} m/s². She races Stan, whose car accelerates at ${v.aS} m/s². Both start from rest, but Stan leaves ${v.d} s before Kathy. Find (a) when Kathy overtakes Stan (her time), (b) how far she travels before catching him, (c) both speeds at that instant.`,
          parts: [ { label: '(a) t', unit: 's', ans: v => v.t }, { label: '(b) distance', unit: 'm', ans: v => v.x },
                   { label: '(c) Kathy', unit: 'm/s', ans: v => v.vK }, { label: '(c) Stan', unit: 'm/s', ans: v => v.vS } ],
          hints: [
            v => T`"Both start from rest" → $v_i = 0$. "Stan leaves ${v.d} s before" → if Kathy's clock is $t$, Stan's is $t + ${v.d}$. "overtakes" / "catching him" → $x_K = x_S$. "speeds at that instant" → $v = at$ at that moment.`,
            v => T`From rest, equation 2 becomes $x = \tfrac12 a t^2$. Write it for both and set them equal. The speeds come from equation 1.`,
            v => T`$\tfrac12(${v.aK})t^2 = \tfrac12(${v.aS})(t + ${v.d})^2$. Square root of both sides: $${N(v.sK)}\,t = ${N(v.sS)}\,(t + ${v.d})$ → $t = ${N(v.t)}$ s. $x = \tfrac12(${v.aK})(${N(v.t)})^2 \approx ${N(v.x)}$ m. $v_K = ${v.aK}(${N(v.t)}) = ${N(v.vK)}$ m/s, $v_S = ${v.aS}(${N(v.t + v.d)}) = ${N(v.vS)}$ m/s.` ] } },

      12: { level: 3, why: 'derivative + quadratic', long: true, type: 'freefall',
        ar: 'ارتفاع طائرة هليكوبتر فوق سطح الأرض هو $h = 3.00t^3$ (بالمتر والثانية). بعد 2.00 s تترك (تُفلت) حقيبة بريد صغيرة. بعد كم من الوقت من تركها تصل الحقيبة إلى الأرض؟',
        practice: {
          gen: R => { const v = { c: R.step(1, 4, 0.5), T: R.pick([1, 1.5, 2, 2.5]) }; return Object.assign(v, q12(v)); },
          text: v => T`A helicopter's height above the ground is $h = ${v.c}t^3$ (in m and s). After ${v.T} s it releases a small mailbag. How long after its release does the mailbag reach the ground?`,
          parts: [ { label: 't', unit: 's', ans: v => v.t } ],
          hints: [
            v => T`"$h = \ldots t^3$" → a formula → differentiate for the velocity. "releases" → the bag keeps the helicopter's velocity at that moment (upward!). "reach the ground" → from the release point, $\Delta y = -h$.`,
            v => T`First $h$ and $v = \dfrac{dh}{dt}$ at $t = ${v.T}$ s. After release $a = -9.8$ is constant → equation 2 with $\Delta y = -h$. It is a quadratic: take the positive root.`,
            v => T`$h = ${v.c}(${v.T})^3 = ${N(v.h0)}$ m, $v = ${r(3 * v.c)}t^2 = ${N(v.v0)}$ m/s up. $-${N(v.h0)} = ${N(v.v0)}t - 4.9t^2$ → $4.9t^2 - ${N(v.v0)}t - ${N(v.h0)} = 0$ → $t = \dfrac{${N(v.v0)} + \sqrt{${N(v.v0)}^2 + 4(4.9)(${N(v.h0)})}}{9.8} \approx ${N(v.t)}$ s.` ] } },

      13: { level: 3, why: 'two stages + quadratic', long: true, type: 'twostage',
        ar: 'يُسقط حجر من السكون في بئر. يُسمع صوت ارتطامه بالماء بعد 2.40 s من تركه. على أي عمق تحت فوهة البئر يوجد سطح الماء؟ (سرعة الصوت في الهواء 336 m/s.)',
        practice: {
          gen: R => { const v = { T: R.step(1.5, 4, 0.1) }; return Object.assign(v, q13(v)); },
          text: v => T`A rock is dropped from rest into a well. The splash is heard ${v.T} s after it is released. How far below the top of the well is the water? (Speed of sound in air: 336 m/s.)`,
          parts: [ { label: 'depth', unit: 'm', ans: v => v.h } ],
          hints: [
            v => T`"dropped from rest" → $v_i = 0$, $a = -9.8$. "heard ${v.T} s after" → fall time + sound time $= ${v.T}$ s. "speed of sound" → constant speed, so $h = 336\,t_2$.`,
            v => T`Two stages with the same distance $h$: the fall $h = 4.9t_1^2$ (equation 2) and the sound $h = 336\,t_2$. With $t_1 + t_2 = ${v.T}$ you get a quadratic in $t_1$.`,
            v => T`$4.9t_1^2 = 336(${v.T} - t_1)$ → $4.9t_1^2 + 336t_1 - ${r(336 * v.T)} = 0$ → $t_1 = ${N(v.t1)}$ s → $h = 4.9(${N(v.t1)})^2 \approx ${N(v.h)}$ m.` ] } },

      14: { level: 2, why: 'find t first', type: 'freefall',
        ar: 'رجل جالس على فرع شجرة يريد أن يسقط رأسيًا لأسفل على حصان يجري تحت الشجرة. سرعة الحصان ثابتة 10.0 m/s، والفرع على ارتفاع 3.00 m فوق الحصان. (a) على أي مسافة أفقية يجب أن يكون الحصان عندما يبدأ الرجل حركته؟ (b) كم من الوقت يبقى في الهواء؟',
        practice: {
          gen: R => { const v = { v: R.step(5, 15, 0.5), h: R.step(1.5, 5, 0.5) }; return Object.assign(v, q14(v)); },
          text: v => T`A man on a tree limb wants to drop straight down onto a horse galloping under the tree. The horse's speed is a constant ${v.v} m/s, and the limb is ${v.h} m above the horse. (a) How far away (horizontally) must the horse be when he makes his move? (b) How long is he in the air?`,
          parts: [ { label: '(a) distance', unit: 'm', ans: v => v.d }, { label: '(b) time', unit: 's', ans: v => v.t } ],
          hints: [
            v => T`"drop straight down" → $v_i = 0$, $a = -9.8$. "${v.h} m above the horse" → he falls $${v.h}$ m. "constant speed" → the horse has $a = 0$: distance $= v\,t$. "How long … in the air" → the fall time.`,
            v => T`Find the fall time first (equation 2 with $v_i = 0$). The horse must cover its distance in that same time.`,
            v => T`$${v.h} = 4.9t^2$ → $t = \sqrt{${v.h}/4.9} = ${N(v.t)}$ s. Distance $= ${v.v}(${N(v.t)}) = ${N(v.d)}$ m.` ] } },

      15: { level: 3, why: 'three stages', long: true, type: 'twostage',
        ar: 'يُطلق صاروخ تجريبي رأسيًا لأعلى بسرعة 80.0 m/s من مستوى الأرض. ثم تعطيه محركاته تسارعًا لأعلى مقداره 4.00 m/s² حتى يصل إلى ارتفاع 1000 m. عند هذه النقطة تتعطل محركاته ويسقط سقوطًا حرًا ($a = -9.80$ m/s²). (a) كم من الوقت يبقى متحركًا فوق الأرض؟ (b) ما أقصى ارتفاع يصل إليه؟ (c) ما سرعته قبل أن يصطدم بالأرض مباشرةً؟',
        practice: {
          gen: R => { const v = { v0: R.step(40, 100, 10), a: R.step(2, 6, 0.5), H: R.step(500, 1500, 100) }; return Object.assign(v, q15(v)); },
          text: v => T`A test rocket is fired straight up at ${v.v0} m/s from ground level. Its engines give it an upward acceleration of ${v.a} m/s² until it reaches ${v.H} m. Then its engines fail and it is in free fall ($a = -9.80$ m/s²). (a) How long is it in motion above the ground? (b) What is its maximum altitude? (c) What is its velocity just before it hits the ground?`,
          parts: [ { label: '(a) total time', unit: 's', ans: v => v.total }, { label: '(b) max altitude', unit: 'm', ans: v => v.top },
                   { label: '(c) velocity', unit: 'm/s', ans: v => v.vf } ],
          hints: [
            v => T`"fired straight up … from ground level" → $v_i = +${v.v0}$, $y_i = 0$. "upward acceleration of ${v.a} until ${v.H} m" → stage 1, $a = +${v.a}$. "engines fail … free fall" → after that $a = -9.8$. "maximum altitude" → $v = 0$. "just before it hits the ground" → $y = 0$ at the end; the velocity is negative.`,
            v => T`Stage 1: equation 2 gives $t_1$ (a quadratic), equation 1 gives $v_1$. Coasting up: equation 1 with $v = 0$ for $t_2$, equation 3 for the extra height. Falling from rest at the top: equation 2 for $t_3$, equation 3 for $v$.`,
            v => T`$${v.H} = ${v.v0}t + ${r(v.a / 2)}t^2$ → $t_1 = ${N(v.t1)}$ s, $v_1 = ${v.v0} + ${v.a}(${N(v.t1)}) = ${N(v.v1)}$ m/s. Up: $t_2 = ${N(v.v1)}/9.8 = ${N(v.t2)}$ s, extra height $\dfrac{${N(v.v1)}^2}{2(9.8)} = ${N(v.up)}$ m → (b) $${N(v.top)}$ m. Down: $${N(v.top)} = 4.9t_3^2$ → $t_3 = ${N(v.t3)}$ s → (a) $${N(v.t1)} + ${N(v.t2)} + ${N(v.t3)} \approx ${N(v.total)}$ s. (c) $v = -\sqrt{2(9.8)(${N(v.top)})} \approx ${N(v.vf)}$ m/s.` ] } }
    },

    /* ---------- "Solve it with me" cards: one per question TYPE ---------- */
    cards: [
      { type: 'direct', attach: 6, title: 'Direct kinematics',
        keywords: [ ['straight track', '\\text{1D, one axis}'], ['from 40 m/s', 'v_i = 40\\ \\text{m/s}'], ['to 80 m/s', 'v_f = 80\\ \\text{m/s}'],
                    ['in 200 m', '\\Delta x = 200\\ \\text{m}'], ['constant', '\\text{the 4 equations work}'] ],
        givens: [ ['v_i', '40', 'm/s', 'start'], ['v_f', '80', 'm/s', 'end'], ['\\Delta x', '200', 'm', 'distance moved'], ['t', '—', 's', 'not given, not asked'], ['a', '?', 'm/s²', 'wanted'] ],
        diagram: D.direct,
        choose: { prompt: 'You know $v_i$, $v_f$, $\\Delta x$. $t$ is not given and not asked. Which equation?', correct: '3',
                  why: 'Equation 3 is the one with no $t$ (look at the "missing" column).' },
        solve: [ '$80^2 = 40^2 + 2a(200)$', '$6400 = 1600 + 400a$', '$a = \\dfrac{4800}{400} = 12$ m/s²' ],
        check: [ 'The car moves in + and its speed grows, so $a$ is + ✓', 'Units: $\\dfrac{\\text{m}^2/\\text{s}^2}{\\text{m}} = \\text{m/s}^2$ ✓' ] },

      { type: 'freefall', attach: 12, title: 'Free fall up/down',
        keywords: [ ['height above the ground', 'h = y,\\ \\text{ground} = 0'], ['After 2.00 s', 't = 2\\ \\text{s at release}'],
                    ['releases', 'v_i = \\text{helicopter\'s } v'], ['reach the ground', '\\Delta y = -h'], ['How long after its release', '\\text{new clock from release}'] ],
        givens: [ ['h(t)', '3.00\\,t^3', 'm', 'helicopter height'], ['t_{rel}', '2.00', 's', 'release time'], ['a', '−9.8', 'm/s²', 'after release'],
                  ['h,\\ v_i', '?', 'm, m/s', 'at release: from h(t)'], ['t', '?', 's', 'fall time (wanted)'] ],
        diagram: D.freeFall,
        choose: { prompt: 'After release $a = -9.8$ is constant. You know $v_i$, $a$ and $\\Delta y = -24$ m, and want $t$. Which equation?', correct: '2',
                  why: 'Equation 2 links $\\Delta y$, $v_i$, $a$ and $t$ without $v_f$, so one equation gives $t$ (a quadratic).' },
        solve: [ '$h(2) = 3(2)^3 = 24$ m', '$v = \\dfrac{dh}{dt} = 9t^2 = 9(4) = 36$ m/s, upward (+)', 'Origin at the release point, up = +: the ground is at $\\Delta y = -24$ m',
                 '$-24 = 36t - 4.9t^2$ → $4.9t^2 - 36t - 24 = 0$', '$t = \\dfrac{36 + \\sqrt{36^2 + 4(4.9)(24)}}{9.8} \\approx 7.96$ s (the + root)' ],
        check: [ 'The bag first goes UP ($v_i = +36$), so it takes longer than a plain drop from 24 m ✓', '$\\Delta y = -24$, not $+24$: the ground is below the start ✓', 'The other root is negative (before the release) → reject it ✓ · unit s ✓' ] },

      { type: 'twostage', attach: 8, title: 'Two stages',
        keywords: [ ['starts from rest', 'v_i = 0'], ['moves for 10 s', 't_1 = 10\\ \\text{s}'], ['+2.0 cm/s', 'a_1 = +2.0\\ \\text{cm/s}^2'],
                    ['For the next 20 s', 't_2 = 20\\ \\text{s · new stage}'], ['−1.0 cm/s', 'a_2 = -1.0\\ \\text{cm/s}^2'], ['Where is it', 'x = ?'] ],
        givens: [ ['v_i', '0', 'cm/s', 'stage 1 start'], ['a_1,\\ t_1', '+2.0, 10', 'cm/s², s', 'stage 1'], ['a_2,\\ t_2', '−1.0, 20', 'cm/s², s', 'stage 2'],
                  ['x_1,\\ v_1', '?', 'cm, cm/s', 'end of stage 1 = start of stage 2'], ['x', '?', 'cm → m', 'wanted'] ],
        diagram: D.twoStage,
        choose: { prompt: 'Stage 1: you know $v_i$, $a$, $t$ and want the position. Which equation?', correct: '2',
                  why: 'Equation 2 gives the position from $v_i$, $a$, $t$. You will also need equation 1 for $v_1$, the start velocity of stage 2.' },
        solve: [ 'Stage 1: $x_1 = 0 + \\tfrac12(2)(10)^2 = 100$ cm', '$v_1 = 0 + 2(10) = 20$ cm/s ← stage 2 starts with this',
                 'Stage 2: $\\Delta x_2 = 20(20) + \\tfrac12(-1)(20)^2 = 400 - 200 = 200$ cm', '$x = 100 + 200 = 300$ cm $= 3$ m' ],
        check: [ 'Stage 2 starts with $v_1 = 20$ cm/s, not 0 ✓', 'At the end $v = 20 - 1(20) = 0$: it never moved backwards, so the positions just add ✓', 'cm → m: 300 cm = 3 m ✓' ] },

      { type: 'meeting', attach: 9, title: 'Meeting problems',
        keywords: [ ['thrown straight up', 'v_i > 0,\\ a = -9.8'], ['Two seconds later', 't_{stone} = t - 2'], ['from the same height', 'y_i = 0 \\text{ for both}'],
                    ['pass each other', 'y_{ball} = y_{stone}'], ['above the release point', '\\text{answer} = y'] ],
        givens: [ ['v_{i,b}', '20', 'm/s', 'ball, up'], ['v_{i,s}', '24', 'm/s', 'stone, up'], ['a', '−9.8', 'm/s²', 'both'], ['\\Delta t', '2', 's', 'stone starts later'],
                  ['t', '?', 's', 'when they meet'], ['y', '?', 'm', 'where they meet (wanted)'] ],
        diagram: D.meeting,
        choose: { prompt: 'For each object you need its position $y$ at time $t$. No final velocity is known. Which equation?', correct: '2',
                  why: 'Equation 2 gives the position from $v_i$, $a$ and $t$, and doesn\'t need $v_f$. Write it for both, then set them equal.' },
        solve: [ 'Ball: $y_b = 20t - 4.9t^2$', 'Stone (its clock is $t - 2$): $y_s = 24(t-2) - 4.9(t-2)^2$', 'Meet: $20t - 4.9t^2 = 24(t-2) - 4.9(t-2)^2$',
                 'Expand $-4.9(t-2)^2 = -4.9t^2 + 19.6t - 19.6$: the $-4.9t^2$ cancels on both sides', '$20t = 43.6t - 67.6$ → $t = \\dfrac{67.6}{23.6} = 2.86$ s',
                 '$y = 20(2.86) - 4.9(2.86)^2 \\approx 17$ m' ],
        check: [ '$t = 2.86$ s is after 2 s ✓ (the stone has been thrown)', 'The ball is back at the start only at $2(20)/9.8 = 4.08$ s, so at 2.86 s it is still in the air ✓', '$y = +17$ m: + means above the release point ✓ · unit m ✓' ] },

      { type: 'xt', attach: 3, title: 'x(t) → differentiate',
        keywords: [ ['position', 'x(t) \\text{ is a formula}'], ['minimum speed', 'a = 0'], ['Where is the particle', 'x = ?'] ],
        givens: [ ['x(t)', 't^3 - 3t^2 + 6t', 'm', 'given formula'], ['a', '0', 'm/s²', 'at minimum speed'], ['t', '?', 's', 'when'], ['x', '?', 'm', 'wanted'] ],
        diagram: D.xt,
        choose: { prompt: 'Here $a$ changes with $t$ (it is not constant). What do you use?', correct: 'B',
                  options: [ ['A', '\\text{the 4 kinematic equations}', ''], ['B', 'v = \\tfrac{dx}{dt},\\ a = \\tfrac{dv}{dt}', ''] ],
                  why: 'The 4 equations need a constant $a$. With $x(t)$ given as a formula, differentiate.' },
        solve: [ '$v = \\dfrac{dx}{dt} = 3t^2 - 6t + 6$', '$a = \\dfrac{dv}{dt} = 6t - 6$', 'Minimum speed → $a = 0$ (slide 25): $6t - 6 = 0$ → $t = 1$ s', '$x(1) = 1 - 3 + 6 = 4$ m' ],
        check: [ '$v(1) = 3$ m/s, still +, so this is really the minimum speed ✓', '$t = 1 > 0$ ✓ · unit m ✓' ] }
    ]
  };
})();
