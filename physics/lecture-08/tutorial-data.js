/* Physics 1 · Lecture 8 · Tutorial 9 (Ch. 8, Conservation of Energy) — learning-support DATA (content only; the code is in assets/).
   Read by: assets/difficulty.js · assets/glossary-ui.js · assets/thinkcard.js · assets/practice.js
   g = 9.8 m/s² (the lecture's value). Official answers from Physics I tutorial 9 answer.pdf (Q2(b) worked out here). */
(function(){
  const T = String.raw, D = Math.PI / 180, G = 9.8;
  const N = x => {
    if (!isFinite(x)) return '?';
    const a = Math.abs(x);
    return String(+x.toFixed(a >= 100 ? 1 : a >= 1 ? 2 : 3));
  };
  const cos = d => Math.cos(d * D), sin = d => Math.sin(d * D);

  /* ---------- solvers ---------- */
  const s1 = v => ({ Ua: v.W * v.L, Ub: v.W * v.L * (1 - cos(v.th)), Uc: 0 });
  const s2 = v => {
    const v2 = 2 * (v.m1 - v.m2) * G * v.h / (v.m1 + v.m2), sp = Math.sqrt(v2), dy = v2 / (2 * G);
    return { sp, dy, ymax: v.h + dy };
  };
  const s3 = v => {
    const y1 = Math.pow(v.vi * sin(v.th), 2) / (2 * G), y2 = (v.vi * v.vi) / (2 * G), E = .5 * v.m * v.vi * v.vi;
    return { y1, y2, E };
  };
  const s4 = v => ({ vB: Math.sqrt(2 * G * (v.hA - v.hB)), vC: Math.sqrt(2 * G * (v.hA - v.hC)), Wg: v.m * G * (v.hA - v.hC) });
  const quadPos = (a, b, c) => (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  const s5 = v => {
    const a = .5 * v.k;
    const xa = quadPos(a, -v.m * G, -v.m * G * v.h);
    const xb = quadPos(a, -v.m * 1.63, -v.m * 1.63 * v.h);
    const fn = v.m * G - v.fa, xc = quadPos(a, -fn, -fn * v.h);
    return { xa, xb, xc };
  };
  const s6 = v => {
    const lhs = v.m2 * G * v.h - v.mu * v.m1 * G * v.h;
    return { lhs, vf: lhs > 0 ? Math.sqrt(2 * lhs / (v.m1 + v.m2)) : NaN };
  };
  const s7 = v => {
    const dK = -.5 * v.m * v.vi * v.vi, dU = v.m * G * v.d * sin(v.th);
    const fk = -(dK + dU) / v.d, mu = fk / (v.m * G * cos(v.th));
    return { dK, dU, fk, mu };
  };
  const s8 = v => {
    const num = 2 * (v.m * G * v.H - v.f1 * (v.H - v.ho) - v.f2 * v.ho) / v.m;
    const vf = num > 0 ? Math.sqrt(num) : NaN;
    const hSafe = (v.m * G * v.H - v.f1 * v.H - .5 * v.m * v.vs * v.vs) / (v.f2 - v.f1);
    return { vf, hSafe };
  };
  const s9 = v => {
    const Ei = v.m * G * v.h, Ef = .5 * v.k * v.x * v.x, mu = (Ei - Ef) / (v.m * G * v.d);
    return { Ei, Ef, mu };
  };
  const s10 = v => {
    const dm = v.dc / 100, Ei = .5 * v.k * dm * dm, wf = v.mu * v.m * G * dm, rem = Ei - wf;
    return { dm, Ei, wf, vf: rem > 0 ? Math.sqrt(2 * rem / v.m) : NaN };
  };

  /* ---------- tiny diagrams for thinking cards ---------- */
  const svg = body => `<svg viewBox="0 0 280 160" width="280" height="160" role="img" style="max-width:100%;height:auto" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" stroke="currentColor">
    <defs><marker id="ar8" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" stroke="none"/></marker></defs>${body}</svg>`;
  const DG = {
    pulleyE: svg(`<line x1="80" y1="14" x2="180" y2="14" stroke-width="2"/><circle cx="130" cy="36" r="10" fill="none" stroke-width="1.6"/>
      <line x1="120" y1="36" x2="120" y2="118" stroke-width="1.4"/><rect x="110" y="118" width="20" height="20" fill="none" stroke-width="1.5"/>
      <line x1="140" y1="36" x2="140" y2="66" stroke-width="1.4"/><rect x="130" y="66" width="20" height="22" fill="none" stroke-width="1.5"/>
      <line x1="36" y1="138" x2="230" y2="138" stroke-width="1.6"/>
      <text x="34" y="132" stroke="none">m₂ = 3 kg</text><text x="156" y="80" stroke="none">m₁ = 5 kg</text><text x="156" y="114" stroke="none">h = 4 m</text>`),
    trackE: svg(`<line x1="16" y1="134" x2="262" y2="134" stroke-width="1.4"/>
      <path d="M26,30 C64,30 82,102 114,102 C142,102 152,66 174,66 C196,66 206,96 228,96" fill="none" stroke-width="2"/>
      <circle cx="32" cy="24" r="5" stroke="none"/><text x="18" y="18" stroke="none">A (5 m)</text>
      <circle cx="174" cy="66" r="3" stroke="none"/><text x="162" y="56" stroke="none">B (3.2 m)</text>
      <circle cx="228" cy="96" r="3" stroke="none"/><text x="212" y="116" stroke="none">C (2 m)</text>`),
    dropSpring: svg(`<rect x="118" y="18" width="24" height="18" fill="none" stroke-width="1.6"/><text x="150" y="30" stroke="none">m (v=0)</text>
      <line x1="130" y1="36" x2="130" y2="82" stroke-dasharray="3 3" stroke-width="1"/><text x="138" y="62" stroke="none">h = 1.2 m</text>
      <polyline points="130,84 130,92 122,98 138,106 122,114 138,122 130,128 130,140" fill="none" stroke-width="1.6"/>
      <line x1="90" y1="140" x2="170" y2="140" stroke-width="1.8"/><text x="150" y="116" stroke="none">compresses x</text>`),
    tableFric: svg(`<polyline points="20,56 156,56 156,144" fill="none" stroke-width="1.8"/>
      <rect x="48" y="32" width="34" height="24" fill="none" stroke-width="1.6"/><text x="46" y="24" stroke="none">m₁ = 3 kg</text>
      <circle cx="164" cy="48" r="9" fill="none" stroke-width="1.5"/>
      <line x1="82" y1="42" x2="160" y2="40" stroke-width="1.3"/><line x1="173" y1="48" x2="173" y2="96" stroke-width="1.3"/>
      <circle cx="173" cy="108" r="12" fill="none" stroke-width="1.6"/><text x="190" y="112" stroke="none">m₂ = 5 kg</text>
      <text x="26" y="74" stroke="none">μ_k = 0.40</text>`),
    inclineStop: svg(`<line x1="22" y1="134" x2="254" y2="134" stroke-width="1.4"/><line x1="22" y1="134" x2="216" y2="38" stroke-width="1.8"/>
      <g transform="translate(96,96) rotate(-26.3)"><rect x="-15" y="-22" width="30" height="22" fill="none" stroke-width="1.6"/>
        <line x1="-10" y1="-32" x2="36" y2="-32" stroke-width="1.8" marker-end="url(#ar8)"/><text x="-10" y="-38" stroke="none">v_i = 8</text></g>
      <text x="164" y="42" stroke="none">stops (v_f = 0)</text><text x="68" y="128" stroke="none">30°</text>`),
    trackSpring: svg(`<path d="M28,22 Q32,108 98,108 L252,108 L252,82" fill="none" stroke-width="1.8"/>
      <rect x="30" y="20" width="18" height="14" fill="none" stroke-width="1.5"/><text x="12" y="30" stroke="none">A (3 m)</text>
      <line x1="112" y1="108" x2="180" y2="108" stroke-dasharray="3 2" stroke-width="3.5"/><text x="112" y="124" stroke="none">B ← 6 m → C</text>
      <polyline points="252,98 240,98 235,90 229,106 223,90 217,106 211,98 202,98" fill="none" stroke-width="1.5"/>`)
  };

  window.TUTORIAL = {
    key: 'phy1-l8',
    levels: { 1: ['Easy', '■□□'], 2: ['Medium', '■■□'], 3: ['Hard', '■■■'] },
    types: {
      pe: 'Gravitational potential energy (swing / pendulum)',
      pulleyE: 'Two masses on a pulley (conservation of energy)',
      projE: 'Projectile max height & energy by conservation',
      trackE: 'Smooth curved track (speed from height drop)',
      dropSpring: 'Dropping a mass onto a vertical spring (quadratic)',
      tableFric: 'Connected masses with table friction',
      inclineStop: 'Block sliding up a rough incline to a stop',
      skydive: 'Two-stage air resistance (skydiver)',
      trackSpring: 'Smooth drop + rough patch + spring compression',
      springFric: 'Stretched spring on a rough floor'
    },
    q: {
      '1': { level: 1, why: 'direct U_g = mgh with h = L(1 − cos θ) on a swing', type: 'pe',
        ar: T`طفل وزنه 400 N يجلس على أرجوحة معلقة بحبال طولها 2.00 m. أوجد طاقة الوضع الجاذبية لنظام (الطفل–الأرض) بالنسبة لأدنى موضع عندما (a) تكون الحبال أفقية، (b) تصنع الحبال زاوية 30.0° مع الرأسي، (c) يكون الطفل عند أدنى نقطة.`,
        practice: {
          gen: R => { const v = { W: R.step(250, 550, 50), L: R.step(1.5, 3.5, .5), th: R.pick([25, 30, 37, 45, 60]) }; return Object.assign(v, s1(v)); },
          text: v => T`A $${v.W}$-N child sits on a swing with ropes $${N(v.L)}$ m long. Find $U_g$ relative to the lowest point when (a) the ropes are horizontal, (b) the ropes make $${v.th}^\circ$ with the vertical, and (c) the child is at the bottom.`,
          parts: [ { label: '(a) U_g', unit: 'J', val: v => v.Ua }, { label: '(b) U_g', unit: 'J', val: v => v.Ub }, { label: '(c) U_g', unit: 'J', val: v => v.Uc, abs: 0.1 } ],
          hints: [
            v => T`Weight $mg = ${v.W}$ N, $L = ${N(v.L)}$ m. At angle $\theta$, $h = L(1 - \cos\theta)$.`,
            () => T`Use $U_g = (mg)h$: (a) $h = L$, (b) $h = L(1 - \cos\theta)$, (c) $h = 0$.`,
            v => T`(a) $${v.W} \times ${N(v.L)} = ${N(v.Ua)}$ J. (b) $${v.W} \times ${N(v.L)}(1 - \cos ${v.th}^\circ) = ${N(v.Ub)}$ J. (c) $0$ J.`
          ]
        } },

      '2': { level: 2, why: 'two masses share one speed v, then a second free-fall stage for max height', type: 'pulleyE',
        ar: T`جسمان كتلتاهما 5.00 kg (على ارتفاع 4.00 m) و 3.00 kg (على الأرض) متصلان بخيط خفيف يمر على بكرة ملساء، وتُركا من السكون. باستخدام مبدأ حفظ الطاقة، (a) أوجد سرعة الكتلة 3.00 kg لحظة اصطدام الكتلة 5.00 kg بالأرض، (b) أوجد أقصى ارتفاع تصله الكتلة 3.00 kg.`,
        practice: {
          gen: R => {
            const v = { m1: R.step(4, 9, 1), m2: R.step(2, 6, 1), h: R.step(2, 6, .5) };
            if (v.m1 <= v.m2 + .5) return null; return Object.assign(v, s2(v));
          },
          text: v => T`Two masses ($m_1 = ${v.m1}$ kg at height $${N(v.h)}$ m and $m_2 = ${v.m2}$ kg on the floor) hang over a frictionless pulley and start from rest. Find (a) the speed of $m_2$ as $m_1$ hits the floor, and (b) the maximum height $m_2$ reaches.`,
          parts: [ { label: '(a) v', unit: 'm/s', val: v => v.sp }, { label: '(b) y_max', unit: 'm', val: v => v.ymax } ],
          hints: [
            v => T`Both masses move at speed $v$: $(m_1 - m_2)gh = \tfrac12(m_1 + m_2)v^2$.`,
            () => T`After $m_1$ lands, $m_2$ coasts up an extra $\Delta y = v^2/(2g)$, so $y_{\max} = h + \Delta y$.`,
            v => T`(a) $v = \sqrt{\dfrac{2(${v.m1}-${v.m2})(9.8)(${N(v.h)})}{${v.m1}+${v.m2}}} = ${N(v.sp)}$ m/s. (b) $\Delta y = ${N(v.dy)}$ m $\Rightarrow y_{\max} = ${N(v.ymax)}$ m.`
          ]
        } },

      '3': { level: 2, why: 'keep v_x constant at the top of a projectile arc so only v_yi turns into mgy', type: 'projE',
        ar: T`أُطلقت قذيفة مدفع كتلتها 20.0 kg بسرعة ابتدائية 1000 m/s بزاوية 37.0° مع الأفقي، وأُطلقت قذيفة ثانية بزاوية 90.0°. باستخدام مبدأ حفظ الطاقة أوجد (a) أقصى ارتفاع لكل قذيفة، و(b) الطاقة الميكانيكية الكلية عند أقصى ارتفاع لكل منهما.`,
        practice: {
          gen: R => { const v = { m: R.step(10, 40, 5), vi: R.pick([200, 400, 500, 800, 1000]), th: R.pick([30, 37, 45, 53, 60]) }; return Object.assign(v, s3(v)); },
          text: v => T`A $${v.m}$-kg cannonball is fired at $${v.vi}$ m/s at $${v.th}^\circ$ above horizontal; a second identical ball is fired at $90^\circ$. Find (a) max height of ball 1 and ball 2, and (b) total mechanical energy of each ball at max height ($y = 0$ at cannon).`,
          parts: [ { label: '(a) y₁', unit: 'm', val: v => v.y1 }, { label: '(a) y₂', unit: 'm', val: v => v.y2 }, { label: '(b) E', unit: 'J', val: v => v.E } ],
          hints: [
            v => T`At max height $v_y = 0$ and $v_x = v_{xi}$, so $\tfrac12 m v_{yi}^2 = m g y_f$.`,
            () => T`$y_f = (v_i\sin\theta)^2 / (2g)$ and $E = E_i = \tfrac12 m v_i^2$ (conserved).`,
            v => T`$y_1 = ${N(v.y1)}$ m, $y_2 = ${N(v.y2)}$ m, $E = \tfrac12(${v.m})(${v.vi})^2 = ${N(v.E)}$ J.`
          ]
        } },

      '4': { level: 1, why: 'frictionless track: v = √(2g Δh) and W_g = mg Δh directly', type: 'trackE',
        ar: T`يُترك جسيم كتلته 5.00 kg من السكون عند النقطة A (ارتفاع 5.00 m) فينزلق على مسار أملس مارًا بـ B (3.20 m) و C (2.00 m). أوجد (a) سرعة الجسيم عند B و C، و(b) الشغل الكلي للجاذبية من A إلى C.`,
        practice: {
          gen: R => {
            const v = { m: R.step(2, 8, 1), hA: R.step(5, 9, .5), hB: R.step(2.5, 4.5, .5), hC: R.step(1, 2.5, .5) };
            if (!(v.hA > v.hB && v.hB > v.hC)) return null; return Object.assign(v, s4(v));
          },
          text: v => T`A $${v.m}$-kg particle is released from rest at A ($h_A = ${N(v.hA)}$ m) on a frictionless track and passes B ($h_B = ${N(v.hB)}$ m) and C ($h_C = ${N(v.hC)}$ m). Find (a) $v_B$ and $v_C$, and (b) $W_g$ from A to C.`,
          parts: [ { label: '(a) v_B', unit: 'm/s', val: v => v.vB }, { label: '(a) v_C', unit: 'm/s', val: v => v.vC }, { label: '(b) W_g', unit: 'J', val: v => v.Wg } ],
          hints: [
            v => T`Smooth track → $E_A = E_B = E_C$. Height drops: $\Delta h_{AB} = ${N(v.hA - v.hB)}$ m, $\Delta h_{AC} = ${N(v.hA - v.hC)}$ m.`,
            () => T`$v = \sqrt{2g\Delta h}$ and $W_g = mg(h_A - h_C)$.`,
            v => T`$v_B = ${N(v.vB)}$ m/s, $v_C = ${N(v.vC)}$ m/s, $W_g = ${N(v.Wg)}$ J.`
          ]
        } },

      '5': { level: 3, why: 'total fall is h + x, giving a quadratic in x for Earth, Moon, and with air drag', type: 'dropSpring',
        ar: T`يُمسك جسم كتلته 1.50 kg على ارتفاع 1.20 m فوق زنبرك رأسي مهمل الكتلة ثابته 320 N/m ثم يُترك ليسقط عليه. (a) ما مسافة انضغاط الزنبرك؟ (b) ماذا لو أُجريت التجربة على القمر (g = 1.63 m/s²)؟ (c) أعد (a) بفرض مقاومة هواء ثابتة مقدارها 0.700 N.`,
        practice: {
          gen: R => {
            const v = { m: R.step(1, 3, .5), h: R.step(.8, 2, .2), k: R.step(200, 500, 40), fa: R.step(.5, 2, .25) };
            return Object.assign(v, s5(v));
          },
          text: v => T`A $${N(v.m)}$-kg block is dropped from $${N(v.h)}$ m above a vertical spring ($k = ${v.k}$ N/m). Find the max compression $x$ (a) on Earth ($g = 9.8$), (b) on the Moon ($g = 1.63$), and (c) on Earth with constant air drag $${N(v.fa)}$ N.`,
          parts: [ { label: '(a) x (Earth)', unit: 'm', val: v => v.xa }, { label: '(b) x (Moon)', unit: 'm', val: v => v.xb }, { label: '(c) x (drag)', unit: 'm', val: v => v.xc } ],
          hints: [
            v => T`Total vertical drop is $h + x = ${N(v.h)} + x$. Set $\tfrac12 k x^2 = mg(h + x)$ (or $(mg - f)(h + x)$ in part c).`,
            () => T`Rearrange to $\tfrac12 k x^2 - mg x - mgh = 0$ and take the positive root of the quadratic formula.`,
            v => T`(a) $x = ${N(v.xa)}$ m · (b) $x = ${N(v.xb)}$ m · (c) $x = ${N(v.xc)}$ m.`
          ]
        } },

      '6': { level: 2, why: 'two connected masses with friction on the table: m₂gh − μm₁gh = ½(m₁ + m₂)v²', type: 'tableFric',
        ar: T`معامل الاحتكاك الحركي بين الكتلة 3.00 kg والسطح الأفقي يساوي 0.400. يبدأ النظام من السكون مع كرة معلقة كتلتها 5.00 kg. ما سرعة الكرة 5.00 kg بعد أن تهبط مسافة 1.50 m؟`,
        practice: {
          gen: R => {
            const v = { m1: R.step(2, 5, .5), m2: R.step(3, 8, .5), mu: R.step(.2, .5, .05), h: R.step(1, 3, .25) };
            const r = s6(v); if (!(r.lhs > 5 && isFinite(r.vf))) return null; return Object.assign(v, r);
          },
          text: v => T`A $${N(v.m1)}$-kg block on a rough horizontal table ($\mu_k = ${N(v.mu)}$) is tied over a pulley to a hanging $${N(v.m2)}$-kg ball. Released from rest, find the speed after the ball falls $${N(v.h)}$ m.`,
          parts: [ { label: 'v', unit: 'm/s', val: v => v.vf } ],
          hints: [
            v => T`$E_i = m_2 g h$, $E_f = \tfrac12(m_1 + m_2)v^2$, and $W_f = -\mu_k m_1 g h$.`,
            () => T`Use $E_f - E_i = W_f \implies \tfrac12(m_1 + m_2)v^2 = (m_2 - \mu_k m_1)gh$.`,
            v => T`$v = \sqrt{\dfrac{2(${N(v.lhs)})}{${N(v.m1 + v.m2)}}} = ${N(v.vf)}$ m/s.`
          ]
        } },

      '7': { level: 2, long: true, why: 'four parts: ΔK, ΔU on an incline, friction force from energy loss, then μ_k', type: 'inclineStop',
        ar: T`دُفع جسم كتلته 5.00 kg لأعلى مستوى مائل بزاوية 30.0° بسرعة ابتدائية 8.00 m/s فتوقف بعد أن قطع 3.00 m على المستوى. أوجد (a) التغير في طاقة الحركة، (b) التغير في طاقة الوضع، (c) قوة الاحتكاك، (d) معامل الاحتكاك الحركي.`,
        practice: {
          gen: R => {
            const v = { m: R.step(2, 8, 1), vi: R.step(6, 12, 1), d: R.step(2, 5, .5), th: R.pick([20, 25, 30, 37]) };
            const r = s7(v); if (!(r.fk > 3 && r.mu > .1 && r.mu < 1.2)) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg block moves up a $${v.th}^\circ$ incline at $v_i = ${v.vi}$ m/s and stops after $${N(v.d)}$ m. Find (a) $\Delta K$, (b) $\Delta U$, (c) friction force $f_k$, and (d) $\mu_k$.`,
          parts: [
            { label: '(a) ΔK', unit: 'J', val: v => v.dK }, { label: '(b) ΔU', unit: 'J', val: v => v.dU },
            { label: '(c) f_k', unit: 'N', val: v => v.fk }, { label: '(d) μ_k', unit: '', val: v => v.mu }
          ],
          hints: [
            v => T`Height gained $\Delta y = d\sin ${v.th}^\circ$. Stops → $K_f = 0$.`,
            () => T`$\Delta K + \Delta U = -f_k d$, then $\mu_k = f_k / (mg\cos\theta)$.`,
            v => T`(a) $${N(v.dK)}$ J, (b) $${N(v.dU)}$ J, (c) $f_k = ${N(v.fk)}$ N, (d) $\mu_k = ${N(v.mu)}$.`
          ]
        } },

      '8': { level: 3, why: 'two-stage non-conservative fall: closed chute + open chute, then solve for opening height', type: 'skydive',
        ar: T`قفز مظلي كتلته 80.0 kg من منطاد على ارتفاع 1000 m وفتح المظلة على ارتفاع 200 m. بفرض مقاومة هواء 50.0 N قبل الفتح و 3600 N بعد الفتح، (a) ما سرعته عند الوصول للأرض؟ (b) هل سيُصاب؟ (c) على أي ارتفاع يجب فتح المظلة ليهبط بسرعة 5.00 m/s؟`,
        practice: {
          gen: R => {
            const v = { m: R.step(60, 100, 10), H: R.pick([800, 1000, 1200]), ho: R.step(140, 240, 20), f1: R.pick([40, 50, 60]), f2: R.step(3000, 4200, 200), vs: R.pick([4, 5, 6]) };
            const r = s8(v); if (!(isFinite(r.vf) && r.vf > 10 && r.hSafe > 50 && r.hSafe < v.H - 50)) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg skydiver jumps from $${v.H}$ m and opens the chute at $${v.ho}$ m (drag $${v.f1}$ N closed, $${v.f2}$ N open). Find (a) his landing speed, and (c) the opening height needed to land at $${v.vs}$ m/s.`,
          parts: [ { label: '(a) v_f', unit: 'm/s', val: v => v.vf }, { label: '(c) h', unit: 'm', val: v => v.hSafe } ],
          hints: [
            v => T`Closed fall $= ${v.H} - h$, open fall $= h$. Energy: $mgH - f_1(H - h) - f_2 h = \tfrac12 m v_f^2$.`,
            () => T`For (a) plug $h = h_{\text{open}}$ and solve for $v_f$. For (c) plug $v_f = v_{\text{safe}}$ and solve for $h$.`,
            v => T`(a) $v_f = ${N(v.vf)}$ m/s. (c) $h = ${N(v.hSafe)}$ m.`
          ]
        } },

      '9': { level: 3, why: 'combines gravity drop, rough flat patch, and spring compression in one E_f − E_i = −f d equation', type: 'trackSpring',
        ar: T`يُترك جسم كتلته 10.0 kg من السكون عند A (ارتفاع 3.00 m) على مسار أملس ما عدا الجزء الأفقي BC (طوله 6.00 m)، فيصطدم بزنبرك ثابته 2250 N/m ويضغطه مسافة 0.300 m قبل أن يتوقف لحظيًا. أوجد معامل الاحتكاك الحركي بين B و C.`,
        practice: {
          gen: R => {
            const v = { m: R.step(5, 15, 1), h: R.step(2, 5, .5), d: R.step(4, 8, 1), k: R.step(1500, 3000, 250), x: R.step(.2, .4, .05) };
            const r = s9(v); if (!(r.mu > .1 && r.mu < .9)) return null; return Object.assign(v, r);
          },
          text: v => T`A $${v.m}$-kg block slides from rest at height $${N(v.h)}$ m, crosses a rough flat patch of length $${v.d}$ m, and stops after compressing a spring ($k = ${v.k}$ N/m) by $${N(v.x)}$ m. Find $\mu_k$ on the rough patch.`,
          parts: [ { label: 'μ_k', unit: '', val: v => v.mu } ],
          hints: [
            v => T`Initial $E_i = mgh = ${N(v.Ei)}$ J; final $E_f = \tfrac12 k x^2 = ${N(v.Ef)}$ J.`,
            () => T`Use $E_f - E_i = -\mu_k m g d \implies \mu_k = (E_i - E_f) / (mgd)$.`,
            v => T`$\mu_k = \dfrac{${N(v.Ei)} - ${N(v.Ef)}}{${v.m}(9.8)(${v.d})} = ${N(v.mu)}$.`
          ]
        } },

      '10': { level: 2, why: 'unit change cm → m, then elastic PE minus friction loss equals final kinetic energy', type: 'springFric',
        ar: T`يُترك جسم كتلته 0.50 kg من السكون عندما يكون الزنبرك (ثابته 50 N/m) مشدودًا مسافة 10 cm على سطح أفقي خشن (معامل الاحتكاك الحركي 0.25). أوجد سرعة الجسم عند مروره أول مرة بوضع الاتزان.`,
        practice: {
          gen: R => {
            const v = { k: R.step(40, 120, 10), m: R.step(.4, 1.2, .1), dc: R.pick([8, 10, 12, 15, 20]), mu: R.step(.15, .35, .05) };
            const r = s10(v); if (!(isFinite(r.vf) && r.vf > .3)) return null; return Object.assign(v, r);
          },
          text: v => T`A $${N(v.m)}$-kg block on a rough horizontal floor ($\mu_k = ${N(v.mu)}$) is released from rest when a spring ($k = ${v.k}$ N/m) is stretched $${v.dc}$ cm. Find its speed as it first passes $x = 0$.`,
          parts: [ { label: 'v_f', unit: 'm/s', val: v => v.vf } ],
          hints: [
            v => T`Convert $d = ${N(v.dm)}$ m. $E_i = \tfrac12 k d^2 = ${N(v.Ei)}$ J, friction loss $\mu_k m g d = ${N(v.wf)}$ J.`,
            () => T`$\tfrac12 m v_f^2 = \tfrac12 k d^2 - \mu_k m g d$.`,
            v => T`$v_f = \sqrt{\dfrac{2(${N(v.Ei - v.wf)})}{${N(v.m)}}} = ${N(v.vf)}$ m/s.`
          ]
        } }
    },

    cards: [
      { type: 'pulleyE', attach: '2', title: 'Two masses on a pulley (conservation of energy)',
        keywords: [ ['5.00 kg at 4.00 m, 3.00 kg on ground', 'm_1 = 5,\\ m_2 = 3,\\ h = 4'], ['frictionless pulley, from rest', 'E_i = E_f,\\ K_i = 0'], ['max height of 3.00-kg object', '\\text{coasts up } \\Delta y = v^2/(2g)'] ],
        givens: [ ['m_1,\\ m_2', '5.00,\\ 3.00', 'kg', 'same speed v'], ['h', '4.00', 'm', ''], ['v,\\ y_{\\max}', '?', 'm/s, m', ''] ],
        diagram: DG.pulleyE,
        choose: { prompt: 'Which kinetic energy term is right when both blocks move?', correct: 'B',
                  options: [ ['A', '\\tfrac12 m_1 v^2', ''], ['B', '\\tfrac12 (m_1 + m_2) v^2', ''] ],
                  why: 'Both blocks are tied together, so both move at speed v. Include BOTH masses in K_f!' },
        solve: [ '$(5 - 3)(9.8)(4) = \\tfrac12(5 + 3)v^2 \\implies v = \\sqrt{19.6} = 4.43$ m/s', 'String goes slack → $m_2$ rises extra $\\Delta y = 19.6/(2 \\times 9.8) = 1.00$ m', '$y_{\\max} = 4.00 + 1.00 = 5.00$ m' ],
        check: [ 'v < √(2gh) = 8.85 m/s (lighter block slows the fall) ✓', 'y_max > 4.00 m (it doesn\'t stop instantly when m₁ hits) ✓' ] },

      { type: 'trackE', attach: '4', title: 'Smooth curved track: speed from height drop',
        keywords: [ ['released from point A', 'v_A = 0'], ['frictionless track', 'E_A = E_B = E_C'], ['heights 5.00, 3.20, 2.00 m', '\\Delta h = h_A - h'] ],
        givens: [ ['m', '5.00', 'kg', 'cancels in (a)'], ['h_A, h_B, h_C', '5.0, 3.2, 2.0', 'm', ''], ['v_B, v_C, W_g', '?', 'm/s, J', ''] ],
        diagram: DG.trackE,
        choose: { prompt: 'Does the wavy shape of the track between A and B affect v_B?', correct: 'A',
                  options: [ ['A', 'No: v_B = \\sqrt{2g(h_A - h_B)}', ''], ['B', 'Yes: need the curve length', ''] ],
                  why: 'No friction means only gravity does work, and gravity is path independent (slide 12). Only the height difference h_A − h_B matters.' },
        solve: [ '$v_B = \\sqrt{2(9.8)(5.0 - 3.2)} = 5.94$ m/s', '$v_C = \\sqrt{2(9.8)(5.0 - 2.0)} = 7.67$ m/s', '$W_g = 5(9.8)(5.0 - 2.0) = 147$ J' ],
        check: [ 'C is lower than B, so v_C > v_B ✓', 'W_g > 0 because the particle moved downward ✓' ] },

      { type: 'dropSpring', attach: '5', title: 'Mass dropped onto a vertical spring',
        keywords: [ ['held 1.20 m above spring', 'h = 1.20\\ \\text{m}'], ['compresses the spring x', '\\text{total drop} = h + x'], ['stops at max compression', 'v_i = 0,\\ v_f = 0'] ],
        givens: [ ['m,\\ h,\\ k', '1.50,\\ 1.20,\\ 320', 'kg, m, N/m', ''], ['x', '?', 'm', ''] ],
        diagram: DG.dropSpring,
        choose: { prompt: 'What is the total height the block drops?', correct: 'B',
                  options: [ ['A', 'h = 1.20\\text{ m}', ''], ['B', 'h + x = 1.20 + x', ''] ],
                  why: 'Gravity keeps pulling the block down DURING the compression x too! Don\'t forget the +x in mg(h + x).' },
        solve: [ '$1.5(9.8)(1.2 + x) = \\tfrac12(320)x^2 \\implies 160x^2 - 14.7x - 17.64 = 0$', 'Quadratic formula (positive root): $x = 0.381$ m' ],
        check: [ 'On the Moon (smaller g), x = 0.143 m < 0.381 m ✓', 'With air drag, x = 0.371 m < 0.381 m ✓' ] },

      { type: 'tableFric', attach: '6', title: 'Two connected masses with table friction',
        keywords: [ ['coefficient of friction 0.400 on 3.00-kg block', 'f_k = \\mu_k m_1 g'], ['starts from rest', 'K_i = 0'], ['5.00-kg ball falls 1.50 m', 'h = d = 1.50\\ \\text{m}'] ],
        givens: [ ['m_1,\\ m_2', '3.00,\\ 5.00', 'kg', ''], ['\\mu_k,\\ h', '0.400,\\ 1.50', '—, m', ''], ['v', '?', 'm/s', ''] ],
        diagram: DG.tableFric,
        choose: { prompt: 'Which energy equation applies here?', correct: 'A',
                  options: [ ['A', '\\tfrac12(m_1+m_2)v^2 - m_2 gh = -\\mu_k m_1 gh', ''], ['B', '\\tfrac12 m_2 v^2 = m_2 gh', ''] ],
                  why: 'Friction is non-conservative (E_f − E_i = −f_k d) and BOTH masses gain kinetic energy.' },
        solve: [ '$73.5 - 17.64 = 4v^2 \\implies 55.86 = 4v^2$', '$v = \\sqrt{13.97} = 3.74$ m/s' ],
        check: [ 'Positive energy left (73.5 > 17.64), so it slides ✓', 'Slower than free fall √(2gh) = 5.42 m/s ✓' ] },

      { type: 'inclineStop', attach: '7', title: 'Block sliding up a rough incline to a stop',
        keywords: [ ['initial speed 8.00 m/s, comes to rest', 'v_i = 8,\\ v_f = 0'], ['3.00 m along 30° incline', '\\Delta y = 3\\sin 30^\\circ = 1.5\\ \\text{m}'], ['friction force & μ_k', '\\Delta K + \\Delta U = -f_k d'] ],
        givens: [ ['m,\\ v_i,\\ d,\\ \\theta', '5,\\ 8,\\ 3,\\ 30^\\circ', 'kg, m/s, m, °', ''], ['\\Delta K, \\Delta U, f_k, \\mu_k', '?', 'J, J, N, —', ''] ],
        diagram: DG.inclineStop,
        choose: { prompt: 'How do ΔK and ΔU give the friction force f_k?', correct: 'B',
                  options: [ ['A', '\\Delta K = -f_k d', ''], ['B', '\\Delta K + \\Delta U = -f_k d', ''] ],
                  why: 'Part of the lost kinetic energy went into gravitational PE (+73.5 J); only the remainder (86.5 J) was lost to friction!' },
        solve: [ '$\\Delta K = -160$ J, $\\Delta U = +73.5$ J', '$-160 + 73.5 = -3 f_k \\implies f_k = 28.8$ N', '$\\mu_k = 28.8 / (5 \\times 9.8 \\cos 30^\\circ) = 0.679$' ],
        check: [ '|ΔK| > ΔU (it lost extra energy to friction) ✓', '0 < μ_k < 1 ✓' ] },

      { type: 'trackSpring', attach: '9', title: 'Smooth drop + rough patch + spring',
        keywords: [ ['released at A (3.00 m)', 'E_i = mgh'], ['rough BC (6.00 m)', 'W_f = -\\mu_k m g d'], ['compresses spring 0.300 m, stops', 'E_f = \\tfrac12 k x^2'] ],
        givens: [ ['m,\\ h,\\ d', '10,\\ 3.0,\\ 6.0', 'kg, m, m', ''], ['k,\\ x', '2250,\\ 0.30', 'N/m, m', ''], ['\\mu_k', '?', '', ''] ],
        diagram: DG.trackSpring,
        choose: { prompt: 'Do you need the speed at B or C to find μ_k?', correct: 'A',
                  options: [ ['A', 'No: jump straight from A to max compression', ''], ['B', 'Yes: find v_B and v_C first', ''] ],
                  why: 'Energy methods let you connect the start (A) straight to the end (spring stopped): E_f − E_i = −μ_k mg d_BC!' },
        solve: [ '$E_i = 10(9.8)(3) = 294$ J, $E_f = \\tfrac12(2250)(0.3)^2 = 101.25$ J', '$101.25 - 294 = -\\mu_k(10)(9.8)(6) \\implies \\mu_k = 192.75/588 = 0.328$' ],
        check: [ 'E_f < E_i (friction removed 192.75 J) ✓', '0 < μ_k < 1 ✓' ] }
    ]
  };
})();
