/* Physics 1 · Lecture 7 · Tutorial 8 (Ch. 7, Work and Energy) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js (level, why, long, type) · assets/glossary-ui.js (ar)
            assets/thinkcard.js (cards) · assets/practice.js (practice)
   Physics difficulty rule:  Easy = one formula, values straight from the question.
     Medium = 2–3 steps: an in-between value first, a unit change, or dot-product / Work–KE.
     Hard = multi-force incline with friction/spring, or multi-stage energy accounting.   long = about 4+ separate calculations.
   g = 9.8 m/s² (the lecture's value). Official answers from Tutorial 8 answers (Q7(e) completed to v_f with a fix note).
   Translations (ar) and hints are study aids (AI-assisted). The worked solutions on the page stay lecture-only. */
(function(){
  const T = String.raw, D = Math.PI / 180, G = 9.8;
  const N = x => {
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    return String(+x.toFixed(a >= 100 ? 1 : a >= 1 ? 2 : 3));
  };
  const cos = d => Math.cos(d * D), sin = d => Math.sin(d * D);

  /* ---------- solvers (the worked solutions' maths, with any numbers) ---------- */
  const s1 = v => ({ W: v.F * v.d * cos(v.th) });
  const s2 = v => {
    const W = v.fx * v.dx + v.fy * v.dy, mf = Math.hypot(v.fx, v.fy), mr = Math.hypot(v.dx, v.dy);
    const c = Math.max(-1, Math.min(1, W / (mf * mr)));
    return { W, mf, mr, ang: Math.acos(c) / D };
  };
  const s3 = v => {
    const x1 = v.c1 / 100, x2 = (v.c1 + v.c2) / 100, k = 2 * v.W1 / (x1 * x1);
    return { x1, x2, k, We: .5 * k * (x2 * x2 - x1 * x1) };
  };
  const s4 = v => {
    const v1s = v.vx1 * v.vx1 + v.vy1 * v.vy1, v2s = v.vx2 * v.vx2 + v.vy2 * v.vy2;
    const Ki = .5 * v.m * v1s, Kf = .5 * v.m * v2s;
    return { v1s, v2s, Ki, Kf, W: Kf - Ki };
  };
  const s5 = v => {
    const Wg = v.m * G * sin(v.th) * v.d, Wp = -v.P * v.d, Wt = Wg + Wp;
    return { Wg, Wp, Wt, KB: v.KA + Wt };
  };
  const s6 = v => {
    const Wf0 = v.F * v.d * cos(v.th), dK = .5 * v.m * (v.vf * v.vf - v.vi * v.vi);
    return { Wf0, dK, Wfric: dK - Wf0 };
  };
  const s7 = v => {
    const Wg = -v.m * G * sin(v.th) * v.d, Wf = -v.mu * v.m * G * cos(v.th) * v.d, Wp = v.F * v.d;
    const dK = Wp + Wg + Wf, Ki = .5 * v.m * v.vi * v.vi, Kf = Ki + dK;
    return { Wg, Wf, Wp, dK, Ki, Kf, vf: Kf > 0 ? Math.sqrt(2 * Kf / v.m) : NaN };
  };
  const s8 = v => {
    const m = v.mg / 1000, k = v.kk * 1000, xi = v.xc / 100, Ws = .5 * k * xi * xi;
    const da = Ws / (m * G * sin(v.th)), db = Ws / (m * G * (sin(v.th) + v.mu * cos(v.th)));
    return { m, k, xi, Ws, da, db };
  };
  const s9 = v => {
    const Ki = .5 * v.m * v.vi * v.vi, K1 = .5 * v.m * v.v1 * v.v1, Wf = K1 - Ki;
    const circ = 2 * Math.PI * v.r, mu = -Wf / (v.m * G * circ), rev = Ki / (-Wf);
    return { Ki, K1, Wf, circ, mu, rev };
  };

  /* ---------- tiny diagrams for the thinking cards ---------- */
  const svg = body => `<svg viewBox="0 0 280 165" width="280" height="165" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar7" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const DG = {
    constW: svg(`<line x1="36" y1="84" x2="246" y2="84" stroke-dasharray="3 3" stroke-width=".9"/><line x1="80" y1="18" x2="80" y2="148" stroke-dasharray="3 3" stroke-width=".9"/>
      <line x1="80" y1="84" x2="210" y2="124" stroke-width="2" marker-end="url(#ar7)"/><text x="198" y="138" stroke="none">F = 6î − 2ĵ</text>
      <line x1="80" y1="84" x2="180" y2="50" stroke-width="2" marker-end="url(#ar7)"/><text x="166" y="42" stroke="none">Δr = 3î + ĵ</text>
      <text x="128" y="80" stroke="none">θ</text><text x="14" y="20" stroke="none">W = F · Δr = |F||Δr| cos θ</text>`),
    springW: svg(`<line x1="28" y1="26" x2="28" y2="120" stroke-width="2"/><line x1="28" y1="120" x2="262" y2="120" stroke-width="1.4"/>
      <polyline points="28,96 42,96 48,86 58,106 68,86 78,106 88,96 100,96" fill="none" stroke-width="1.5"/>
      <line x1="100" y1="54" x2="100" y2="126" stroke-dasharray="3 3" stroke-width="1"/><text x="90" y="140" stroke="none">x=0</text>
      <line x1="160" y1="54" x2="160" y2="126" stroke-dasharray="3 3" stroke-width="1"/><text x="144" y="140" stroke="none">0.10 m</text>
      <line x1="220" y1="54" x2="220" y2="126" stroke-dasharray="3 3" stroke-width="1"/><text x="204" y="140" stroke="none">0.20 m</text>
      <line x1="100" y1="74" x2="158" y2="74" stroke-width="1.6" marker-end="url(#ar7)"/><text x="114" y="66" stroke="none">4 J</text>
      <line x1="160" y1="74" x2="218" y2="74" stroke-width="1.6" marker-end="url(#ar7)"/><text x="174" y="66" stroke="none">extra?</text>`),
    vecKE: svg(`<circle cx="60" cy="108" r="7" fill="none" stroke-width="1.6"/><line x1="60" y1="108" x2="124" y2="126" stroke-width="2" marker-end="url(#ar7)"/><text x="64" y="144" stroke="none">v_i = 6î − 2ĵ</text>
      <circle cx="176" cy="90" r="7" fill="none" stroke-width="1.6"/><line x1="176" y1="90" x2="246" y2="54" stroke-width="2" marker-end="url(#ar7)"/><text x="160" y="44" stroke="none">v_f = 8î + 4ĵ</text>
      <text x="14" y="22" stroke="none">v² = v_x² + v_y²  →  W = K_f − K_i</text>`),
    wke: svg(`<line x1="24" y1="138" x2="256" y2="138" stroke-dasharray="3 3" stroke-width=".9"/><line x1="24" y1="138" x2="246" y2="56" stroke-width="1.6"/>
      <g transform="translate(136,96) rotate(-20.3)">
        <rect x="-22" y="-26" width="44" height="26" fill="none" stroke-width="1.6"/>
        <line x1="22" y1="-13" x2="72" y2="-13" stroke-width="2" marker-end="url(#ar7)"/><text x="48" y="-20" stroke="none">F=100</text>
        <line x1="-22" y1="-13" x2="-62" y2="-13" stroke-width="1.8" marker-end="url(#ar7)"/><text x="-60" y="-20" stroke="none">f_k</text>
        <line x1="0" y1="-26" x2="0" y2="-62" stroke-width="1.4" marker-end="url(#ar7)"/><text x="6" y="-52" stroke="none">n</text>
      </g>
      <line x1="136" y1="96" x2="136" y2="146" stroke-width="1.6" marker-end="url(#ar7)"/><text x="142" y="150" stroke="none">mg</text><text x="66" y="133" stroke="none">20°</text>`),
    springRamp: svg(`<line x1="28" y1="142" x2="240" y2="142" stroke-dasharray="3 3" stroke-width=".9"/><line x1="28" y1="142" x2="160" y2="20" stroke-width="1.6"/>
      <g transform="translate(68,105) rotate(-42.8)">
        <polyline points="-34,-10 -24,-10 -20,-18 -14,-2 -8,-18 -2,-2 4,-10" fill="none" stroke-width="1.4"/>
        <rect x="4" y="-22" width="26" height="22" fill="none" stroke-width="1.6"/>
      </g>
      <text x="108" y="54" stroke="none">stops: v_f = 0</text><text x="86" y="136" stroke="none">60°</text><text x="140" y="106" stroke="none">ΣW = ΔK = 0</text>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l7',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      constW: 'Constant force work & dot product',
      springW: "Hooke's law & external spring work",
      vecKE: 'Kinetic energy from a velocity vector',
      wke: 'Work–Kinetic Energy theorem (floor & incline)',
      springRamp: 'Spring launching a block up a ramp',
      fricLoop: 'Friction on a circular track (revolutions)'
    },
    q: {
      '1': { level: 1, why: 'one direct formula W = F d cos θ with values straight from the question', type: 'constW',
        ar: T`يدفع متسوق عربة تسوق بقوة 35.0 N مائلة بزاوية 25.0° لأسفل عن الأفقي. أوجد الشغل الذي يبذله المتسوق على العربة أثناء تحركها في ممر طوله 50.0 m.`,
        practice: {
          gen: R => { const v = { F: R.step(20, 80, 5), th: R.pick([15, 20, 25, 30, 35, 40]), d: R.step(10, 60, 5) }; return Object.assign(v, s1(v)); },
          text: v => T`A shopper pushes a cart with a force of $${v.F}$ N at $${v.th}^\circ$ downward from the horizontal along a $${v.d}$-m aisle. Find the work done by the shopper.`,
          parts: [ { label: 'W', unit: 'J', val: v => v.W } ],
          hints: [
            v => T`Constant force $F = ${v.F}$ N, displacement $d = ${v.d}$ m, angle $\theta = ${v.th}^\circ$ between force and motion.`,
            () => T`Use $W = F d \cos\theta$.`,
            v => T`$W = (${v.F})(${v.d})\cos ${v.th}^\circ = ${N(v.W)}$ J.`
          ]
        } },

      '2': { level: 2, why: 'dot product for work, then magnitudes and cos⁻¹ to find the angle', type: 'constW',
        ar: T`تؤثر قوة F = (6î − 2ĵ) N على جسيم فيتحرك إزاحة Δr = (3î + ĵ) m. أوجد (a) الشغل المبذول بواسطة القوة على الجسيم و(b) الزاوية بين F و Δr.`,
        practice: {
          gen: R => {
            const v = { fx: R.int(2, 9), fy: R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4]), dx: R.int(1, 6), dy: R.pick([-3, -2, -1, 1, 2, 3]) };
            const r = s2(v); if (Math.abs(r.W) < 2) return null; return Object.assign(v, r);
          },
          text: v => T`A force $\vec F = (${v.fx}\hat i ${v.fy < 0 ? '-' : '+'} ${Math.abs(v.fy)}\hat j)$ N acts on a particle with displacement $\Delta\vec r = (${v.dx}\hat i ${v.dy < 0 ? '-' : '+'} ${Math.abs(v.dy)}\hat j)$ m. Find (a) the work $W$ and (b) the angle $\theta$ between $\vec F$ and $\Delta\vec r$ (in degrees).`,
          parts: [ { label: '(a) W', unit: 'J', val: v => v.W }, { label: '(b) θ', unit: '°', val: v => v.ang, abs: 0.2 } ],
          hints: [
            v => T`Components: $F_x = ${v.fx},\ F_y = ${v.fy}$ and $\Delta x = ${v.dx},\ \Delta y = ${v.dy}$.`,
            () => T`Use $W = F_x\Delta x + F_y\Delta y$, then $\cos\theta = \dfrac{W}{|\vec F|\,|\Delta\vec r|}$.`,
            v => T`(a) $W = (${v.fx})(${v.dx}) + (${v.fy})(${v.dy}) = ${N(v.W)}$ J. (b) $|\vec F| = ${N(v.mf)}$, $|\Delta\vec r| = ${N(v.mr)}$, so $\theta = \cos^{-1}\!\left(\dfrac{${N(v.W)}}{${N(v.mf * v.mr)}}\right) = ${N(v.ang)}^\circ$.`
          ]
        } },

      '3': { level: 2, why: 'unit change (cm to m), find k from the first stretch, then compute x₂² − x₁²', type: 'springW',
        ar: T`إذا لزم شغل مقداره 4.00 J لشد زنبرك يخضع لقانون هوك مسافة 10.0 cm من طوله الطبيعي، أوجد الشغل الإضافي اللازم لشده مسافة إضافية مقدارها 10.0 cm.`,
        practice: {
          gen: R => { const v = { W1: R.step(2, 12, 1), c1: R.pick([5, 8, 10, 12, 15]), c2: R.pick([5, 8, 10, 12, 15]) }; return Object.assign(v, s3(v)); },
          text: v => T`It takes $${v.W1}$ J of work to stretch a spring $${v.c1}$ cm from its unstressed length. Find the extra work required to stretch it an additional $${v.c2}$ cm.`,
          parts: [ { label: 'W_extra', unit: 'J', val: v => v.We } ],
          hints: [
            v => T`First stretch: $0 \to ${N(v.x1)}$ m ($W = ${v.W1}$ J). Second stretch: $${N(v.x1)}\text{ m} \to ${N(v.x2)}$ m.`,
            () => T`Find $k$ from $W_1 = \tfrac12 k x_1^2$, then $W_{\text{extra}} = \tfrac12 k(x_2^2 - x_1^2)$.`,
            v => T`$k = \dfrac{2(${v.W1})}{${N(v.x1)}^2} = ${N(v.k)}$ N/m, so $W_{\text{extra}} = \tfrac12(${N(v.k)})(${N(v.x2)}^2 - ${N(v.x1)}^2) = ${N(v.We)}$ J.`
          ]
        } },

      '4': { level: 2, why: 'find v² = v · v for two velocity vectors, then apply W = ΔK', type: 'vecKE',
        ar: T`جسم كتلته 3.00 kg سرعته (6.00î − 2.00ĵ) m/s. (a) ما طاقته الحركية في هذه اللحظة؟ (b) أوجد الشغل الكلي المبذول على الجسم إذا تغيرت سرعته إلى (8.00î + 4.00ĵ) m/s.`,
        practice: {
          gen: R => {
            const v = { m: R.step(1, 6, .5), vx1: R.int(2, 7), vy1: R.pick([-4, -3, -2, -1, 2, 3]), vx2: R.int(4, 10), vy2: R.pick([-5, -3, 2, 3, 4, 5]) };
            const r = s4(v); if (Math.abs(r.W) < 4) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg object has velocity $(${v.vx1}\hat i ${v.vy1 < 0 ? '-' : '+'} ${Math.abs(v.vy1)}\hat j)$ m/s. (a) Find its kinetic energy. (b) Find the total work done if its velocity changes to $(${v.vx2}\hat i ${v.vy2 < 0 ? '-' : '+'} ${Math.abs(v.vy2)}\hat j)$ m/s.`,
          parts: [ { label: '(a) K_i', unit: 'J', val: v => v.Ki }, { label: '(b) W', unit: 'J', val: v => v.W } ],
          hints: [
            v => T`Use $v^2 = v_x^2 + v_y^2$: $v_i^2 = ${v.vx1}^2 + (${v.vy1})^2 = ${v.v1s}$ and $v_f^2 = ${v.vx2}^2 + (${v.vy2})^2 = ${v.v2s}$.`,
            () => T`$K = \tfrac12 m v^2$ and $W_{\text{total}} = K_f - K_i$.`,
            v => T`(a) $K_i = \tfrac12(${v.m})(${v.v1s}) = ${N(v.Ki)}$ J. (b) $K_f = \tfrac12(${v.m})(${v.v2s}) = ${N(v.Kf)}$ J, so $W = ${N(v.Kf)} - ${N(v.Ki)} = ${N(v.W)}$ J.`
          ]
        } },

      '5': { level: 2, why: 'combine gravity work down an incline with an opposing push, then W_total = K_B − K_A', type: 'wke',
        ar: T`ينزلق جسم كتلته 2.0 kg لأسفل على مستوى مائل أملس (زاويته 30°) من النقطة A إلى النقطة B لمسافة 2.0 m. تؤثر عليه قوة P = 3.0 N لأعلى المستوى بين A و B. إذا كانت الطاقة الحركية عند A تساوي 10 J، فما الطاقة الحركية عند B؟`,
        practice: {
          gen: R => {
            const v = { m: R.step(1, 6, .5), th: R.pick([20, 25, 30, 35, 40]), d: R.step(1.5, 5, .5), P: R.step(2, 12, 1), KA: R.step(5, 25, 5) };
            const r = s5(v); if (r.KB <= 1) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg block slides $${v.d}$ m down a frictionless $${v.th}^\circ$ incline from A to B while a force $P = ${v.P}$ N pulls up the incline. If $K_A = ${v.KA}$ J, find $K_B$.`,
          parts: [ { label: 'K_B', unit: 'J', val: v => v.KB } ],
          hints: [
            v => T`Sliding down: $W_g = +mg\sin ${v.th}^\circ \cdot d$ and $W_P = -P d$ (opposes motion).`,
            () => T`Work–KE theorem: $W_g + W_P = K_B - K_A \implies K_B = K_A + W_g + W_P$.`,
            v => T`$W_g = ${N(v.Wg)}$ J, $W_P = ${N(v.Wp)}$ J, so $K_B = ${v.KA} + (${N(v.Wt)}) = ${N(v.KB)}$ J.`
          ]
        } },

      '6': { level: 2, why: 'find W_F = F d cos θ and ΔK from two speeds, then solve for W_f', type: 'wke',
        ar: T`يُسحب جسم كتلته 3.0 kg على سطح أفقي خشن بقوة ثابتة مقدارها 16 N تميل بزاوية 37° أعلى الأفقي. تزداد سرعة الجسم من 4.0 m/s إلى 6.0 m/s خلال إزاحة 5.0 m. ما الشغل الذي بذلته قوة الاحتكاك خلال هذه الإزاحة؟`,
        practice: {
          gen: R => {
            const v = { m: R.step(2, 6, .5), F: R.step(12, 32, 2), th: R.pick([25, 30, 37, 45]), vi: R.step(2, 5, .5), vf: R.step(5.5, 9, .5), d: R.step(3, 8, .5) };
            const r = s6(v); if (r.Wfric >= -2) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg block is dragged $${v.d}$ m across a rough horizontal floor by a $${v.F}$-N force at $${v.th}^\circ$ above the horizontal. Its speed increases from $${v.vi}$ m/s to $${v.vf}$ m/s. Find the work done by friction $W_f$.`,
          parts: [ { label: 'W_f', unit: 'J', val: v => v.Wfric } ],
          hints: [
            v => T`Horizontal work by pull: $W_F = F d \cos ${v.th}^\circ$. Also $\Delta K = \tfrac12 m(v_f^2 - v_i^2)$.`,
            () => T`Vertical forces do zero work, so $W_F + W_f = \Delta K \implies W_f = \Delta K - W_F$.`,
            v => T`$W_F = ${N(v.Wf0)}$ J and $\Delta K = ${N(v.dK)}$ J, so $W_f = ${N(v.dK)} - ${N(v.Wf0)} = ${N(v.Wfric)}$ J.`
          ]
        } },

      '7': { level: 3, long: true, why: 'five parts: gravity, friction, pull on a rough incline, then ΔK and final speed', type: 'wke',
        ar: T`يُسحب صندوق كتلته 10.0 kg لأعلى مستوى مائل خشن (زاويته 20.0°) بسرعة ابتدائية 1.50 m/s بقوة شد 100 N موازية للمستوى، ومعامل الاحتكاك الحركي 0.400، لمسافة 5.00 m. أوجد (a) شغل الجاذبية، (b) شغل الاحتكاك، (c) شغل قوة الشد، (d) التغير في الطاقة الحركية، (e) سرعة الصندوق بعد 5.00 m.`,
        practice: {
          gen: R => {
            const v = { m: R.step(6, 16, 2), vi: R.step(1, 3, .5), F: R.step(80, 160, 10), th: R.pick([15, 20, 25, 30]), mu: R.step(.2, .45, .05), d: R.step(3, 8, 1) };
            const r = s7(v); if (!(r.dK > 20 && isFinite(r.vf))) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg crate is pulled $${v.d}$ m up a rough $${v.th}^\circ$ incline ($\mu_k = ${v.mu}$) by a $${v.F}$-N force parallel to the incline, starting at $v_i = ${v.vi}$ m/s. Find (a) $W_g$, (b) $W_f$, (c) $W_F$, (d) $\Delta K$, and (e) final speed $v_f$.`,
          parts: [
            { label: '(a) W_g', unit: 'J', val: v => v.Wg }, { label: '(b) W_f', unit: 'J', val: v => v.Wf },
            { label: '(c) W_F', unit: 'J', val: v => v.Wp }, { label: '(d) ΔK', unit: 'J', val: v => v.dK },
            { label: '(e) v_f', unit: 'm/s', val: v => v.vf }
          ],
          hints: [
            v => T`Moving up the ramp: $W_g = -mg\sin ${v.th}^\circ \cdot d$, $W_f = -\mu_k mg\cos ${v.th}^\circ \cdot d$, $W_F = +F d$.`,
            () => T`$\Delta K = W_F + W_g + W_f$, then $K_f = K_i + \Delta K = \tfrac12 m v_f^2$.`,
            v => T`(a) $${N(v.Wg)}$ J, (b) $${N(v.Wf)}$ J, (c) $${N(v.Wp)}$ J, (d) $\Delta K = ${N(v.dK)}$ J, (e) $K_f = ${N(v.Kf)}$ J $\Rightarrow v_f = \sqrt{2(${N(v.Kf)})/${v.m}} = ${N(v.vf)}$ m/s.`
          ]
        } },

      '8': { level: 3, why: 'three unit conversions, spring work + gravity + friction on a ramp with ΔK = 0', type: 'springRamp',
        ar: T`يُضغط جسم كتلته 200 g على زنبرك ثابته 1.40 kN/m حتى ينضغط الزنبرك مسافة 10.0 cm عند أسفل مستوى مائل بزاوية 60.0° عن الأفقي. باستخدام اعتبارات الطاقة، أوجد المسافة التي يصعدها الجسم على المستوى قبل أن يتوقف (a) في غياب الاحتكاك و(b) إذا كان معامل الاحتكاك الحركي 0.400.`,
        practice: {
          gen: R => {
            const v = { mg: R.pick([150, 200, 250, 300, 400]), kk: R.step(.8, 2.0, .2), xc: R.pick([8, 10, 12, 15]), th: R.pick([30, 45, 50, 60]), mu: R.step(.2, .5, .05) };
            return Object.assign(v, s8(v));
          },
          text: v => T`A $${v.mg}$-g block compresses a spring ($k = ${N(v.kk)}$ kN/m) by $${v.xc}$ cm at the bottom of a $${v.th}^\circ$ ramp. How far up the ramp does it slide before stopping (a) with no friction, and (b) with $\mu_k = ${N(v.mu)}$?`,
          parts: [ { label: '(a) d (smooth)', unit: 'm', val: v => v.da }, { label: '(b) d (rough)', unit: 'm', val: v => v.db } ],
          hints: [
            v => T`Convert first: $m = ${N(v.m)}$ kg, $k = ${N(v.k)}$ N/m, $x_i = ${N(v.xi)}$ m. Starts and stops at rest → $\Delta K = 0$.`,
            () => T`Set $W_s + W_g = 0$ for (a), and $W_s + W_g + W_f = 0$ for (b), with $W_s = \tfrac12 k x_i^2$.`,
            v => T`$W_s = ${N(v.Ws)}$ J. (a) $d = \dfrac{${N(v.Ws)}}{${N(v.m)}(9.8)\sin ${v.th}^\circ} = ${N(v.da)}$ m. (b) $d = \dfrac{${N(v.Ws)}}{${N(v.m)}(9.8)(\sin ${v.th}^\circ + ${N(v.mu)}\cos ${v.th}^\circ)} = ${N(v.db)}$ m.`
          ]
        } },

      '9': { level: 3, why: 'circular path length 2πr, Work–KE for one lap to find μ_k, then total laps until stopping', type: 'fricLoop',
        ar: T`ينزلق جسيم كتلته 0.400 kg على مسار أفقي له جدار خارجي رأسي أملس يشكل دائرة نصف قطرها 1.50 m. أُعطي الجسيم سرعة ابتدائية 8.00 m/s، وبعد دورة كاملة انخفضت سرعته إلى 6.00 m/s بسبب الاحتكاك مع أرضية المسار الخشنة. أوجد (a) الطاقة المفقودة بسبب الاحتكاك في دورة واحدة، (b) معامل الاحتكاك الحركي، (c) العدد الكلي للدورات قبل أن يتوقف.`,
        practice: {
          gen: R => {
            const v = { m: R.step(.2, 1.0, .1), r: R.step(1.0, 2.5, .25), vi: R.step(6, 12, 1), v1: R.step(3, 8, 1) };
            if (v.v1 >= v.vi - 1) return null; return Object.assign(v, s9(v));
          },
          text: v => T`A $${N(v.m)}$-kg particle slides on a rough horizontal circular track (smooth outer wall, $r = ${N(v.r)}$ m). Starting at $${v.vi}$ m/s, its speed drops to $${v.v1}$ m/s after 1 revolution. Find (a) work done by friction in 1 rev, (b) $\mu_k$, and (c) total revolutions before stopping.`,
          parts: [ { label: '(a) W_f (1 rev)', unit: 'J', val: v => v.Wf }, { label: '(b) μ_k', unit: '', val: v => v.mu }, { label: '(c) N', unit: 'rev', val: v => v.rev } ],
          hints: [
            v => T`One lap has distance $d = 2\pi r = ${N(v.circ)}$ m. Only floor friction ($f_k = \mu_k mg$) does work.`,
            () => T`(a) $W_f = \tfrac12 m(v_1^2 - v_i^2)$; (b) $\mu_k = \dfrac{|W_f|}{mg(2\pi r)}$; (c) $N = \dfrac{K_i}{|W_f|}$.`,
            v => T`(a) $W_f = ${N(v.Wf)}$ J. (b) $\mu_k = \dfrac{${N(-v.Wf)}}{${N(v.m)}(9.8)(${N(v.circ)})} = ${N(v.mu)}$. (c) $N = \dfrac{${N(v.Ki)}}{${N(-v.Wf)}} = ${N(v.rev)}$ rev.`
          ]
        } }
    },

    cards: [
      { type: 'constW', attach: '2', title: 'Work from vectors (dot product)',
        keywords: [ ['F = (6î − 2ĵ) N', 'F_x = 6,\\ F_y = -2'], ['Δr = (3î + ĵ) m', '\\Delta x = 3,\\ \\Delta y = 1'], ['work done', 'W = \\vec F \\cdot \\Delta\\vec r'], ['angle between', '\\theta = ?'] ],
        givens: [ ['\\vec F', '(6,\\ -2)', 'N', ''], ['\\Delta\\vec r', '(3,\\ 1)', 'm', ''], ['W,\\ \\theta', '?', 'J, °', ''] ],
        diagram: DG.constW,
        choose: { prompt: 'How do you find W first when vectors are in î, ĵ?', correct: 'A',
                  options: [ ['A', 'W = F_x\\Delta x + F_y\\Delta y', ''], ['B', 'W = |\\vec F|\\,|\\Delta\\vec r|', ''] ],
                  why: 'With î, ĵ components, the dot product F_x Δx + F_y Δy gives W right away (slide 4). Multiplying magnitudes misses cos θ.' },
        solve: [ '$W = (6)(3) + (-2)(1) = 18 - 2 = 16$ J', '$|\\vec F| = \\sqrt{40}$, $|\\Delta\\vec r| = \\sqrt{10} \\implies |\\vec F|\\,|\\Delta\\vec r| = 20$', '$\\cos\\theta = 16/20 = 0.8 \\implies \\theta = 36.87^\\circ$' ],
        check: [ 'W > 0, so θ must be acute (< 90°) ✓', '0 < cos θ ≤ 1 ✓' ] },

      { type: 'springW', attach: '3', title: "Hooke's law: extra work to stretch further",
        keywords: [ ['4.00 J to stretch 10.0 cm from unstressed', 'x_i = 0,\\ x_1 = 0.10\\ \\text{m}'], ['additional 10.0 cm', 'x_2 = 0.20\\ \\text{m}'], ['extra work', 'W_{\\text{ext}} = \\tfrac12 k(x_2^2 - x_1^2)'] ],
        givens: [ ['W_1', '4.00', 'J', '0 → 0.10 m'], ['x_1,\\ x_2', '0.10,\\ 0.20', 'm', 'converted from cm'], ['k,\\ W_{\\text{extra}}', '?', 'N/m, J', ''] ],
        diagram: DG.springW,
        choose: { prompt: 'Why is the extra work NOT another 4.00 J?', correct: 'B',
                  options: [ ['A', 'W_{\\text{extra}} = 4.00\\text{ J (same distance)}', ''], ['B', 'W_{\\text{extra}} = \\tfrac12 k(x_2^2 - x_1^2)', ''] ],
                  why: 'The spring force grows with x (F = kx), so the second 10 cm needs a larger force — and 3 times as much work because work goes as x²!' },
        solve: [ '$4.00 = \\tfrac12 k(0.10)^2 \\implies k = 800$ N/m', '$W_{\\text{extra}} = \\tfrac12(800)(0.20^2 - 0.10^2) = 400(0.03) = 12$ J' ],
        check: [ 'More than 4 J (the spring is harder to pull further) ✓', 'Total 0 → 0.20 m is 4 + 12 = 16 J = 4 × 4 J (doubling x quadruples W) ✓' ] },

      { type: 'vecKE', attach: '4', title: 'Kinetic energy from velocity vectors',
        keywords: [ ['3.00-kg object', 'm = 3.00'], ['velocity (6î − 2ĵ) m/s', 'v_i^2 = 6^2 + (-2)^2'], ['changes to (8î + 4ĵ) m/s', 'v_f^2 = 8^2 + 4^2'], ['total work', 'W = K_f - K_i'] ],
        givens: [ ['m', '3.00', 'kg', ''], ['\\vec v_i', '(6,\\ -2)', 'm/s', 'v_i² = 40'], ['\\vec v_f', '(8,\\ 4)', 'm/s', 'v_f² = 80'], ['K_i,\\ W', '?', 'J', ''] ],
        diagram: DG.vecKE,
        choose: { prompt: 'How do you get v² from a 2-D velocity vector?', correct: 'A',
                  options: [ ['A', 'v^2 = v_x^2 + v_y^2', ''], ['B', 'v^2 = (v_x + v_y)^2', ''] ],
                  why: 'From the dot product v · v = v_x² + v_y² (the hint in the question). Never add the x and y components before squaring.' },
        solve: [ '$K_i = \\tfrac12(3)(36 + 4) = 60$ J', '$K_f = \\tfrac12(3)(64 + 16) = 120$ J', '$W = K_f - K_i = 120 - 60 = 60$ J' ],
        check: [ 'Speed increased (v² doubled 40 → 80), so W > 0 ✓', 'K is always ≥ 0 ✓' ] },

      { type: 'wke', attach: '7', title: 'Work–KE theorem on a rough incline',
        keywords: [ ['pulled up a rough 20° incline', 'W_g < 0,\\ W_f < 0'], ['100 N parallel to the incline', 'W_F = +Fd'], ['μ_k = 0.400', 'f_k = \\mu_k mg\\cos 20^\\circ'], ['speed after 5.00 m', 'v_f = ?'] ],
        givens: [ ['m,\\ d,\\ \\theta', '10,\\ 5,\\ 20^\\circ', 'kg, m, °', ''], ['F,\\ \\mu_k,\\ v_i', '100,\\ 0.4,\\ 1.5', 'N, —, m/s', ''], ['W_g, W_f, W_F, \\Delta K, v_f', '?', 'J, m/s', ''] ],
        diagram: DG.wke,
        choose: { prompt: 'After finding ΔK, how do you get the final speed v_f?', correct: 'B',
                  options: [ ['A', '\\Delta K = \\tfrac12 m v_f^2', ''], ['B', 'K_f = K_i + \\Delta K = \\tfrac12 m v_f^2', ''] ],
                  why: 'The crate already had initial speed v_i = 1.50 m/s (K_i = 11.25 J)! Always add K_i to ΔK before solving for v_f.' },
        solve: [ '$W_g = -167.59$ J, $W_f = -184.18$ J, $W_F = +500$ J', '$\\Delta K = 500 - 167.59 - 184.18 = 148.25$ J', '$K_f = 148.25 + 11.25 = 159.5$ J $\\implies v_f = \\sqrt{2(159.5)/10} = 5.65$ m/s' ],
        check: [ 'ΔK > 0 so v_f (5.65) > v_i (1.50) ✓', 'n and mg cos 20° do zero work ✓' ] },

      { type: 'springRamp', attach: '8', title: 'Spring pushing a block up a ramp',
        keywords: [ ['200 g, 1.40 kN/m, 10.0 cm', 'm = 0.2,\\ k = 1400,\\ x_i = 0.1'], ['how far up before it stops', 'v_i = 0,\\ v_f = 0 \\Rightarrow \\Delta K = 0'], ['(a) no friction · (b) μ_k = 0.400', 'W_f = -\\mu_k mg\\cos 60^\\circ d'] ],
        givens: [ ['m,\\ k,\\ x_i', '0.200,\\ 1400,\\ 0.100', 'kg, N/m, m', 'SI units'], ['\\theta,\\ \\mu_k', '60^\\circ,\\ 0.400', '°, —', ''], ['d', '?', 'm', ''] ],
        diagram: DG.springRamp,
        choose: { prompt: 'What is ΔK from release (compressed) to the stopping point?', correct: 'A',
                  options: [ ['A', '\\Delta K = 0 \\implies W_s + W_g (+ W_f) = 0', ''], ['B', '\\Delta K = \\tfrac12 k x_i^2', ''] ],
                  why: 'The block starts from rest (v_i = 0) and stops at the top (v_f = 0), so K_f − K_i = 0. All the spring work (+7 J) is used up against gravity (and friction).' },
        solve: [ '$W_s = \\tfrac12(1400)(0.10)^2 = +7.00$ J', '(a) $d = \\dfrac{7.00}{0.2(9.8)\\sin 60^\\circ} = 4.12$ m', '(b) $d = \\dfrac{7.00}{0.2(9.8)(\\sin 60^\\circ + 0.4\\cos 60^\\circ)} = 3.35$ m' ],
        check: [ 'With friction it stops sooner: 3.35 m < 4.12 m ✓', 'All inputs converted to kg, N/m, m ✓' ] }
    ]
  };
})();
