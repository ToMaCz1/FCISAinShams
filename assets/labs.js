/* FCIS Study Hub — reusable labs + live animations.
   Labs:  <div class="lab" data-lab="freeFall" data-num="4" data-title="…" data-predict="…" data-reveal="…" data-opts='{"v":15,"h":40}'></div>
   Anims: <div class="anim" data-anim="distanceDisplacement" data-opts='{}'></div>
   Text in canvases understands subscripts: "x_D", "v_i", "t_{AB}". */
(function(){
  const C = {bg:'#171C23', bg2:'#151920', ink:'#C4CDD7', muted:'#788492', soft:'#313B48', faint:'#28313C', red:'#E7776F', amber:'#D6A55C'};
  const MONO = '"JetBrains Mono",Consolas,monospace', SANS = 'Helvetica,Arial,sans-serif';
  const sub = s => s.replace(/([A-Za-zΔ])_\{([^}]*)\}/g,'$1<sub>$2</sub>').replace(/([A-Za-zΔ])_([A-Za-z0-9])/g,'$1<sub>$2</sub>');
  const f1 = (n,d=1) => (Math.abs(n) < 1e-9 ? 0 : n).toFixed(d);

  /* ---------- canvas helpers ---------- */
  function fit(cv){
    if (!cv._ratio){ cv._ratio = cv.height/cv.width; cv._minh = +(cv.dataset.minh||0); }
    const r = devicePixelRatio||1, w = cv.clientWidth || 600, h = Math.max(w*cv._ratio, cv._minh);
    if (cv._w !== w || cv._h !== h){ cv._w = w; cv._h = h; cv.width = w*r; cv.height = h*r; cv.style.height = h+'px'; }
    const g = cv.getContext('2d'); g.setTransform(r,0,0,r,0,0); return [g, w, h];
  }
  function parts(s){ // split "v = −v_i" into [{t,sub}]
    const out = []; let i = 0; const re = /([A-Za-zΔ])_(?:\{([^}]*)\}|([A-Za-z0-9]))/g; let m;
    while ((m = re.exec(s))){ if (m.index > i) out.push({t:s.slice(i,m.index)}); out.push({t:m[1]}); out.push({t:m[2]||m[3], sub:true}); i = re.lastIndex; }
    if (i < s.length) out.push({t:s.slice(i)}); return out;
  }
  function txt(g, s, x, y, col=C.muted, size=13, align='left', bold=false, font=SANS){
    const ps = parts(String(s)), fb = (bold?'700 ':'')+size+'px '+font, fs = (bold?'700 ':'')+Math.round(size*.72)+'px '+font;
    let w = 0; ps.forEach(p => { g.font = p.sub ? fs : fb; p.w = g.measureText(p.t).width; w += p.w; });
    let cx = align === 'center' ? x - w/2 : align === 'right' ? x - w : x;
    g.fillStyle = col; g.textAlign = 'left';
    ps.forEach(p => { g.font = p.sub ? fs : fb; g.fillText(p.t, cx, p.sub ? y + size*.28 : y); cx += p.w; });
    return w;
  }
  function measure(g, s, size, font=SANS){ const c = g.fillStyle; const w = txt(g, s, -9999, -9999, 'transparent', size, 'left', false, font); g.fillStyle = c; return w; }
  function arrow(g,x1,y1,x2,y2,col,w=3){
    const a = Math.atan2(y2-y1,x2-x1), L = Math.hypot(x2-x1,y2-y1); if (L < 2) return;
    const hl = Math.min(12, L*.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = w;
    g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2-hl*Math.cos(a)*.8, y2-hl*Math.sin(a)*.8); g.stroke();
    g.beginPath(); g.moveTo(x2,y2); g.lineTo(x2-hl*Math.cos(a-.4),y2-hl*Math.sin(a-.4)); g.lineTo(x2-hl*Math.cos(a+.4),y2-hl*Math.sin(a+.4)); g.fill();
  }
  /* KEY POINT card: glowing red frame, "● KEY POINT" label on top, big readable text that wraps.
     It never runs off the canvas: it is pushed up if it would pass the bottom. */
  function keyCard(g, w, s, x=12, y=12){
    if (g.canvas._capOn){ g.canvas._capNext = s; return 0; }
    const narrow = w < 560, fs = narrow ? 16 : 19, lh = Math.round(fs*1.32), padX = narrow ? 12 : 16, maxW = w - x - 14 - padX*2;
    const mB = t => { const c = g.fillStyle, wd = txt(g, t, -9999, -9999, 'transparent', fs, 'left', true); g.fillStyle = c; return wd; }; // measured in bold, as drawn
    const lines = []; // split at ": " first (keeps the two halves of a key point apart), then wrap by words
    String(s).split(/(?<=:) /).forEach(part => { let cur = '';
      part.split(' ').forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (cur && mB(t) > maxW){ lines.push(cur); cur = wd; } else cur = t; });
      if (cur) lines.push(cur); });
    const lw = Math.max(...lines.map(mB), narrow ? 90 : 110);
    const tw = Math.min(w - x - 14, lw + padX*2), hh = 30 + lines.length*lh + (narrow ? 8 : 10), H = g.canvas._h || 1e9;
    if (y + hh > H - 18) y = Math.max(8, H - hh - 18);
    const r = 6, path = () => { g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+tw,y,x+tw,y+hh,r); g.arcTo(x+tw,y+hh,x,y+hh,r); g.arcTo(x,y+hh,x,y,r); g.arcTo(x,y,x+tw,y,r); g.closePath(); };
    g.save();
    path(); g.fillStyle = 'rgba(26,31,39,.93)'; g.fill();                                   // dark, slightly red-tinted glass
    g.shadowColor = C.red; g.shadowBlur = 20; g.strokeStyle = C.red; g.lineWidth = 1.6; path(); g.stroke();   // glow
    g.shadowBlur = 0; const gr = g.createLinearGradient(x, y, x, y+hh); gr.addColorStop(0, 'rgba(231,119,111,.16)'); gr.addColorStop(1, 'rgba(231,119,111,0)');
    path(); g.fillStyle = gr; g.fill();
    g.shadowColor = C.red; g.shadowBlur = 8; g.fillStyle = C.red; g.beginPath(); g.arc(x+padX+4, y+17, 3.5, 0, 7); g.fill(); g.shadowBlur = 0;
    g.font = '700 ' + (narrow ? 11 : 12) + 'px ' + MONO; g.fillStyle = C.red; g.textAlign = 'left';
    g.fillText('K E Y   P O I N T', x+padX+14, y+21);
    g.restore();
    lines.forEach((l,k) => txt(g, l, x+padX, y+30+lh*.78+k*lh, C.ink, fs, 'left', true));
    return hh;
  }
  function shell(el, inner){
    el.classList.add('lab');
    el.innerHTML = `<button type="button" class="lab-h" aria-expanded="false"><span class="tag">PRACTICAL ${el.dataset.num||''}</span><h3>${el.dataset.title||''}</h3><span class="lab-toggle">Try it ▾</span></button><div class="lab-b" hidden>`
      + (el.dataset.what ? `<div class="what"><b>What's going on</b><div>${el.dataset.what}</div></div>` : '')
      + (el.dataset.predict ? `<div class="predict"><b>Predict first:</b> ${el.dataset.predict}`
        + (el.dataset.reveal ? ` <button class="ghost" data-r type="button" style="margin-left:6px;padding:3px 9px">Reveal</button> <span data-ra style="display:none">${el.dataset.reveal}</span>` : '') + `</div>` : '')
      + inner + `</div>`;
    const rb = el.querySelector('[data-r]'); if (rb) rb.onclick = () => { el.querySelector('[data-ra]').style.display = 'inline'; rb.remove(); };
    // collapsed by default: open/close from the header; redraw canvases once they're visible
    const head = el.querySelector('.lab-h'), body = el.querySelector('.lab-b'), tg = el.querySelector('.lab-toggle');
    head.onclick = () => { const open = body.hidden; body.hidden = !open; el.classList.toggle('open', open);
      head.setAttribute('aria-expanded', open); tg.textContent = open ? 'Close ▴' : 'Try it ▾';
      if (open) window.dispatchEvent(new Event('resize')); };
    const q = s => el.querySelector(s); return q;
  }
  const slider = (id, label, min, max, step, val) => `<label><span>${label}</span><output data-o="${id}"></output><input type="range" data-k="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;

  const Lab = {};

  /* ---------- pathDistance: points on a line, distance vs displacement ---------- */
  Lab.pathDistance = function(el, o){
    const max = o.max || 20, names = ['A','B','C','D'];
    const presets = o.presets || [['Straight trip',[2,6,11,15]], ['There and back',[4,14,9,4]], ['Back and forth',[2,12,6,9]]];
    const pts = o.points || presets[2][1];
    const q = shell(el, `<div class="choices">${presets.map((p,i) => `<button class="ghost" type="button" data-p="${i}">${p[0]}</button>`).join('')}</div>
      <canvas width="900" height="250" data-minh="250"></canvas><div class="ctrls">`
      + names.map((n,i) => slider('x'+i, `<b style="color:#D5DCE4">${n}</b>${i==0?' start':i==3?' end':''}`, 0, max, 1, pts[i])).join('')
      + `</div><div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { presets[b.dataset.p][1].forEach((v,i) => q(`[data-k=x${i}]`).value = v); draw(); });
    function draw(){
      const xs = names.map((n,i) => +q(`[data-k=x${i}]`).value); xs.forEach((v,i) => q(`[data-o=x${i}]`).textContent = 'x = ' + v + ' m');
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const L = 30, R = w-30, X = v => L + (R-L)*v/max, base = h-92, rowH = 30;
      // number line
      g.strokeStyle = C.soft; g.lineWidth = 2; g.beginPath(); g.moveTo(L,base); g.lineTo(R,base); g.stroke();
      for (let v = 0; v <= max; v += 2){ g.beginPath(); g.moveTo(X(v),base-4); g.lineTo(X(v),base+4); g.stroke(); txt(g,v,X(v),base+18,'#4E5A69',11,'center'); }
      // the path: one red arrow per leg, each on its own row
      const legs = []; let dist = 0;
      for (let i = 1; i < 4; i++){
        const d = Math.abs(xs[i]-xs[i-1]); dist += d; legs.push(d);
        const y = base - 22 - (3-i)*rowH;
        g.setLineDash([2,4]); g.strokeStyle = '#3B4553'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(X(xs[i-1]),base); g.lineTo(X(xs[i-1]),y); g.stroke(); g.setLineDash([]);
        if (d > 0) arrow(g, X(xs[i-1]), y, X(xs[i]), y, C.red, 3);
        else { g.fillStyle = C.red; g.beginPath(); g.arc(X(xs[i]),y,3,0,7); g.fill(); }
        const right = xs[i] >= xs[i-1];
        txt(g, d + ' m', X(xs[i]) + (right ? 8 : -8), y + 4, C.red, 12, right ? 'left' : 'right', true);
      }
      // points + letters (stagger letters that are too close)
      const used = [];
      names.forEach((n,i) => { const x = X(xs[i]), end = i==0||i==3;
        g.fillStyle = end ? C.ink : '#818D9B'; g.beginPath(); g.arc(x,base,end?6:4.5,0,7); g.fill();
        let ly = base + 36; while (used.some(u => Math.abs(u[0]-x) < 16 && u[1] === ly)) ly += 15; used.push([x,ly]);
        txt(g, n, x, ly, end ? C.ink : '#818D9B', 13, 'center', true); });
      // displacement: one white arrow from start to end
      const dx = xs[3]-xs[0], yd = h - 18;
      if (dx !== 0) arrow(g, X(xs[0]), yd, X(xs[3]), yd, C.ink, 3.5);
      else { g.fillStyle = C.ink; g.beginPath(); g.arc(X(xs[0]),yd,4,0,7); g.fill(); }
      txt(g, 'Δx = ' + dx + ' m', Math.max(X(xs[0]),X(xs[3])) + 10, yd + 4, C.ink, 12, 'left', true);
      // readout
      q('.readout').innerHTML =
        `<div><b>Distance (red)</b><span style="color:${C.red}">${legs.join(' + ')} = ${dist} m</span></div>`
      + `<div><b>Displacement Δx (white)</b>${xs[3]} − ${xs[0]} = ${dx} m</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>` + (dist === Math.abs(dx)
        ? `Distance = |Δx|, because the path <b>never turned back</b>.`
        : dx === 0 ? `Δx = 0: it ended where it started, but the distance is still <b>${dist} m</b>.`
        : `Distance &gt; |Δx|, because the path <b>turned back</b>. Going back adds to the distance but takes away from the displacement.`) + `</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- tangentSlope: any x(t), tangent = v, optional secant = v_avg ---------- */
  Lab.tangentSlope = function(el, o){
    const f = new Function('t', 'return ' + (o.x || 't*t*t-6*t*t+9*t+2')), [t0,t1] = o.t || [0,4.5];
    const d1 = t => (f(t+1e-4)-f(t-1e-4))/2e-4, d2 = t => (f(t+1e-3)-2*f(t)+f(t-1e-3))/1e-6;
    let ymin = Infinity, ymax = -Infinity; for (let t = t0; t <= t1; t += (t1-t0)/200){ const y = f(t); ymin = Math.min(ymin,y); ymax = Math.max(ymax,y); }
    const pad = (ymax-ymin)*.12 || 1; ymin -= pad; ymax += pad;
    const st = (t1-t0)/100;
    const q = shell(el, `<canvas width="900" height="330" data-minh="280"></canvas><div class="ctrls">${slider('t','time t',t0,t1,st,o.start ?? (t0+t1)/2)}
      <label class="btns"><button class="ghost" data-sec type="button">Average velocity between two times</button></label></div>
      <div class="ctrls" data-secctrl style="display:none">${slider('a','t<sub>1</sub>',t0,t1,st,t0+(t1-t0)*.15)}${slider('b','t<sub>2</sub>',t0,t1,st,t0+(t1-t0)*.85)}</div>
      <div class="readout"></div>`);
    const cv = q('canvas'); let sec = false;
    q('[data-sec]').onclick = e => { sec = !sec; e.target.classList.toggle('on', sec); q('[data-secctrl]').style.display = sec ? '' : 'none'; draw(); };
    function draw(){
      const t = +q('[data-k=t]').value, ta = +q('[data-k=a]').value, tb = +q('[data-k=b]').value;
      q('[data-o=t]').textContent = t.toFixed(2)+' s'; q('[data-o=a]').textContent = ta.toFixed(2)+' s'; q('[data-o=b]').textContent = tb.toFixed(2)+' s';
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const L = 50, R = w-20, T = 20, B = h-34, PX = s => L+(R-L)*(s-t0)/(t1-t0), PY = v => B-(B-T)*(v-ymin)/(ymax-ymin);
      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L,T); g.lineTo(L,B); g.lineTo(R,B); g.stroke();
      for (let s = Math.ceil(t0); s <= t1; s++) txt(g,s+' s',PX(s),B+18,'#4E5A69',11,'center');
      txt(g,'x',L+6,T+6,C.muted,13,'left',true); txt(g,'t',R-6,B-8,C.muted,13,'right',true);
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath(); for (let s = t0; s <= t1+1e-9; s += (t1-t0)/250){ const p = [PX(s),PY(f(s))]; s===t0 ? g.moveTo(...p) : g.lineTo(...p); } g.stroke();
      let vavg = null;
      if (sec && Math.abs(tb-ta) > 1e-3){ vavg = (f(tb)-f(ta))/(tb-ta);
        g.strokeStyle = C.red; g.setLineDash([6,5]); g.lineWidth = 2; g.beginPath(); g.moveTo(PX(ta),PY(f(ta))); g.lineTo(PX(tb),PY(f(tb))); g.stroke(); g.setLineDash([]);
        [ta,tb].forEach((s,i) => { g.fillStyle = C.red; g.beginPath(); g.arc(PX(s),PY(f(s)),4,0,7); g.fill(); txt(g,'t_'+(i+1),PX(s),PY(f(s))+18,C.red,12,'center'); }); }
      const v = d1(t), x = f(t), dt = (t1-t0)*.12;
      g.strokeStyle = C.red; g.lineWidth = 2; g.beginPath(); g.moveTo(PX(t-dt),PY(x-v*dt)); g.lineTo(PX(t+dt),PY(x+v*dt)); g.stroke();
      g.fillStyle = C.ink; g.beginPath(); g.arc(PX(t),PY(x),6,0,7); g.fill();
      const flat = Math.abs(v) < (ymax-ymin)/(t1-t0)*.06;
      if (flat) keyCard(g, w, 'Tangent is flat: v = 0, the object turns around here');
      q('.readout').innerHTML = `<div><b>x</b>${f1(x,2)} m</div><div><b>v = slope of tangent</b><span style="color:${C.red}">${f1(flat?0:v,2)} m/s</span></div><div><b>a</b><span style="color:${C.amber}">${f1(d2(t),2)} m/s²</span></div><div><b>moving</b>${flat ? 'momentarily at rest' : v > 0 ? 'forward (+)' : 'backward (−)'}</div>`
        + (vavg !== null ? `<div><b>v<sub>avg</sub> = slope of dashed line</b><span style="color:${C.red}">${f1(vavg,2)} m/s</span></div>` : '');
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- equationPicker: the "what's missing" kinematic equations ---------- */
  Lab.equationPicker = function(el){
    const EQ = {dx:['1','v_f = v_i + at'], vf:['2','x_f - x_i = v_i t + \\tfrac12 a t^2'], t:['3','v_f^2 = v_i^2 + 2a(x_f - x_i)'], a:['4','x_f - x_i = \\tfrac12 (v_i + v_f)\\,t']};
    const q = shell(el, `<p style="margin-top:0">Each equation leaves out one quantity. Pick the quantity your question <b>doesn't give you and doesn't ask for</b>:</p>
      <div class="choices">${[['dx','Δx (displacement)'],['vf','v<sub>f</sub>'],['t','t'],['a','a'],['vi','v<sub>i</sub>']].map(([k,l]) => `<button class="ghost" data-m="${k}" type="button">${l}</button>`).join('')}</div>
      <div class="eq" data-out style="display:none"></div>`);
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
      el.querySelectorAll('[data-m]').forEach(x => x.classList.remove('on')); b.classList.add('on');
      const o = q('[data-out]'), m = b.dataset.m; o.style.display = 'block';
      o.innerHTML = m === 'vi' ? `<div class="lbl">Not one of the four</div>None of the four equations leaves out v<sub>i</sub>. Find v<sub>i</sub> first with two of them (like Tutorial Q5), then continue.`
        : `<div class="lbl">Use equation ${EQ[m][0]}, the one without that quantity</div><div data-k></div>`;
      if (m !== 'vi'){ const k = o.querySelector('[data-k]'); window.katex ? katex.render(EQ[m][1], k, {displayMode:true}) : k.textContent = EQ[m][1]; }
    });
  };

  /* ---------- freeFall: launcher with KEY POINT stops ---------- */
  Lab.freeFall = function(el, o){
    const G = 9.8, V0 = o.v ?? 15, H0 = o.h ?? 40;
    const q = shell(el, `<canvas width="900" height="380" data-minh="340"></canvas><div class="ctrls">
      ${slider('v','initial velocity v<sub>i</sub> (up = +)',-30,30,1,V0)}${slider('h','starting height above the ground',5,100,5,H0)}
      <label class="btns"><button class="btn" data-play type="button">▶ Throw</button><button class="ghost" data-reset type="button">Reset</button></label></div><div class="readout"></div>`);
    const cv = q('canvas'), S = {t:0, run:false, last:0, until:0, card:null};
    const P = () => ({v:+q('[data-k=v]').value, H:+q('[data-k=h]').value});
    const times = p => ({top: p.v > 0 ? p.v/G : null, g: (p.v + Math.sqrt(p.v*p.v + 2*G*p.H))/G});
    function draw(){
      const p = P(), tm = times(p); q('[data-o=v]').textContent = (p.v > 0 ? '+' : '') + p.v + ' m/s'; q('[data-o=h]').textContent = p.H + ' m';
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const yTop = p.v > 0 ? p.v*p.v/(2*G) : 0, yMin = -p.H, T = 64, B = h-30, PY = y => B-(B-T)*(y-yMin)/Math.max(1,yTop-yMin);
      const sx = Math.min(250, w*.3), gx = w*.56, gw = w*.41, gh = (B-T)/2-22, lx = gx-14;
      g.strokeStyle = C.muted; g.lineWidth = 2; g.beginPath(); g.moveTo(16,B); g.lineTo(w-16,B); g.stroke();
      g.strokeStyle = C.ink; g.strokeRect(sx-105,PY(0),95,B-PY(0)); txt(g,p.H+' m',sx-57,(PY(0)+B)/2,C.muted,12,'center');
      g.setLineDash([4,5]); g.strokeStyle = C.soft; g.beginPath(); g.moveTo(16,PY(0)); g.lineTo(lx,PY(0)); g.stroke(); txt(g,'y = 0',18,PY(0)-6,C.muted,12);
      if (p.v > 0){ g.strokeStyle = C.red; g.beginPath(); g.moveTo(16,PY(yTop)); g.lineTo(lx,PY(yTop)); g.stroke(); txt(g,'max height',18,PY(yTop)-6,C.red,12); }
      g.setLineDash([]);
      const t = Math.min(S.t, tm.g), y = p.v*t - .5*G*t*t, v = p.v - G*t, X = sx+20, Y = PY(y);
      arrow(g,X+18,Y,X+18,Y-v*2.2,C.red,4); txt(g,'v',X+26,Y-v*2.2+(v>0?12:-2),C.red,14,'left',true);
      arrow(g,X-18,Y,X-18,Y+32,C.amber,3); txt(g,'a = −g',X-26,Y+30,C.amber,12,'right');
      g.fillStyle = C.ink; g.beginPath(); g.arc(X,Y,8,0,7); g.fill();
      const vmax = Math.max(Math.abs(p.v), Math.abs(p.v-G*tm.g));
      [['y (m)', s => p.v*s-.5*G*s*s, C.ink, T-34, Math.max(yTop,1), yMin], ['v (m/s)', s => p.v-G*s, C.red, T+gh, vmax, -vmax]].forEach(([lab,fn,col,top,hi,lo]) => {
        const PX = s => gx+gw*s/tm.g, QY = val => top+gh-gh*(val-lo)/((hi-lo)||1);
        g.strokeStyle = C.soft; g.lineWidth = 1; g.strokeRect(gx,top,gw,gh); g.setLineDash([3,4]); g.beginPath(); g.moveTo(gx,QY(0)); g.lineTo(gx+gw,QY(0)); g.stroke(); g.setLineDash([]);
        txt(g,lab,gx+6,top+14,C.muted,11); g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
        for (let s = 0; s <= t+1e-9; s += tm.g/200){ const c = [PX(s),QY(fn(s))]; s ? g.lineTo(...c) : g.moveTo(...c); } g.stroke();
        g.fillStyle = col; g.beginPath(); g.arc(PX(t),QY(fn(t)),4,0,7); g.fill(); });
      if (S.card) keyCard(g, w, S.card);
      q('.readout').innerHTML = `<div><b>t</b>${f1(t,2)} s</div><div><b>y</b>${f1(y)} m</div><div><b>v</b><span style="color:${C.red}">${f1(v)} m/s</span></div><div><b>a</b><span style="color:${C.amber}">−9.8 m/s²</span></div>`
        + (tm.top ? `<div><b>reaches the top at</b>${f1(tm.top,2)} s</div>` : '') + `<div><b>hits the ground at</b>${f1(tm.g,2)} s · ${f1(p.v-G*tm.g)} m/s</div>`;
    }
    function step(now){
      if (!S.run) return; const p = P(), tm = times(p);
      if (now < S.until){ S.last = now; draw(); return requestAnimationFrame(step); }
      S.card = null; const nt = S.t + Math.min(.05,(now-S.last)/1000)*.8; S.last = now;
      if (tm.top && S.t < tm.top && nt >= tm.top){ S.t = tm.top; S.card = 'At max height: v = 0, but a is still −g'; S.until = now+1800; }
      else if (tm.top && S.t < 2*tm.top && nt >= 2*tm.top && 2*tm.top < tm.g){ S.t = 2*tm.top; S.card = 'Back at y = 0: v = −v_i (same size, opposite sign)'; S.until = now+1800; }
      else if (nt >= tm.g){ S.t = tm.g; S.card = 'Just before the ground: v < 0 (moving down)'; S.run = false; q('[data-play]').textContent = '▶ Throw'; draw(); return; }
      else S.t = nt;
      draw(); requestAnimationFrame(step);
    }
    const stopRun = () => { S.run = false; S.t = 0; S.card = null; q('[data-play]').textContent = '▶ Throw'; };
    q('[data-play]').onclick = () => { const p = P(); S.t = 0; S.card = p.v > 0 ? 'At launch: y = 0, v = v_i > 0 (up)' : p.v < 0 ? 'At launch: y = 0, v = v_i < 0 (thrown down)' : 'Dropped: y = 0, v = 0'; S.run = true; S.last = performance.now(); S.until = S.last+1400; q('[data-play]').textContent = '↻ Again'; requestAnimationFrame(step); };
    q('[data-reset]').onclick = () => { q('[data-k=v]').value = V0; q('[data-k=h]').value = H0; stopRun(); draw(); };
    el.addEventListener('input', () => { stopRun(); draw(); }); addEventListener('resize', draw); draw();
  };

  /* ================= live animations (calm "showreel" style) ================= */
  const Anim = {};
  function frame(g, w, h, title, stage, progress, clock){ // corner brackets, labels, timeline
    const m = 14, k = 14; g.strokeStyle = '#3E4957'; g.lineWidth = 1;
    [[m,m,1,1],[w-m,m,-1,1],[m,h-m,1,-1],[w-m,h-m,-1,-1]].forEach(([x,y,sx,sy]) => { g.beginPath(); g.moveTo(x,y+sy*k); g.lineTo(x,y); g.lineTo(x+sx*k,y); g.stroke(); });
    g.save(); g.font = '10px '+MONO; g.fillStyle = '#84909E'; g.textAlign = 'left'; g.fillText(title.toUpperCase().split('').join(' '), m+12, m+16);
    g.textAlign = 'right'; g.fillText(stage, w-m-12, m+16); g.fillStyle = '#54606F'; g.fillText(clock, w-m-12, h-m-14); g.restore();
    const tx0 = m+12, tx1 = w-m-12, ty = h-m-4; g.strokeStyle = '#2D3642'; g.beginPath(); g.moveTo(tx0,ty); g.lineTo(tx1,ty); g.stroke();
    g.strokeStyle = C.red; g.globalAlpha = .7; g.beginPath(); g.moveTo(tx0,ty); g.lineTo(tx0+(tx1-tx0)*progress,ty); g.stroke(); g.globalAlpha = 1;
  }
  const ease = x => x < .5 ? 2*x*x : 1 - Math.pow(-2*x+2,2)/2;

  /* distance vs displacement: dot goes right, turns, comes part of the way back */
  Anim.distanceDisplacement = function(cv, o){
    const SEG = [ {k:'stop', d:1.5, card:'At the start: distance = 0, Δx = 0'},
                  {k:'move', d:2.4, from:0, to:1},
                  {k:'stop', d:2.0, card:'Before turning back: distance = |Δx|'},
                  {k:'move', d:1.8, from:1, to:2},
                  {k:'stop', d:2.2, card:'After turning back: distance > |Δx|'},
                  {k:'fade', d:.6} ];
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0), trail = [];
    return function draw(T){
      const [g,w,h] = fit(cv); const t = T % TOTAL;
      let acc = 0, seg = SEG[0], u = 0, s = 0;
      for (const S of SEG){ if (t < acc + S.d){ seg = S; u = (t-acc)/S.d; break; } acc += S.d; if (S.k === 'move') s = S.to; }
      if (seg.k === 'move') s = seg.from + (seg.to-seg.from)*ease(u);
      if (t < .02) trail.length = 0;
      const X0 = w*.14, XT = w*.84, XE = w*.46, ty = h*.46;
      const x = s <= 1 ? X0 + (XT-X0)*s : XT - (XT-XE)*(s-1);
      const walked = s <= 1 ? (XT-X0)*s : (XT-X0) + (XT-XE)*(s-1), disp = x - X0;
      const alpha = seg.k === 'fade' ? 1-u : 1;
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h);
      // faint guides
      g.strokeStyle = C.faint; g.lineWidth = 1; for (let gx = X0; gx <= XT+1; gx += (XT-X0)/10){ g.beginPath(); g.moveTo(gx,ty-6); g.lineTo(gx,ty+6); g.stroke(); }
      g.beginPath(); g.moveTo(w*.08,ty); g.lineTo(w*.92,ty); g.stroke();
      g.globalAlpha = alpha;
      // path travelled = distance (glowing red, two lanes)
      const l1 = ty-16, l2 = ty-30;
      g.save(); g.shadowColor = C.red; g.shadowBlur = 10; g.strokeStyle = C.red; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath();
      if (s > 0){ g.moveTo(X0,l1); g.lineTo(Math.min(x,XT) + (s>1 ? XT-Math.min(x,XT) : 0), l1); }
      if (s > 1){ g.lineTo(XT,l2); g.lineTo(x,l2); }
      g.stroke(); g.restore();
      // displacement arrow (white)
      if (Math.abs(disp) > 4) arrow(g, X0, ty, x, ty, C.ink, 2.5);
      // trail + dot
      trail.push([x,ty]); if (trail.length > 26) trail.shift();
      trail.forEach(([px,py],i) => { g.fillStyle = `rgba(196,205,215,${(i/trail.length)*.25})`; g.beginPath(); g.arc(px,py,2+i/trail.length*3,0,7); g.fill(); });
      g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 14; g.fillStyle = C.ink; g.beginPath(); g.arc(x,ty,6,0,7); g.fill(); g.restore();
      txt(g,'x_i',X0,ty+24,'#75818F',13,'center',false,MONO); if (seg !== SEG[0] && s >= 2) txt(g,'x_f',x,ty+24,C.ink,13,'center',false,MONO);
      // bars
      const bx = w*.14, bw = (XT-X0)*.6/((XT-X0)+(XT-XE)), by1 = h*.68, by2 = h*.78;
      txt(g,'distance',bx-10,by1+4,C.red,11,'right',false,MONO); txt(g,'|Δx|',bx-10,by2+4,C.ink,11,'right',false,MONO);
      g.save(); g.shadowColor = C.red; g.shadowBlur = 8; g.fillStyle = C.red; g.fillRect(bx,by1-4,walked*bw*1.0,8); g.restore();
      g.fillStyle = C.ink; g.fillRect(bx,by2-4,Math.abs(disp)*bw,8);
      // quiet formula
      txt(g,'Δx = x_f − x_i',w-26,h*.73,'#687483',15,'right',false,MONO);
      txt(g,'distance = sum of |every piece|',w-26,h*.73+22,'#4D5967',11,'right',false,MONO);
      g.globalAlpha = 1;
      const stageIdx = SEG.filter(x => x.k === 'stop').indexOf(seg);
      frame(g, w, h, 'distance vs displacement', stageIdx >= 0 ? `0${stageIdx+1} / 03` : '', t/TOTAL, 't = ' + t.toFixed(2) + ' s');
      if (seg.k === 'stop') { g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, 34); g.globalAlpha = 1; }
    };
  };

  /* constant acceleration: a cart slows down, stops, comes back; x–t, v–t, a–t draw themselves */
  Anim.constantAcceleration = function(cv, o){
    // v0 = +10 m/s forward, a = −5 m/s² backward: every second v changes by −5 m/s
    const V0 = 10, A = -5, TT = 4, XMAX = 10;
    const CAP = [
      'Start: v = +10 m/s forward, but a = −5 m/s² points backward',
      'After 1 s: v = 10 − 5 = 5 m/s. The acceleration took away 5 m/s, so it slows down',
      'After 2 s: v = 5 − 5 = 0. It stops for an instant, and x is at its largest: 10 m',
      'After 3 s: v = 0 − 5 = −5 m/s. Now it moves backward and speeds up',
      'After 4 s: v = −10 m/s. Back at x = 0 with the same speed as the start, in the opposite direction' ];
    const SEG = []; for (let s = 0; s <= TT; s++){ SEG.push({k:'stop', d:s === 0 ? 2.4 : 2.8, at:s, card:CAP[s]}); if (s < TT) SEG.push({k:'move', d:1.5, from:s, to:s+1}); }
    SEG.push({k:'fade', d:.6, at:TT});
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    const X = t => V0*t + .5*A*t*t, V = t => V0 + A*t, f1 = n => (Math.abs(n) < .005 ? 0 : n).toFixed(1);
    const sgn = n => n > .005 ? '+' + f1(n) : f1(n);
    return function draw(T){
      const [g,w,h] = fit(cv); const t0 = T % TOTAL, narrow = w < 560;
      let acc = 0, seg = SEG[0], u = 0;
      for (const S of SEG){ if (t0 < acc + S.d){ seg = S; u = (t0-acc)/S.d; break; } acc += S.d; }
      const t = seg.k === 'move' ? seg.from + (seg.to-seg.from)*u : seg.at, alpha = seg.k === 'fade' ? 1-u : 1, v = V(t);
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h); g.globalAlpha = alpha;

      // ---- track with metre ticks and a mark at every whole second ----
      const L = w*.14, R = w*.9, ty = narrow ? 128 : 120, PXm = m => L + (R-L)*m/XMAX, cx = PXm(X(t));
      g.strokeStyle = '#252D38'; g.lineWidth = 1; g.beginPath(); g.moveTo(w*.06,ty+12); g.lineTo(w*.94,ty+12); g.stroke();
      for (let k = 0; k <= 10; k++){ const gx = PXm(k); g.beginPath(); g.moveTo(gx,ty+8); g.lineTo(gx,ty+16); g.stroke();
        if (k % (narrow ? 5 : 2) === 0) txt(g, k + ' m', gx, ty+30, '#687483', 10, 'center', false, MONO); }
      const marks = {}; for (let s = 0; s <= Math.floor(t+1e-6); s++){ const k = X(s).toFixed(2); (marks[k] = marks[k] || []).push(s + ' s'); } // where it was at each second
      Object.entries(marks).forEach(([m, ls]) => { const mx = PXm(+m); g.fillStyle = 'rgba(213,220,228,.4)'; g.beginPath(); g.arc(mx, ty+12, 3.5, 0, 7); g.fill();
        txt(g, ls.join(' · '), mx, ty+44, '#84909E', 10, 'center', true, MONO); });
      g.save(); g.shadowColor = '#D5DCE4'; g.shadowBlur = 12; g.fillStyle = C.ink; g.fillRect(cx-14,ty-4,28,14); g.restore();
      // v arrow: length = speed, labelled with its value
      const vk = Math.min((R-L)*.02, (L - 8)/10), lx = Math.max(70, Math.min(w-70, cx)); // labels stay inside the canvas
      if (Math.abs(v) > .05) arrow(g,cx,ty-14,cx+v*vk,ty-14,C.red,3);
      txt(g,'v = ' + sgn(v) + ' m/s',lx,ty-26,C.red,13,'center',true,MONO);
      const al = 5*vk; arrow(g,cx+al/2,ty-48,cx-al/2,ty-48,C.amber,2.5); txt(g,'a = −5 m/s²',lx,ty-60,C.amber,12,'center',true,MONO);

      // ---- live readout ----
      const ry = ty + 58, cells = [['t', f1(t) + ' s', C.ink], ['x', f1(X(t)) + ' m', C.ink], ['v', sgn(v) + ' m/s', C.red], ['speed', f1(Math.abs(v)) + ' m/s', C.red], ['a', '−5 m/s²', C.amber]];
      const cw = (w*.88)/cells.length, rx0 = w*.06;
      cells.forEach(([k,val,col],i) => { const x = rx0 + i*cw; g.strokeStyle = '#1F2630'; g.strokeRect(x+2, ry, cw-4, narrow ? 40 : 44);
        txt(g, k, x+10, ry+14, '#687483', 10, 'left', false, MONO); txt(g, val, x+10, ry+(narrow ? 33 : 36), col, narrow ? 12 : 17, 'left', true, MONO); });

      // ---- graphs: v–t with a −5 m/s step every second, and x–t ----
      const gy0 = ry + (narrow ? 82 : 92), gh = h - gy0 - 46, gw = w*.4, gx = [w*.07, w*.53];
      const P = [ {lab:'v (m/s)', f:V, lo:-12, hi:12, col:C.red, ticks:[10,5,0,-5,-10]},
                  {lab:'x (m)', f:X, lo:0, hi:11, col:C.ink, ticks:[0,5,10]} ];
      P.forEach((p,i) => {
        const x0 = gx[i] + (narrow ? 22 : 30), W = gw - (narrow ? 22 : 30), PX = s => x0 + W*s/TT, PY = val => gy0 + gh - gh*(val-p.lo)/(p.hi-p.lo);
        g.strokeStyle = '#252D38'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0,gy0); g.lineTo(x0,gy0+gh); g.lineTo(x0+W,gy0+gh); g.stroke();
        p.ticks.forEach(k => { txt(g, k, x0-6, PY(k)+4, '#687483', 10, 'right', false, MONO); if (k === 0 && p.lo < 0){ g.setLineDash([3,4]); g.beginPath(); g.moveTo(x0,PY(0)); g.lineTo(x0+W,PY(0)); g.stroke(); g.setLineDash([]); } });
        for (let s = 1; s <= TT; s++) txt(g, s, PX(s), gy0+gh+14, '#54606F', 10, 'center', false, MONO);
        txt(g, p.lab, x0, gy0-10, p.col, 12, 'left', true, MONO); if (i === 0 && !narrow) txt(g, '· goes down 5 every second', x0+66, gy0-10, C.amber, 11, 'left', false, MONO); txt(g, 't (s)', x0+W, gy0+gh+28, '#54606F', 10, 'right', false, MONO);
        if (t > .01){ g.save(); g.shadowColor = p.col; g.shadowBlur = 8; g.strokeStyle = p.col; g.lineWidth = 2; g.beginPath();
          for (let s = 0; s <= t+1e-9; s += TT/160){ const c = [PX(s),PY(p.f(s))]; s ? g.lineTo(...c) : g.moveTo(...c); } g.stroke(); g.restore(); }
        for (let s = 0; s <= Math.floor(t+1e-6); s++){ g.fillStyle = p.col; g.beginPath(); g.arc(PX(s),PY(p.f(s)),3,0,7); g.fill();
          if (i === 0 && s > 0){ // the "−5" step each second, in amber
            g.strokeStyle = C.amber; g.globalAlpha = alpha*.8; g.setLineDash([2,3]); g.beginPath(); g.moveTo(PX(s-1),PY(V(s-1))); g.lineTo(PX(s),PY(V(s-1))); g.lineTo(PX(s),PY(V(s))); g.stroke(); g.setLineDash([]); g.globalAlpha = alpha;
            txt(g, '−5', PX(s)+4, (PY(V(s-1))+PY(V(s)))/2+4, C.amber, 11, 'left', true, MONO); } }
        g.save(); g.shadowColor = p.col; g.shadowBlur = 10; g.fillStyle = p.col; g.beginPath(); g.arc(PX(t),PY(p.f(t)),4.5,0,7); g.fill(); g.restore();
      });
      g.globalAlpha = 1;
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'constant acceleration', si >= 0 ? `0${si+1} / 0${stops.length}` : '', t0/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, seg.card);
    };
  };

  /* ================= Physics 1 · Vectors (Lecture 2; reused in 2-D motion) ================= */
  const D2R = Math.PI/180, VGREY = '#9DA8B5', VINK = '#D4DBE3';
  const angCCW = (x, y) => { let a = Math.atan2(y, x)/D2R; if (a < 0) a += 360; return a >= 359.995 ? 0 : a; };   // 0 ≤ θ < 360
  const quadOf = (x, y) => x > 1e-9 && y > 1e-9 ? 1 : x < -1e-9 && y > 1e-9 ? 2 : x < -1e-9 && y < -1e-9 ? 3 : x > 1e-9 && y < -1e-9 ? 4 : 0;
  const nf = (n, d=2) => { const v = +(+n).toFixed(d); return String(Math.abs(v) < 1e-12 ? 0 : v).replace('-', '−'); };   // 2.50 → "2.5", −3 → "−3"
  /* the lecture's rule (slide 10): take the calculator's tan⁻¹(y/x), then fix it with the signs of x and y */
  function angleStory(x, y){
    const qd = quadOf(x, y), z = v => Math.abs(v) < 1e-9;
    if (!qd){
      if (z(x) && z(y)) return {th:null, calc:null, txt:'The vector has length 0, so it has no direction.'};
      if (z(x)) return {th: y > 0 ? 90 : 270, calc:null, txt:`On the ${y > 0 ? '+' : '−'}y axis: θ = ${y > 0 ? 90 : 270}°. Here x = 0, so tan⁻¹(y/x) can't be used: read the angle from the drawing.`};
      return {th: x > 0 ? 0 : 180, calc:0, txt: x > 0 ? 'On the +x axis: θ = 0°.' : 'On the −x axis: the calculator gives 0°. Add 180° → θ = 180°.'};
    }
    const c = Math.atan(y/x)/D2R, add = [0, 0, 180, 180, 360][qd], th = c + add, ord = ['', '1st', '2nd', '3rd', '4th'][qd];
    return {th, calc:c, q:qd, txt: `${ord} quadrant (x ${x > 0 ? '&gt;' : '&lt;'} 0, y ${y > 0 ? '&gt;' : '&lt;'} 0): the calculator gives tan⁻¹(y/x) = ${nf(c)}°. `
      + (qd === 1 ? `No change → θ = ${nf(th)}°.` : `Add ${add}° → <b>θ = ${nf(th)}°</b>.`)};
  }
  /* square grid in a box b = [xmin, xmax, ymin, ymax]; returns P(x,y) → pixels, U(px,py) → units, s = pixels per unit */
  function plane(g, w, h, b, o={}){
    const pad = o.pad ?? 28, top = o.top || 0, bot = o.bot || 0;
    const s = Math.min((w - 2*pad)/(b[1] - b[0]), (h - top - bot - 2*pad)/(b[3] - b[2]));
    const ox = (w - (b[1] - b[0])*s)/2, oy = top + (h - top - bot - (b[3] - b[2])*s)/2;
    const P = (x, y) => [ox + (x - b[0])*s, oy + (b[3] - y)*s], U = (px, py) => [b[0] + (px - ox)/s, b[3] - (py - oy)/s];
    const st = o.step || (s < 14 ? 5 : 1);
    g.lineWidth = 1; g.strokeStyle = C.faint; g.beginPath();
    for (let x = Math.ceil(b[0]/st)*st; x <= b[1] + 1e-9; x += st){ const px = P(x, 0)[0]; g.moveTo(px, P(0, b[2])[1]); g.lineTo(px, P(0, b[3])[1]); }
    for (let y = Math.ceil(b[2]/st)*st; y <= b[3] + 1e-9; y += st){ const py = P(0, y)[1]; g.moveTo(P(b[0], 0)[0], py); g.lineTo(P(b[1], 0)[0], py); }
    g.stroke();
    const [x0, y0] = P(0, 0), L = P(b[0], 0)[0], R = P(b[1], 0)[0], T = P(0, b[3])[1], B = P(0, b[2])[1];
    g.strokeStyle = '#54606F'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(L, y0); g.lineTo(R, y0); g.moveTo(x0, B); g.lineTo(x0, T); g.stroke();
    const lab = o.compass ? ['E', 'N', 'W', 'S'] : ['+x', '+y', '', ''];
    txt(g, lab[0], R + 5, y0 + 4, C.muted, 12, 'left', true, MONO); txt(g, lab[1], x0, T - 7, C.muted, 12, 'center', true, MONO);
    if (lab[2]) txt(g, lab[2], L - 5, y0 + 4, C.muted, 12, 'right', true, MONO);
    if (lab[3]) txt(g, lab[3], x0, B + 15, C.muted, 12, 'center', true, MONO);
    return {P, U, s};
  }
  function gvec(g, a, b, col, w=3, glow=0){ g.save(); if (glow){ g.shadowColor = col; g.shadowBlur = glow; } arrow(g, a[0], a[1], b[0], b[1], col, w); g.restore(); }
  function vlab(g, a, b, s, col, side=1, size=14){ // a label beside the middle of a vector
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1])/L*side, ny = (b[0] - a[0])/L*side;
    txt(g, s, (a[0] + b[0])/2 + nx*16, (a[1] + b[1])/2 + ny*16 + 5, col, size, 'center', true); }
  function arcDeg(g, c, r, a0, a1, col, w=1.6){ if (Math.abs(a1 - a0) < .5) return; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(c[0], c[1], r, -a0*D2R, -a1*D2R, a1 > a0); g.stroke(); }
  function compLines(g, pl, X, Y){ // x part along the axis (white), y part up/down (red)
    const O = pl.P(0, 0), Xp = pl.P(X, 0), Tp = pl.P(X, Y);
    [[O, Xp, C.ink], [Xp, Tp, C.red]].forEach(([a, b, col]) => { g.save(); g.shadowColor = col; g.shadowBlur = 6; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.restore(); });
    if (Math.abs(X) > .05) txt(g, 'x = ' + nf(X), (O[0] + Xp[0])/2, O[1] + (Y >= 0 ? 19 : -28), C.ink, 13, 'center', true, MONO);   // −28: above the θ arc
    if (Math.abs(Y) > .05) txt(g, 'y = ' + nf(Y), Xp[0] + (X >= 0 ? 9 : -9), (Xp[1] + Tp[1])/2 + 4, C.red, 13, X >= 0 ? 'left' : 'right', true, MONO);
  }
  function thetaArc(g, pl, a, rad, val){ // θ measured from +x, counter-clockwise (only "θ" by the arc unless val)
    const O = pl.P(0, 0), r = rad || 20; arcDeg(g, O, r, 0, a, VINK);
    const m = (a <= 180 ? a/2 : Math.cos(a*D2R) < 0 ? 45 : 135)*D2R, lr = r + 9;   // past 180°, keep "θ" away from the x label
    txt(g, val ? 'θ = ' + nf(a, 1) + '°' : 'θ', O[0] + Math.cos(m)*lr, O[1] - Math.sin(m)*lr + 5, VINK, 14, Math.abs(Math.cos(m)) < .3 ? 'center' : Math.cos(m) > 0 ? 'left' : 'right', true, MONO);
  }
  const cornerVal = (g, s) => txt(g, s, 26, 52, VINK, 14, 'left', true, MONO);
  function ptLabel(g, w, X, Y, Tp){ // "(x, y)" beside the tip, kept inside the canvas
    const s = `(${nf(X)}, ${nf(Y)})`, wd = measure(g, s, 13, MONO) + 6; let x = Tp[0] + (X >= 0 ? 12 : -12), al = X >= 0 ? 'left' : 'right';
    if (al === 'right' && x - wd < 4){ x = 4; al = 'left'; } else if (al === 'left' && x + wd > w - 4){ x = w - 4; al = 'right'; }
    txt(g, s, x, Tp[1] + (Y >= 0 ? -12 : 22), C.ink, 13, al, true, MONO);
  }
  const findSeg = (SEG, t) => { let acc = 0; for (const S of SEG){ if (t < acc + S.d) return [S, (t - acc)/S.d]; acc += S.d; } return [SEG[SEG.length - 1], 1]; };

  /* quadrantAngle: a vector of length 5 visits the 4 quadrants (the lecture's slide-11 table) */
  Anim.quadrantAngle = function(cv, o){
    const PT = [[3,4], [-3,4], [-3,-4], [3,-4]], ANG = PT.map(([x, y]) => angCCW(x, y));
    const CAP = [ '1st quadrant (3, 4): tan⁻¹(4/3) = 53.13°. It is already measured CCW from +x, so no change',
      '2nd quadrant (−3, 4): the calculator gives tan⁻¹(4/−3) = −53.13°. Add 180° → θ = 126.87°',
      '3rd quadrant (−3, −4): the calculator gives tan⁻¹(−4/−3) = +53.13°. Add 180° → θ = 233.13°',
      '4th quadrant (3, −4): the calculator gives tan⁻¹(−4/3) = −53.13°. Add 360° → θ = 306.87°' ];
    const SEG = []; ANG.forEach((a, i) => { SEG.push({k:'stop', d:4.4, i, card:CAP[i]}); if (i < 3) SEG.push({k:'move', d:1.8, from:a, to:ANG[i+1]}); });
    SEG.push({k:'fade', d:.7, i:3});
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t);
      const a = seg.k === 'move' ? seg.from + (seg.to - seg.from)*ease(u) : ANG[seg.i];
      const X = seg.k === 'move' ? 5*Math.cos(a*D2R) : PT[seg.i][0], Y = seg.k === 'move' ? 5*Math.sin(a*D2R) : PT[seg.i][1];
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const pl = plane(g, w, h, [-6.6, 6.6, -6, 6], {pad:30, top:34}), O = pl.P(0, 0), qd = quadOf(X, Y);
      if (qd){ const sx = qd === 1 || qd === 4 ? 1 : -1, sy = qd <= 2 ? 1 : -1, c2 = pl.P(sx*6.6, sy*6);
        g.fillStyle = 'rgba(213,220,228,.05)'; g.fillRect(Math.min(O[0], c2[0]), Math.min(O[1], c2[1]), Math.abs(c2[0] - O[0]), Math.abs(c2[1] - O[1])); }
      if (qd){ const sx = qd === 1 || qd === 4 ? 1 : -1, sy = qd <= 2 ? 1 : -1, p = pl.P(sx*5.9, sy*5.75);   // only the current quadrant is named
        txt(g, ['', '1st', '2nd', '3rd', '4th'][qd] + ' quadrant', p[0], p[1] + 4, C.ink, 12, sx > 0 ? 'right' : 'left', true, MONO); }
      compLines(g, pl, X, Y); thetaArc(g, pl, a); cornerVal(g, 'θ = ' + nf(a) + '°');
      const Tp = pl.P(X, Y); gvec(g, O, Tp, VGREY, 3.5, 14);
      g.fillStyle = C.ink; g.beginPath(); g.arc(Tp[0], Tp[1], 4, 0, 7); g.fill();
      ptLabel(g, w, X, Y, Tp);
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'angle from +x', si >= 0 ? `0${si + 1} / 04` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, seg.card);
    };
  };

  /* headToTail: the lecture's dog example (slides 31–33), one vector drawn at a time, then the resultant */
  Anim.headToTail = function(cv, o){
    const V = [['A', [0, -3.5]], ['B', [8.2*Math.cos(30*D2R), 8.2*Math.sin(30*D2R)]], ['C', [-15, 0]]], H = [[0, 0]];
    V.forEach(([, d], i) => H.push([H[i][0] + d[0], H[i][1] + d[1]]));
    const CAP = [ 'The dog starts at the origin. Up = north, right = east',
      'A = 3.50 m south → A = (0, −3.50) m',
      'B starts at the head of A: 8.20 m at 30° north of east → (8.2 cos 30°, 8.2 sin 30°) = (7.10, 4.10) m',
      'C starts at the head of B: 15.0 m west → C = (−15.0, 0) m',
      'R goes from the tail of the first vector to the head of the last: R = (0 + 7.10 − 15.0, −3.50 + 4.10 + 0) = (−7.90, 0.60) m',
      '|R| = √(7.90² + 0.60²) ≈ 7.9 m. tan⁻¹(0.60 / −7.90) = −4.3°, add 180° → θ = 175.7° (4.3° north of west)' ];
    const SEG = [{k:'stop', d:3, n:0, card:CAP[0]}];
    for (let i = 0; i < 4; i++){ SEG.push({k:'move', d:i === 3 ? 2 : 1.6, n:i}); SEG.push({k:'stop', d:i >= 2 ? 5.2 : 4, n:i + 1, card:CAP[i + 1]}); }
    SEG.push({k:'stop', d:5.6, n:4, card:CAP[5], ang:true}, {k:'fade', d:.7, n:4, ang:true});
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), mv = seg.k === 'move', grow = mv ? ease(u) : 0, n = seg.n;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const pl = plane(g, w, h, [-9.2, 8.6, -4.6, 2.4], {pad:26, top:30, compass:true}), O = pl.P(0, 0);
      for (let i = 0; i < 3; i++){
        const f = i < n ? 1 : mv && i === n ? grow : 0; if (!f) continue;
        const a = pl.P(...H[i]), b = pl.P(H[i][0] + V[i][1][0]*f, H[i][1] + V[i][1][1]*f), fresh = mv ? i === n : i === n - 1;
        gvec(g, a, b, fresh ? VINK : VGREY, 3, fresh ? 12 : 0);
        if (f === 1) vlab(g, a, b, V[i][0], fresh ? VINK : VGREY, 1, 15);
        if (i === 1){ arcDeg(g, a, Math.max(18, pl.s*1.4), 0, 30, '#727E8D', 1.2); txt(g, '30°', a[0] + Math.max(18, pl.s*1.4) + 4, a[1] - 3, C.muted, 11, 'left', false, MONO); }
      }
      const fR = n >= 4 ? 1 : mv && n === 3 ? grow : 0;
      if (fR){ const b = pl.P(H[3][0]*fR, H[3][1]*fR); gvec(g, O, b, C.red, 3.5, 14); if (fR === 1) vlab(g, O, b, 'R', C.red, -1, 15); }
      if (seg.ang) cornerVal(g, '|R| ≈ 7.9 m · θ = 175.7°');
      g.fillStyle = C.ink; g.beginPath(); g.arc(O[0], O[1], 4, 0, 7); g.fill(); txt(g, 'start', O[0] + 7, O[1] + 16, C.muted, 11, 'left', false, MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'head-to-tail', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, seg.card);
    };
  };

  /* dotAngle: B turns away from A; A·B = AB cos θ goes 12 → 0 → −12 (projection of B on A shown in red) */
  Anim.dotAngle = function(cv, o){
    const A = 4, Bm = 3, ST = [0, 60, 90, 120, 180];
    const CAP = { 0:'θ = 0° (parallel): A·B = AB cos 0° = 4 × 3 × 1 = 12, the largest value',
      60:'θ = 60°: A·B = 4 × 3 × cos 60° = 12 × 0.5 = 6',
      90:'θ = 90° (perpendicular): cos 90° = 0, so A·B = 0',
      120:'θ = 120°: cos 120° = −0.5, so A·B = 12 × (−0.5) = −6. Now it is negative',
      180:'θ = 180° (anti-parallel): cos 180° = −1, so A·B = −12, the smallest value' };
    const SEG = []; ST.forEach((a, i) => { SEG.push({k:'stop', d:4, a, card:CAP[a]}); if (i < ST.length - 1) SEG.push({k:'move', d:1.6, from:a, to:ST[i + 1]}); });
    SEG.push({k:'fade', d:.7, a:180});
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t);
      const th = seg.k === 'move' ? seg.from + (seg.to - seg.from)*ease(u) : seg.a, c = Math.cos(th*D2R), val = A*Bm*c;
      const bx = Bm*c, by = Bm*Math.sin(th*D2R);
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const pl = plane(g, w, h, [-3.8, 4.9, -.6, 3.5], {pad:26, top:20, bot:70}), O = pl.P(0, 0), Bp = pl.P(bx, by), Fp = pl.P(bx, 0);
      g.setLineDash([3, 4]); g.strokeStyle = '#727E8D'; g.lineWidth = 1; g.beginPath(); g.moveTo(...Bp); g.lineTo(...Fp); g.stroke(); g.setLineDash([]);
      if (Math.abs(bx) > .03){ g.save(); g.shadowColor = C.red; g.shadowBlur = 8; g.strokeStyle = C.red; g.lineWidth = 5; g.beginPath(); g.moveTo(O[0], O[1] + 6); g.lineTo(Fp[0], O[1] + 6); g.stroke(); g.restore();
        txt(g, 'B cos θ', (O[0] + Fp[0])/2, O[1] + 36, C.red, 12, 'center', true, MONO); }
      gvec(g, O, pl.P(A, 0), VINK, 3.5); txt(g, 'A = 4', pl.P(A, 0)[0], O[1] + 20, VINK, 13, 'right', true, MONO);
      gvec(g, O, Bp, VGREY, 3.5, 12); txt(g, 'B = 3', Bp[0] + (bx >= 0 ? 8 : -8), Bp[1] - 9, VGREY, 13, bx >= 0 ? 'left' : 'right', true, MONO);
      arcDeg(g, O, Math.max(20, pl.s*.8), 0, th, '#727E8D'); if (th > 4) txt(g, 'θ = ' + Math.round(th) + '°', O[0] + Math.max(20, pl.s*.8)*Math.cos(th/2*D2R) + 6, O[1] - Math.max(20, pl.s*.8)*Math.sin(th/2*D2R) - 4, C.muted, 12, 'left', true, MONO);
      // the value of A·B on a number line from −12 to 12
      const my = h - 40, L = w*.16, R = w*.86, X = v => L + (R - L)*(v + 12)/24;
      g.strokeStyle = '#54606F'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(L, my); g.lineTo(R, my); g.stroke();
      [-12, -6, 0, 6, 12].forEach(k => { g.beginPath(); g.moveTo(X(k), my - 5); g.lineTo(X(k), my + 5); g.stroke(); txt(g, nf(k), X(k), my + 19, '#687483', 11, 'center', false, MONO); });
      txt(g, 'A·B', L - 12, my + 4, C.muted, 13, 'right', true, MONO);
      g.save(); g.shadowColor = val < 0 ? C.red : C.ink; g.shadowBlur = 8; g.fillStyle = val < 0 ? C.red : C.ink; g.fillRect(Math.min(X(0), X(val)), my - 4, Math.abs(X(val) - X(0)), 8);
      g.beginPath(); g.arc(X(val), my, 5.5, 0, 7); g.fill(); g.restore();
      txt(g, nf(val, 1), X(val), my - 12, val < 0 ? C.red : C.ink, 14, 'center', true, MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'dot product', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, seg.card);
    };
  };

  /* vectorComponents: drag the tip (or use r and θ). Shows x = r cos θ, y = r sin θ, r, and the quadrant fix for θ */
  Lab.vectorComponents = function(el, o){
    const PRE = o.presets || [[3, 4], [-3, 4], [-3, -4], [3, -4], [-3.5, -2.5]];
    const q = shell(el, `<div class="choices">${PRE.map((p, i) => `<button class="ghost" type="button" data-p="${i}">(${nf(p[0])}, ${nf(p[1])})</button>`).join('')}</div>
      <canvas width="900" height="470" data-minh="300" style="touch-action:none;cursor:grab"></canvas>
      <div class="ctrls">${slider('r', 'length r', 0, 6, 0.1, 5)}${slider('a', 'angle θ, CCW from +x', 0, 359, 1, 53)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'); let X = PRE[0][0], Y = PRE[0][1], pl = null, drag = false;
    const sync = () => { q('[data-k=r]').value = Math.hypot(X, Y); q('[data-k=a]').value = angCCW(X, Y); };
    function draw(){
      const r = Math.hypot(X, Y), st = angleStory(X, Y);
      q('[data-o=r]').textContent = nf(r); q('[data-o=a]').textContent = st.th === null ? '—' : nf(st.th) + '°';
      const [g, w, h] = fit(cv); g.clearRect(0, 0, w, h);
      pl = plane(g, w, h, [-6.6, 6.6, -6, 6], {pad:30});
      const O = pl.P(0, 0), Tp = pl.P(X, Y);
      compLines(g, pl, X, Y); if (st.th) thetaArc(g, pl, st.th);
      if (r > .01) gvec(g, O, Tp, VGREY, 3.5, 10);
      g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(Tp[0], Tp[1], 8, 0, 7); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.arc(Tp[0], Tp[1], 3.5, 0, 7); g.fill();
      ptLabel(g, w, X, Y, Tp);
      txt(g, 'drag the dot', 10, 18, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>x = r cos θ</b>${nf(X)}</div><div><b>y = r sin θ</b><span style="color:${C.red}">${nf(Y)}</span></div><div><b>r = √(x² + y²)</b>${nf(r)}</div>`
        + `<div><b>calculator tan⁻¹(y/x)</b>${st.calc === null ? '—' : nf(st.calc) + '°'}</div><div><b>θ from +x (CCW)</b>${st.th === null ? '—' : nf(st.th) + '°'}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">ANGLE</span><div>${st.txt}</div>`;
    }
    const at = e => { const b = cv.getBoundingClientRect(); return pl.U(e.clientX - b.left, e.clientY - b.top); };
    const put = e => { const [ux, uy] = at(e); X = Math.max(-6, Math.min(6, Math.round(ux*2)/2)); Y = Math.max(-5.5, Math.min(5.5, Math.round(uy*2)/2)); sync(); draw(); };
    cv.addEventListener('pointerdown', e => { drag = true; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); put(e); });
    cv.addEventListener('pointermove', e => { if (drag) put(e); });
    ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => drag = false));
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { [X, Y] = PRE[b.dataset.p]; sync(); draw(); });
    el.addEventListener('input', e => { const k = e.target.dataset.k; if (k !== 'r' && k !== 'a') return;
      const r = +q('[data-k=r]').value, a = +q('[data-k=a]').value; X = +(r*Math.cos(a*D2R)).toFixed(2); Y = +(r*Math.sin(a*D2R)).toFixed(2); draw(); });
    addEventListener('resize', draw); sync(); draw();
  };

  /* vectorAdd: drag the head of A and the head of the second arrow. Head-to-tail; R = A + B or A − B by components */
  Lab.vectorAdd = function(el, o){
    const PRE = o.presets || [['Slide 25', [2, 2], [2, -4]], ['Slide 26', [-1, 8], [6, -8]], ['B = −A', [4, 3], [-4, -3]]];
    const q = shell(el, `<div class="choices">${PRE.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p[0]}</button>`).join('')}
        <span style="flex:1"></span><button class="ghost on" type="button" data-m="1">A + B</button><button class="ghost" type="button" data-m="-1">A − B</button></div>
      <canvas width="900" height="470" data-minh="320" style="touch-action:none;cursor:grab"></canvas>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'); let A = [...PRE[0][1]], B = [...PRE[0][2]], m = 1, pl = null, drag = null, S = 10, BND = [];
    const head = () => [A[0] + m*B[0], A[1] + m*B[1]], sg = v => v < 0 ? '−' : '+', pn = v => v < 0 ? `(${nf(v)})` : nf(v);
    const zoom = () => { S = Math.min(12, Math.max(5, Math.ceil(Math.max(...A.map(Math.abs), ...head().map(Math.abs)) + 1.5))); BND = [-S - .5, S + .5, -S - .5, S + .5]; };   // fit the grid when a preset or mode is picked (not while dragging)
    zoom();
    function draw(){
      const H = head(), st = angleStory(...H), mag = Math.hypot(...H), op = m > 0 ? '+' : '−';
      const [g, w, h] = fit(cv); g.clearRect(0, 0, w, h); pl = plane(g, w, h, BND, {pad:28, step:1});
      const O = pl.P(0, 0), Ah = pl.P(...A), Hp = pl.P(...H);
      if (m < 0){ const Bp = pl.P(A[0] + B[0], A[1] + B[1]); g.save(); g.globalAlpha = .4; g.setLineDash([5, 5]); arrow(g, Ah[0], Ah[1], Bp[0], Bp[1], VGREY, 2); g.restore(); vlab(g, Ah, Bp, 'B', '#596574', -1, 13); }
      // each label goes on the side of its arrow that is away from the third corner of the triangle
      const away = (a, b, c) => { const dx = b[0] - a[0], dy = b[1] - a[1], mx = (a[0] + b[0])/2, my = (a[1] + b[1])/2; return (-dy*(c[0] - mx) + dx*(c[1] - my)) > 0 ? -1 : 1; };
      gvec(g, O, Ah, VINK, 3); vlab(g, O, Ah, 'A', VINK, away(O, Ah, Hp));
      gvec(g, Ah, Hp, VGREY, 3); vlab(g, Ah, Hp, m > 0 ? 'B' : '−B', VGREY, away(Ah, Hp, O));
      if (mag > 1e-9){ gvec(g, O, Hp, C.red, 3.5, 12); vlab(g, O, Hp, 'R', C.red, away(O, Hp, Ah), 15); }
      [Ah, Hp].forEach(p => { g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], 8, 0, 7); g.stroke(); });
      txt(g, 'drag the dots', 10, 18, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>A</b>(${nf(A[0])}, ${nf(A[1])})</div><div><b>B</b>(${nf(B[0])}, ${nf(B[1])})</div>`
        + `<div><b>R = A ${op} B</b><span style="color:${C.red}">(${nf(A[0])} ${op} ${pn(B[0])}, ${nf(A[1])} ${op} ${pn(B[1])}) = (${nf(H[0])}, ${nf(H[1])})</span></div>`
        + `<div><b>|R|</b>${nf(mag)}</div><div><b>θ</b>${st.th === null ? '—' : nf(st.th) + '°'}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>` + (mag < 1e-9 ? 'R = 0: B is the negative of A, so they cancel: A + (−A) = 0.'
        : `R = ${nf(H[0])} î ${sg(H[1])} ${nf(Math.abs(H[1]))} ĵ, so |R| = √(${pn(H[0])}² + ${pn(H[1])}²) = ${nf(mag)}. ${st.txt}`) + `</div>`;
    }
    const at = e => { const b = cv.getBoundingClientRect(); const [x, y] = pl.U(e.clientX - b.left, e.clientY - b.top);
      return [Math.max(-S, Math.min(S, Math.round(x*2)/2)), Math.max(-S, Math.min(S, Math.round(y*2)/2))]; };
    cv.addEventListener('pointerdown', e => { const b = cv.getBoundingClientRect(), p = [e.clientX - b.left, e.clientY - b.top], d = v => Math.hypot(v[0] - p[0], v[1] - p[1]);
      drag = d(pl.P(...A)) <= d(pl.P(...head())) ? 'A' : 'H'; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); move(e); });
    const move = e => { const p = at(e); if (drag === 'A') A = p; else B = [m*(p[0] - A[0]), m*(p[1] - A[1])]; draw(); };
    cv.addEventListener('pointermove', e => { if (drag) move(e); });
    ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => drag = null));
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { A = [...PRE[b.dataset.p][1]]; B = [...PRE[b.dataset.p][2]]; zoom(); draw(); });
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); zoom(); draw(); });
    addEventListener('resize', draw); draw();
  };

  /* ================= Physics 1 · Motion in two dimensions (Lecture 3) ================= */
  const gridStep = s => [1, 2, 5, 10, 20, 50].find(k => k*s >= 18) || 50;   // grid step (m) so lines are ≥ 18 px apart
  /* projectile: one ball; its x part (white, along the x axis) and its y part (red, along the y axis) share ONE clock.
     Simple numbers: v_xi = 10 m/s, v_yi = 19.6 m/s, g = 9.8 m/s² → top at 2 s (h = 19.6 m), lands at 4 s (R = 40 m). */
  Anim.projectile = function(cv, o){
    const VX = 10, VY = 19.6, G = 9.8, TT = 4, K = .45;   // K: metres of arrow per m/s
    const X = t => VX*t, Y = t => VY*t - .5*G*t*t, VYt = t => VY - G*t;
    const CAP = [
      'Launch: v_i is split into v_{xi} = 10 m/s (white) and v_{yi} = 19.6 m/s (red). Across: a_x = 0. Up/down: a_y = −g = −9.8 m/s²',
      'After 1 s (the same t for x and y): x = 10 × 1 = 10 m and v_x is still 10 m/s, but v_y = 19.6 − 9.8 = 9.8 m/s',
      'The top, t_h = 2 s: v_y = 19.6 − 9.8 × 2 = 0. Only v_x = 10 m/s is left, and y = h = 19.6 m',
      'After 3 s: v_y = 19.6 − 9.8 × 3 = −9.8 m/s, so it goes down. v_x is still 10 m/s, and x = 30 m',
      'Lands at t_R = 2 t_h = 4 s: v_y = −19.6 m/s (the same size as at launch). R = 10 × 4 = 40 m' ];
    const SEG = []; for (let s = 0; s <= TT; s++){ SEG.push({k:'stop', d:s ? 4.8 : 4.4, at:s, card:CAP[s]}); if (s < TT) SEG.push({k:'move', d:1.8, from:s, to:s+1}); }
    SEG.push({k:'fade', d:.7, at:TT});
    const TOTAL = SEG.reduce((a, s) => a + s.d, 0), sgn = n => (n > .05 ? '+' : '') + f1(n);
    return function draw(T){
      const [g, w, h] = fit(cv), t0 = T % TOTAL, [seg, u] = findSeg(SEG, t0), narrow = w < 560;
      const t = seg.k === 'move' ? seg.from + (seg.to - seg.from)*u : seg.at, x = X(t), y = Y(t), vy = VYt(t);
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const rh = narrow ? 44 : 50, pl = plane(g, w, h, [-7, 50, -3.5, 26], {pad:narrow ? 22 : 26, top:30, bot:rh + 40, step:5}), O = pl.P(0, 0);
      // the path so far (grey), with a dot at every whole second
      g.save(); g.strokeStyle = VGREY; g.lineWidth = 2; g.globalAlpha *= .8; g.beginPath();
      for (let s = 0; s <= t + 1e-9; s += TT/200){ const p = pl.P(X(s), Y(s)); s ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); g.restore();
      const done = Math.floor(t + 1e-6);
      for (let s = 1; s <= done && s < TT && s < t - .05; s++){ const p = pl.P(X(s), Y(s)); g.fillStyle = VGREY; g.beginPath(); g.arc(p[0], p[1], 3, 0, 7); g.fill();
        txt(g, s + ' s', p[0], p[1] - 9, C.muted, 10, 'center', false, MONO); }
      // the two "shadows": x part on the x axis (equal steps each second), y part on the y axis (up, stop, down)
      for (let s = 0; s <= done; s++){ const px = pl.P(X(s), 0), py = pl.P(0, Y(s));
        g.fillStyle = C.ink; g.fillRect(px[0] - 1, px[1] - 6, 2, 12); if (s) txt(g, String(X(s)), px[0], px[1] + 17, C.ink, 10, 'center', false, MONO);
        g.fillStyle = C.red; g.fillRect(py[0] - 6, py[1] - 1, 12, 2); }
      if (t >= 2 - 1e-6){ const a = pl.P(0, VY*VY/(2*G)), b = pl.P(X(2), VY*VY/(2*G)); g.setLineDash([3, 4]); g.strokeStyle = 'rgba(231,119,111,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]);
        txt(g, 'h = 19.6 m', a[0] + 6, a[1] - 7, C.red, 11, 'left', true, MONO); }
      if (t >= TT - 1e-6){ const a = pl.P(0, 0), b = pl.P(40, 0), yy = a[1] + 40; g.strokeStyle = C.ink; g.lineWidth = 1; g.beginPath(); g.moveTo(a[0], yy - 4); g.lineTo(a[0], yy + 4); g.moveTo(a[0], yy); g.lineTo(b[0], yy); g.moveTo(b[0], yy - 4); g.lineTo(b[0], yy + 4); g.stroke();
        txt(g, 'R = 40 m', (a[0] + b[0])/2, yy - 4, C.ink, 11, 'center', true, MONO); }
      const B = pl.P(x, y), Sx = pl.P(x, 0), Sy = pl.P(0, y);
      g.setLineDash([2, 4]); g.strokeStyle = '#596574'; g.lineWidth = 1; g.beginPath(); g.moveTo(...B); g.lineTo(...Sx); g.moveTo(...B); g.lineTo(...Sy); g.stroke(); g.setLineDash([]);
      [[Sx, C.ink], [Sy, C.red]].forEach(([p, col]) => { g.save(); g.shadowColor = col; g.shadowBlur = 10; g.fillStyle = col; g.beginPath(); g.arc(p[0], p[1], 5, 0, 7); g.fill(); g.restore(); });
      // velocity arrows on the ball: full v (faint grey), v_x (white), v_y (red)
      const tipX = pl.P(x + VX*K, y), tipY = pl.P(x, y + vy*K), tipV = pl.P(x + VX*K, y + vy*K);
      g.save(); g.globalAlpha *= .45; arrow(g, B[0], B[1], tipV[0], tipV[1], VGREY, 2); g.restore();
      gvec(g, B, tipX, C.ink, 3, 8); txt(g, 'v_x', tipX[0] + 5, tipX[1] + 5, C.ink, 13, 'left', true, MONO);
      if (Math.abs(vy) > .3){ gvec(g, B, tipY, C.red, 3, 10); txt(g, 'v_y', tipY[0] - 6, tipY[1] + (vy > 0 ? 4 : 10), C.red, 13, 'right', true, MONO); }
      else txt(g, 'v_y = 0', B[0], B[1] - 14, C.red, 13, 'center', true, MONO);
      g.save(); g.shadowColor = '#D5DCE4'; g.shadowBlur = 14; g.fillStyle = C.ink; g.beginPath(); g.arc(B[0], B[1], 6.5, 0, 7); g.fill(); g.restore();
      // a = −g: the same at every moment (amber, top right)
      const ga = pl.P(47, 24), gb = pl.P(47, 19); arrow(g, ga[0], ga[1], gb[0], gb[1], C.amber, 2.5); txt(g, 'a = −g', ga[0] - 8, (ga[1] + gb[1])/2 + 4, C.amber, 12, 'right', true, MONO);
      // live readout
      const ry = h - rh - 30, cells = [['t', f1(t) + ' s', C.ink], ['x', f1(x) + ' m', C.ink], ['y', f1(y) + ' m', C.ink], ['v_x', '10.0 m/s', C.ink], ['v_y', sgn(vy) + ' m/s', C.red]];
      const cw = (w - 28)/cells.length;
      cells.forEach(([k, val, col], i) => { const cx = 14 + i*cw; g.strokeStyle = '#1F2630'; g.lineWidth = 1; g.strokeRect(cx + 2, ry, cw - 4, rh);
        txt(g, k, cx + 8, ry + 13, '#687483', 10, 'left', false, MONO); txt(g, narrow ? val.replace(' m/s', '') : val, cx + 8, ry + rh - 9, col, narrow ? 12 : 16, 'left', true, MONO); });
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'projectile', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t0/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, seg.card);
    };
  };

  /* projectile practical: pick v_i, θ_i and a launch height; launch; old paths stay faint (compare 30° and 60°) */
  Lab.projectile = function(el, o){
    const G = 9.8, V0 = o.v ?? 20, A0 = o.a ?? 30, H0 = o.h ?? 0;
    const q = shell(el, `<canvas width="900" height="430" data-minh="280"></canvas><div class="ctrls">
      ${slider('v', 'launch speed v<sub>i</sub>', 5, 30, 1, V0)}${slider('a', 'angle θ<sub>i</sub> above the horizontal', 0, 85, 5, A0)}${slider('h', 'launch height above the ground', 0, 40, 5, H0)}
      <label class="btns"><button class="btn" data-play type="button">▶ Launch</button><button class="ghost" data-clear type="button">Clear old paths</button></label></div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), S = {t:0, run:false, last:0, cur:null, launched:false, old:[]};
    const solve = () => { const v = +q('[data-k=v]').value, a = +q('[data-k=a]').value, H = +q('[data-k=h]').value, vx = v*Math.cos(a*D2R), vy = v*Math.sin(a*D2R), tg = (vy + Math.sqrt(vy*vy + 2*G*H))/G;
      return {v, a, H, vx, vy, th: vy/G, hh: vy*vy/(2*G), tg, xg: vx*tg, R: v*v*Math.sin(2*a*D2R)/G, X: t => vx*t, Y: t => H + vy*t - .5*G*t*t}; };
    function path(g, pl, p, upto, col, wd, dash){ g.save(); g.strokeStyle = col; g.lineWidth = wd; if (dash) g.setLineDash(dash); g.beginPath();
      for (let k = 0; k <= 120; k++){ const s = upto*k/120, P = pl.P(p.X(s), Math.max(0, p.Y(s))); k ? g.lineTo(...P) : g.moveTo(...P); } g.stroke(); g.restore(); }
    function draw(){
      const p = S.cur; q('[data-o=v]').textContent = p.v + ' m/s'; q('[data-o=a]').textContent = p.a + '°'; q('[data-o=h]').textContent = p.H + ' m';
      const all = [p, ...S.old], xm = Math.max(20, ...all.map(r => r.xg))*1.08, ym = Math.max(10, ...all.map(r => r.H + r.hh))*1.12;
      const [g, w, h] = fit(cv); g.clearRect(0, 0, w, h);
      const s0 = Math.min((w - 40)/(xm*1.1), (h - 60)/(ym*1.1)), pl = plane(g, w, h, [-xm*.1, xm, -ym*.1, ym], {pad:20, step:gridStep(s0)});
      if (p.H > 0){ const a = pl.P(-xm*.1, p.H), b = pl.P(0, 0); g.fillStyle = 'rgba(157,168,181,.18)'; g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.strokeStyle = VGREY; g.lineWidth = 1; g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
      S.old.forEach(r => path(g, pl, r, r.tg, 'rgba(157,168,181,.45)', 1.6));
      if (!S.launched) path(g, pl, p, p.tg, '#596574', 1.2, [4, 5]);
      const t = S.launched ? Math.min(S.t, p.tg) : 0;
      if (S.launched && t > 0) path(g, pl, p, t, VINK, 2.4);
      if (S.launched && p.a > 0 && t >= p.th){ const T = pl.P(p.X(p.th), p.Y(p.th)); g.fillStyle = C.red; g.beginPath(); g.arc(T[0], T[1], 4, 0, 7); g.fill(); txt(g, 'v_y = 0', T[0], T[1] - 10, C.red, 11, 'center', true, MONO); }
      const bx = p.X(t), by = p.Y(t), Bp = pl.P(bx, by), vyt = p.vy - G*t, k = Math.min(pl.s*.5, 4), sc = 1/pl.s*k;   // arrows: ~k px per m/s
      gvec(g, Bp, pl.P(bx + p.vx*sc, by), C.ink, 2.5); if (Math.abs(vyt) > .2) gvec(g, Bp, pl.P(bx, by + vyt*sc), C.red, 2.5);
      g.save(); g.shadowColor = '#D5DCE4'; g.shadowBlur = 12; g.fillStyle = C.ink; g.beginPath(); g.arc(Bp[0], Bp[1], 6, 0, 7); g.fill(); g.restore();
      if (S.launched && t >= p.tg){ const L = pl.P(p.xg, 0); txt(g, 'lands at x = ' + f1(p.xg) + ' m', Math.min(L[0], w - 8), L[1] + 18, C.ink, 11, L[0] > w*.7 ? 'right' : 'center', true, MONO); }
      txt(g, 'white = v_x · red = v_y', 10, 18, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>v<sub>xi</sub> = v<sub>i</sub> cos θ<sub>i</sub></b>${f1(p.vx, 2)} m/s</div><div><b>v<sub>yi</sub> = v<sub>i</sub> sin θ<sub>i</sub></b><span style="color:${C.red}">${f1(p.vy, 2)} m/s</span></div>`
        + (p.a > 0 ? `<div><b>t<sub>h</sub> = v<sub>yi</sub>/g</b>${f1(p.th, 2)} s</div><div><b>h = v<sub>yi</sub>²/2g</b>${f1(p.hh, 2)} m above launch</div>` : '')
        + `<div><b>time in the air</b>${f1(p.tg, 2)} s</div><div><b>lands at x</b>${f1(p.xg, 2)} m</div>`;
      let msg;
      if (p.H === 0 && p.a === 0) msg = 'θ<sub>i</sub> = 0 from the ground: v<sub>yi</sub> = 0, so it never takes off. Raise the launch height to see a horizontal projectile.';
      else if (p.H === 0) msg = `<b>Symmetric</b> (lands at the launch level): t<sub>R</sub> = 2t<sub>h</sub> = ${f1(2*p.th, 2)} s and R = v<sub>i</sub>² sin 2θ<sub>i</sub> / g = ${f1(p.R, 2)} m. `
        + (p.a === 45 ? '45° gives the largest range: R<sub>max</sub> = v<sub>i</sub>²/g.' : `${90 - p.a}° gives the same range, because ${p.a}° + ${90 - p.a}° = 90° (slide 20). 45° goes farthest.`);
      else if (p.a === 0) msg = `<b>Horizontal projectile:</b> v<sub>xi</sub> = v<sub>i</sub>, v<sub>yi</sub> = 0, and y is always negative (below the launch point). There is no "up" part, so the h and t<sub>h</sub> rules don't apply. Use Δy = −½gt²: it falls ${p.H} m in ${f1(p.tg, 2)} s.`;
      else msg = `<b>Not symmetric:</b> it lands ${p.H} m below the launch level. R = v<sub>i</sub>² sin 2θ<sub>i</sub> / g = ${f1(p.R, 2)} m only tells where it comes back to the launch level; it really lands at x = ${f1(p.xg, 2)} m. Use Δy = v<sub>yi</sub>t − ½gt² with Δy = −${p.H} m (slide 24).`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
    }
    function step(now){ if (!S.run) return; S.t += Math.min(.05, (now - S.last)/1000)*1.3; S.last = now;
      if (S.t >= S.cur.tg){ S.t = S.cur.tg; S.run = false; q('[data-play]').textContent = '▶ Launch'; } draw(); if (S.run) requestAnimationFrame(step); }
    q('[data-play]').onclick = () => { if (S.launched){ S.old.push(S.cur); if (S.old.length > 5) S.old.shift(); }
      S.cur = solve(); S.launched = true; S.t = 0; S.run = true; S.last = performance.now(); q('[data-play]').textContent = '… flying'; requestAnimationFrame(step); };
    q('[data-clear]').onclick = () => { S.old = []; draw(); };
    el.addEventListener('input', () => { if (S.launched){ S.old.push(S.cur); if (S.old.length > 5) S.old.shift(); }
      S.run = false; S.launched = false; S.cur = solve(); q('[data-play]').textContent = '▶ Launch'; draw(); });
    addEventListener('resize', draw); S.cur = solve(); draw();
  };

  /* ================= Physics 1 · The laws of motion (Lecture 4) ================= */
  const FGREY = '#ABB5C2';
  function block(g, x, y, bw, bh, label, rot=0){ // a box centred at (x, y), optionally turned by rot (radians)
    g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#222934'; g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.6;
    g.beginPath(); g.rect(-bw/2, -bh/2, bw, bh); g.fill(); g.stroke(); g.restore();
    if (label) txt(g, label, x, y + 5, C.ink, bw < 80 ? 12 : 14, 'center', true, MONO);
  }
  function force(g, a, b, col, label, lp, glow=0, alpha=1, w=3){ // an arrow + its label; lp = [x, y, align]
    if (alpha <= .01) return; g.save(); g.globalAlpha *= alpha;
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) >= 3){ if (glow){ g.shadowColor = col; g.shadowBlur = glow; } arrow(g, a[0], a[1], b[0], b[1], col, w); g.shadowBlur = 0; }
    if (label && lp) txt(g, label, lp[0], lp[1], col, 13, lp[2] || 'center', true, MONO);
    g.restore();
  }
  function floorLine(g, x0, x1, y, alpha=1){ g.save(); g.globalAlpha *= alpha; g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
    g.lineWidth = 1; g.strokeStyle = '#313B48'; g.beginPath(); for (let x = x0 + 6; x < x1; x += 14){ g.moveTo(x, y + 2); g.lineTo(x - 8, y + 10); } g.stroke(); g.restore(); }

  /* freeBody: the lecture's free-body-diagram steps (slide 5) on one block, ONE force at a time,
     then the net force and the acceleration it causes (slides 8–10). Simple numbers:
     m = 2 kg, mg = n = 19.6 N, F = 16 N, f = 6 N → ΣF = 10 N → a = 5 m/s². Last: F = f → ΣF = 0 → a = 0 (equilibrium). */
  Anim.freeBody = function(cv, o){
    const W = 19.6, F1 = 16, FR = 6, M = 2;
    const CAP = [
      'Step 1: isolate the body. Draw the 2 kg block on its own (the floor fades away)',
      'Weight: W = mg = 2 × 9.8 = 19.6 N, always straight down',
      'Normal force from the floor: n = 19.6 N up. Up/down: ΣF_y = n − mg = 0, so it does not move up or down',
      'An applied pull: F = 16 N to the right',
      'Friction f = 6 N opposes the motion, so it points to the left',
      'Net force: ΣF_x = F − f = 16 − 6 = 10 N to the right. The up/down forces cancel',
      'Newton\'s 2nd law: a = ΣF / m = 10 / 2 = 5 m/s², in the direction of ΣF',
      'Now F = 6 N = f: ΣF = 6 − 6 = 0, so a = 0. Equilibrium: it keeps the same velocity (Newton\'s 1st law)' ];
    const SEG = [ {k:'stop', d:3.4, i:0}, {k:'grow', d:1.1, f:'W'}, {k:'stop', d:3.6, i:1}, {k:'grow', d:1.1, f:'n'}, {k:'stop', d:4.8, i:2},
      {k:'grow', d:1.1, f:'F'}, {k:'stop', d:3.2, i:3}, {k:'grow', d:1.1, f:'f'}, {k:'stop', d:3.8, i:4}, {k:'grow', d:1.3, f:'net'}, {k:'stop', d:4.8, i:5},
      {k:'grow', d:1.1, f:'a'}, {k:'stop', d:4.6, i:6}, {k:'slide', d:2.2}, {k:'shrink', d:1.4}, {k:'stop', d:5.4, i:7}, {k:'coast', d:1.6}, {k:'fade', d:.7} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0), pos = k => SEG.findIndex(s => s.f === k || s.k === k);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const grown = k => { const i = pos(k); return idx > i ? 1 : idx === i ? ease(u) : 0; };
      const done = k => idx > pos(k), now = k => seg.k === k;
      const Fnow = done('shrink') ? FR : now('shrink') ? F1 - (F1 - FR)*ease(u) : F1, net = Fnow - FR, aNow = net/M;
      const bw = Math.min(w*.2, 120), bh = bw*.68, floorY = h*.58, cx0 = w*.34, d = w*.13;
      let cx = cx0;
      if (done('slide') || now('slide')){ const s = now('slide') ? u : 1; cx += d*s*s; }                 // from rest with constant a: x grows like t²
      if (done('coast') || now('coast')) cx += 2*d/2.2*1.6*(now('coast') ? u : 1);                    // ΣF = 0: the same speed, equal steps
      const cy = floorY - bh/2, top = floorY - bh, K = Math.min(w*.022, (h - 56 - floorY)/W, 12), KA = K*1.6;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const iso = idx === 0 ? Math.min(1, u*1.5) : 1;
      floorLine(g, w*.05, w*.95, floorY, 1 - .7*iso);
      block(g, cx, cy, bw, bh, narrow ? '2 kg' : 'm = 2 kg');
      const glowOf = k => (seg.f === k || (seg.k === 'stop' && SEG[idx - 1] && SEG[idx - 1].f === k)) ? 14 : 0;
      const fadeNet = done('net') ? 1 : now('net') ? ease(u) : 0, dimY = 1 - .7*fadeNet, dimX = 1 - .6*fadeNet;
      const gW = grown('W'), gn = grown('n'), gF = grown('F'), gf = grown('f'), gN = grown('net'), gA = grown('a');
      if (gW) force(g, [cx, floorY], [cx, floorY + W*K*gW], FGREY, gW > .5 ? 'mg = 19.6 N' : '', [cx + 9, floorY + W*K*.7, 'left'], glowOf('W'), dimY);
      if (gn) force(g, [cx, top], [cx, top - W*K*gn], FGREY, gn > .5 ? 'n = 19.6 N' : '', [cx - 9, top - W*K*.62, 'right'], glowOf('n'), dimY);
      if (gF){ const L = Fnow*K*gF; force(g, [cx + bw/2, cy], [cx + bw/2 + L, cy], VINK, gF > .5 ? 'F = ' + Math.round(Fnow) + ' N' : '', [cx + bw/2 + Math.max(L, 66)/2 + 4, cy - 10], glowOf('F'), dimX); }
      if (gf){ const L = FR*K*gf; force(g, [cx - bw/2, floorY - 7], [cx - bw/2 - L, floorY - 7], VINK, gf > .5 ? 'f = 6 N' : '', [cx - bw/2 - L/2, floorY + 19], glowOf('f'), dimX); }
      if (gN){ const L = net*K*gN;
        if (L > 2) force(g, [cx + bw/2, cy + 1], [cx + bw/2 + L, cy + 1], C.ink, 'ΣF = ' + f1(net, 0) + ' N', [cx + bw/2 + 8, cy + 24, 'left'], 16, 1, 4);
        else txt(g, 'ΣF = 0', cx + bw/2 + 8, cy + 22, C.ink, 13, 'left', true, MONO); }
      if (gA){ const L = aNow*KA*gA, y = top - 22;
        if (L > 2) force(g, [cx + 12, y], [cx + 12 + L, y], C.amber, 'a = ' + f1(aNow, 0) + ' m/s²', [cx + 12 + L + 6, y + 5, 'left'], 12, 1, 3.5);
        else txt(g, 'a = 0', cx + 12, y + 5, C.amber, 13, 'left', true, MONO); }
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'free-body diagram', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* elevator: the normal force n from the floor (= the scale reading) vs the weight mg, in a lift going up (slide 14).
     m = 10 kg → mg = 98 N; a = 2 m/s² while it speeds up and while it slows down. The lift moves on the left;
     the free-body diagram on the right changes only at the stops. */
  Anim.elevator = function(cv, o){
    const M = 10, G = 9.8, A = 2, WT = M*G, T1 = .3, T2 = .7, V = 1/(T1/2 + (T2 - T1) + (1 - T2)/2);
    const P = tau => tau <= 0 ? 0 : tau >= 1 ? 1 : tau < T1 ? V*tau*tau/(2*T1) : tau < T2 ? V*T1/2 + V*(tau - T1)
      : V*T1/2 + V*(T2 - T1) + V*(tau - T2) - V*(tau - T2)*(tau - T2)/(2*(1 - T2));
    const phase = tau => tau <= 0 ? 'rest' : tau >= 1 ? 'top' : tau < T1 ? 'up' : tau < T2 ? 'const' : 'dec';
    const N = {rest: WT, up: M*(G + A), const: WT, dec: M*(G - A), top: WT}, AY = {rest: 0, up: A, const: 0, dec: -A, top: 0};
    const CAP = {
      rest: 'At rest: a = 0, so n = mg = 10 × 9.8 = 98 N (Newton\'s 1st law). The scale reads n',
      up: 'Speeding up going up: a = 2 m/s² up. n − mg = ma → n = 98 + 10 × 2 = 118 N, more than mg',
      const: 'Constant speed: a = 0 again, so n = mg = 98 N, the same as at rest',
      dec: 'Slowing down going up: a = 2 m/s² down. mg − n = ma → n = 98 − 10 × 2 = 78 N, less than mg',
      top: 'Stopped at the top: a = 0, so n = mg = 98 N again' };
    const SEG = [ {k:'stop', d:4.4, tau:0}, {k:'move', d:1.4, from:0, to:.16}, {k:'stop', d:5.2, tau:.16}, {k:'move', d:2.2, from:.16, to:.5},
      {k:'stop', d:4.4, tau:.5}, {k:'move', d:1.8, from:.5, to:.84}, {k:'stop', d:5.2, tau:.84}, {k:'move', d:1.4, from:.84, to:1}, {k:'stop', d:3.2, tau:1}, {k:'fade', d:.7, tau:1} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const tau = seg.k === 'move' ? seg.from + (seg.to - seg.from)*u : seg.tau, ph = phase(tau), n = N[ph], ay = AY[ph];
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      // the shaft and the lift (left)
      const sw = Math.min(w*.24, 150), sx = narrow ? 22 : w*.1, sTop = 40, sBot = h - 26, ch = Math.min(h*.36, 140), y = sBot - ch - P(tau)*(sBot - ch - sTop);
      g.strokeStyle = '#313B48'; g.lineWidth = 1.2; g.strokeRect(sx - 6, sTop - 6, sw + 12, sBot - sTop + 12);
      g.strokeStyle = '#596574'; g.lineWidth = 1; g.beginPath(); g.moveTo(sx + sw/2, sTop - 6); g.lineTo(sx + sw/2, y); g.stroke();
      g.fillStyle = '#1A2028'; g.fillRect(sx, y, sw, ch); g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.6; g.strokeRect(sx, y, sw, ch);
      g.fillStyle = '#596574'; g.fillRect(sx + sw*.2, y + ch - 12, sw*.6, 6);                                 // the scale on the floor
      block(g, sx + sw/2, y + ch - 12 - ch*.16, sw*.36, ch*.32, narrow ? '' : '10 kg');
      // the free-body diagram of the 10 kg body (right)
      const bx = narrow ? sx + sw + (w - sx - sw)*.42 : w*.56, by = h*.5, bs = Math.min(w*.11, 60), K = (by - bs/2 - 50)/125;
      block(g, bx, by, bs, bs, 'm');
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = 'rgba(171,181,194,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx - 16, by - bs/2 - WT*K); g.lineTo(bx + 16, by - bs/2 - WT*K); g.stroke(); g.restore();
      const glow = seg.k === 'stop' ? 14 : 0;
      force(g, [bx, by - bs/2], [bx, by - bs/2 - n*K], C.ink, 'n = ' + f1(n, 0) + ' N', [bx + 10, by - bs/2 - n*K + 12, 'left'], glow);
      force(g, [bx, by + bs/2], [bx, by + bs/2 + WT*K], FGREY, 'mg = 98 N', [bx + 10, by + bs/2 + WT*K*.6, 'left']);
      const ax = bx - bs/2 - 30;
      if (ay){ const L = 46*Math.sign(ay); force(g, [ax, by + L/2], [ax, by - L/2], C.amber, narrow ? 'a' : 'a = 2 m/s²', [ax - 9, by + 5, 'right'], 12, 1, 3.5); }
      else txt(g, 'a = 0', ax + 6, by + 5, C.amber, 13, 'right', true, MONO);
      if (!narrow){ const cmp = n > WT + .1 ? 'n > mg' : n < WT - .1 ? 'n < mg' : 'n = mg'; txt(g, cmp, w*.86, by + 5, C.ink, 18, 'center', true, MONO);
        txt(g, 'scale reads n', w*.86, by - 22, C.muted, 11, 'center', false, MONO); }
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'n vs mg' : 'normal force in a lift', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[ph]);
    };
  };

  /* pulley: two bodies on one string (slides 22–25). m₁ = 4 kg on a smooth table, m₂ = 1 kg hanging.
     One free-body diagram at a time, one equation each, add them (T cancels), then they move together:
     a = m₂g/(m₁ + m₂) = 9.8/5 = 1.96 m/s², T = m₁a = 7.84 N. */
  Anim.pulley = function(cv, o){
    const M1 = 4, M2 = 1, G = 9.8, A = M2*G/(M1 + M2), TN = M1*A;
    const CAP = [
      'One string: the same tension T pulls both blocks, and they have the same a (slide 22). The table is smooth: no friction',
      'Block 1 (4 kg): n and m_1 g cancel. Only T pulls it along: T = m_1 a … (1)',
      'Block 2 (1 kg): + is the way it moves, down: m_2 g − T = m_2 a … (2)',
      'Add (1) + (2): T cancels → m_2 g = (m_1 + m_2) a → a = 9.8 / 5 = 1.96 m/s²',
      'Put a back in (1): T = m_1 a = 4 × 1.96 = 7.84 N. T is less than m_2 g = 9.8 N, so block 2 goes down' ];
    const SEG = [ {k:'stop', d:4.6, i:0}, {k:'grow', d:1.2, f:1}, {k:'stop', d:4.6, i:1}, {k:'grow', d:1.2, f:2}, {k:'stop', d:4.8, i:2},
      {k:'grow', d:1.1, f:3}, {k:'stop', d:5.2, i:3}, {k:'move', d:2.2}, {k:'stop', d:5.2, i:4}, {k:'fade', d:.7} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0), pos = f => SEG.findIndex(s => s.f === f || s.k === f);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const grown = f => { const i = pos(f); return idx > i ? 1 : idx === i ? ease(u) : 0; };
      const mv = idx > pos('move') ? 1 : seg.k === 'move' ? u*u : 0;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const tY = h*.4, tx0 = w*.04, tx1 = w*.66, r = Math.min(16, w*.03), b1w = Math.min(w*.2, 110), b1h = b1w*.6, b2s = Math.min(w*.11, 54), D = Math.min(w*.14, h*.13);
      const sY = tY - b1h/2, px = tx1 + r*.6, py = sY + r, hx = px + r;
      const b1x = tx0 + w*.12 + b1w/2 + D*mv, b2y = py + h*.06 + b2s/2 + D*mv;
      floorLine(g, tx0, tx1, tY);
      g.strokeStyle = C.soft; g.lineWidth = 2; g.beginPath(); g.moveTo(tx1 - 2, tY); g.lineTo(px, py); g.stroke();   // pulley bracket on the table edge
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(b1x + b1w/2, sY); g.lineTo(px, sY); g.arc(px, py, r, -Math.PI/2, 0); g.lineTo(hx, b2y - b2s/2); g.stroke();
      g.beginPath(); g.arc(px, py, r, 0, 7); g.stroke(); g.fillStyle = '#9DA8B5'; g.beginPath(); g.arc(px, py, 2.5, 0, 7); g.fill();
      block(g, b1x, tY - b1h/2, b1w, b1h, narrow ? '4 kg' : 'm₁ = 4 kg');
      block(g, hx, b2y, b2s, b2s, '1 kg');
      const K = Math.min(h*.2, 80)/G, g1 = grown(1), g2 = grown(2), g3 = grown(3), glowOf = f => seg.f === f || (seg.k === 'stop' && SEG[idx - 1] && SEG[idx - 1].f === f) ? 14 : 0;
      if (g1){ const c = b1x, Lv = 30*g1;
        force(g, [c - 14, tY - b1h], [c - 14, tY - b1h - Lv], FGREY, g1 > .5 ? 'n' : '', [c - 22, tY - b1h - Lv + 10, 'right'], 0, .6, 2);
        force(g, [c - 14, tY], [c - 14, tY + Lv], FGREY, g1 > .5 ? 'm_1 g' : '', [c - 22, tY + Lv, 'right'], 0, .6, 2);
        force(g, [b1x + b1w/2, sY - 9], [b1x + b1w/2 + TN*K*g1, sY - 9], C.ink, g1 > .5 ? 'T' : '', [b1x + b1w/2 + TN*K*g1/2, sY - 17], glowOf(1)); }
      if (g2){ const x = hx + b2s/2 + 12;
        force(g, [x, b2y - b2s/2], [x, b2y - b2s/2 - TN*K*g2], C.ink, g2 > .5 ? 'T' : '', [x + 8, b2y - b2s/2 - TN*K*g2*.5 + 5, 'left'], glowOf(2));
        force(g, [hx, b2y + b2s/2], [hx, b2y + b2s/2 + M2*G*K*g2], FGREY, g2 > .5 ? 'm_2 g' : '', [hx + 9, b2y + b2s/2 + M2*G*K*g2*.7, 'left'], glowOf(2)); }
      if (g3){ const L = A*K*3.2*g3;
        force(g, [b1x + 6, tY - b1h - 26], [b1x + 6 + L, tY - b1h - 26], C.amber, 'a', [b1x + 6 + L + 6, tY - b1h - 21, 'left'], 12, 1, 3);
        const x = hx - b2s/2 - 14; force(g, [x, b2y - 10], [x, b2y - 10 + L], C.amber, 'a', [x - 7, b2y - 10 + L*.5 + 5, 'right'], 12, 1, 3); }
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'two bodies, one string', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* netForce practical: two horizontal forces on one block → ΣF, a = ΣF/m. "Let go" runs 2.5 s; the camera follows
     the block, so the floor marks show the speed (they stand still when v = 0, move evenly when a = 0). */
  Lab.netForce = function(el, o){
    const q = shell(el, `<canvas width="900" height="340" data-minh="240"></canvas><div class="ctrls">
      ${slider('f1', 'F<sub>1</sub> to the right', 0, 20, 1, o.F1 ?? 10)}${slider('f2', 'F<sub>2</sub> to the left', 0, 20, 1, o.F2 ?? 4)}
      ${slider('m', 'mass m', 1, 10, 1, o.m ?? 2)}${slider('v', 'starting velocity v<sub>i</sub>', 0, 5, 1, o.v ?? 0)}
      <label class="btns"><button class="btn" data-play type="button">▶ Let go</button></label></div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), S = {t:0, run:false, last:0};
    const val = () => { const F1 = +q('[data-k=f1]').value, F2 = +q('[data-k=f2]').value, m = +q('[data-k=m]').value, vi = +q('[data-k=v]').value, net = F1 - F2; return {F1, F2, m, vi, net, a: net/m}; };
    function draw(){
      const p = val(); q('[data-o=f1]').textContent = p.F1 + ' N'; q('[data-o=f2]').textContent = p.F2 + ' N'; q('[data-o=m]').textContent = p.m + ' kg'; q('[data-o=v]').textContent = p.vi + ' m/s';
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const t = S.t, v = p.vi + p.a*t, xm = p.vi*t + .5*p.a*t*t, PX = 26;                                    // 26 px per metre of floor
      const floorY = h*.62, bw = Math.min(w*.16, 90), bh = bw*.7, cx = w/2, cy = floorY - bh/2, K = Math.min((w/2 - bw/2 - 24)/20, 9);
      g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, floorY); g.lineTo(w - 10, floorY); g.stroke();
      g.strokeStyle = '#313B48'; g.lineWidth = 1; const off = ((xm*PX) % PX + PX) % PX;
      g.beginPath(); for (let x = -off; x < w; x += PX){ g.moveTo(x, floorY + 2); g.lineTo(x - 8, floorY + 10); } g.stroke();
      block(g, cx, cy, bw, bh, p.m + ' kg');
      if (p.F1) force(g, [cx + bw/2, cy], [cx + bw/2 + p.F1*K, cy], VINK, 'F₁ = ' + p.F1 + ' N', [cx + bw/2 + 5, cy - 11, 'left']);
      if (p.F2) force(g, [cx - bw/2, cy], [cx - bw/2 - p.F2*K, cy], VINK, 'F₂ = ' + p.F2 + ' N', [cx - bw/2 - 5, cy - 11, 'right']);
      const ny = floorY + 30;
      if (p.net) force(g, [cx, ny], [cx + p.net*K, ny], C.ink, 'ΣF = ' + p.net + ' N', [cx + p.net*K/2, ny + 22], 14, 1, 4);
      else txt(g, 'ΣF = 0', cx, ny + 8, C.ink, 14, 'center', true, MONO);
      const ay = floorY - bh - 22, KA = Math.min(K*3, 14);
      if (p.a) force(g, [cx, ay], [cx + p.a*KA, ay], C.amber, 'a = ' + f1(p.a, 2).replace(/\.?0+$/, '') + ' m/s²', [cx + p.a*KA/2, ay - 10], 12, 1, 3.5);
      else txt(g, 'a = 0', cx, ay + 4, C.amber, 14, 'center', true, MONO);
      txt(g, 't = ' + f1(t, 1) + ' s   v = ' + f1(v, 1) + ' m/s', 12, 20, C.muted, 12, 'left', false, MONO);
      const dir = p.net > 0 ? 'to the right' : 'to the left', an = f1(Math.abs(p.a), 2).replace(/\.?0+$/, '');
      q('.readout').innerHTML = `<div><b>ΣF = F<sub>1</sub> − F<sub>2</sub></b>${p.F1} − ${p.F2} = ${p.net} N</div><div><b>a = ΣF / m</b><span style="color:${C.amber}">${p.net} / ${p.m} = ${f1(p.a, 2)} m/s²</span></div><div><b>v = v<sub>i</sub> + at</b>${f1(v, 2)} m/s</div>`;
      let msg;
      if (!p.net) msg = `<b>Equilibrium</b> (Newton's 1st law): ΣF = 0, so a = 0. ` + (p.vi ? `It keeps moving at ${p.vi} m/s: same speed, same direction.` : 'At rest, it stays at rest.');
      else msg = `<b>Not in equilibrium</b> (Newton's 2nd law): ΣF = ${Math.abs(p.net)} N ${dir}, so a = ${Math.abs(p.net)} / ${p.m} = ${an} m/s² ${dir}, toward the larger force.`
        + (p.vi && p.net < 0 ? ' It starts moving to the right, but a points left: its speed gets smaller, it stops, then it moves to the left.' : '');
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
    }
    function step(now){ if (!S.run) return; S.t += Math.min(.05, (now - S.last)/1000); S.last = now;
      if (S.t >= 2.5){ S.t = 2.5; S.run = false; q('[data-play]').textContent = '↺ Again'; } draw(); if (S.run) requestAnimationFrame(step); }
    q('[data-play]').onclick = () => { S.t = 0; S.run = true; S.last = performance.now(); q('[data-play]').textContent = '… moving'; requestAnimationFrame(step); };
    el.addEventListener('input', () => { S.run = false; S.t = 0; q('[data-play]').textContent = '▶ Let go'; draw(); });
    addEventListener('resize', draw); draw();
  };

  /* incline practical (slide 20): a block on a ramp. mg splits into mg sinθ (along, white) and mg cosθ (into the ramp, red);
     n = mg cosθ, f = μn, a = g sinθ − μg cosθ. The mass cancels. If friction can hold it, it stays (a = 0). */
  Lab.incline = function(el, o){
    const G = 9.8;
    const q = shell(el, `<canvas width="900" height="420" data-minh="290"></canvas><div class="ctrls">
      ${slider('a', 'angle θ', 5, 60, 1, o.th ?? 30)}${slider('u', 'friction μ (0 = smooth)', 0, .8, .05, o.mu ?? .2)}${slider('m', 'mass m', 1, 5, 1, o.m ?? 2)}
      <label class="btns"><button class="btn" data-play type="button">▶ Release</button></label></div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), S = {t:0, run:false, last:0};
    const val = () => { const th = +q('[data-k=a]').value, mu = +q('[data-k=u]').value, m = +q('[data-k=m]').value, s = Math.sin(th*D2R), c = Math.cos(th*D2R);
      const along = m*G*s, n = m*G*c, f = mu*n, slides = along > f + 1e-9; return {th, mu, m, s, c, along, n, f, slides, a: slides ? G*(s - mu*c) : 0}; };
    function draw(){
      const p = val(); q('[data-o=a]').textContent = p.th + '°'; q('[data-o=u]').textContent = p.mu.toFixed(2); q('[data-o=m]').textContent = p.m + ' kg';
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, x0 = narrow ? 16 : w*.08, yB = h - 34, L = Math.min((w*(narrow ? .9 : .62))/p.c, (h - 90)/p.s), top = [x0, yB - L*p.s], bot = [x0 + L*p.c, yB];
      const d = [p.c, p.s], nh = [p.s, -p.c];                                                              // down the slope · out of the slope
      g.fillStyle = 'rgba(49,59,72,.35)'; g.beginPath(); g.moveTo(...top); g.lineTo(...bot); g.lineTo(x0, yB); g.closePath(); g.fill();
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(...top); g.lineTo(...bot); g.stroke(); g.strokeStyle = '#596574'; g.beginPath(); g.moveTo(...bot); g.lineTo(x0, yB); g.lineTo(...top); g.stroke();
      arcDeg(g, bot, 34, 180 - p.th, 180, VINK, 1.4); txt(g, 'θ', bot[0] - 46, bot[1] - 8, VINK, 13, 'center', true, MONO);
      const bw = Math.min(w*.13, 70), bh = bw*.62, sm = 4, Lm = L/sm;                                       // the ramp is 4 m long
      const s0 = L*.3, sNow = Math.min(L - bw*.8, s0 + .5*p.a*S.t*S.t*Lm), foot = [top[0] + d[0]*sNow, top[1] + d[1]*sNow], C0 = [foot[0] + nh[0]*bh/2, foot[1] + nh[1]*bh/2];
      block(g, C0[0], C0[1], bw, bh, '', p.th*D2R);
      const K = Math.min(h*.3, 115)/(p.m*G), at = (v, k) => [C0[0] + v[0]*k, C0[1] + v[1]*k];
      const mg = p.m*G*K, ga = p.along*K, gc = p.n*K;
      g.save(); g.setLineDash([4, 3]); force(g, C0, at(d, ga), C.ink, 'mg sinθ', [...at(d, ga + 10), 'left'], 0, .9, 2); force(g, C0, at([-nh[0], -nh[1]], gc), C.red, 'mg cosθ', [at([-nh[0], -nh[1]], gc)[0] - 6, at([-nh[0], -nh[1]], gc)[1] + 14, 'right'], 0, .9, 2); g.restore();
      force(g, C0, [C0[0], C0[1] + mg], FGREY, 'mg', [C0[0] + 7, C0[1] + mg + 12, 'left'], 0, 1, 2.5);
      force(g, C0, at(nh, gc), VINK, 'n', [...at(nh, gc + 12), 'center'], 8);
      if (p.f > 1e-6){ const fe = p.slides ? p.f : p.along, a0 = [foot[0] - d[0]*bw*.1, foot[1] - d[1]*bw*.1];
        force(g, a0, [a0[0] - d[0]*fe*K, a0[1] - d[1]*fe*K], VINK, 'f', [a0[0] - d[0]*fe*K - 8, a0[1] - d[1]*fe*K + 4, 'right'], 8); }
      if (p.a > 1e-6){ const st = [C0[0] + nh[0]*(bh/2 + 22) + d[0]*14, C0[1] + nh[1]*(bh/2 + 22) + d[1]*14], L2 = 16 + p.a*Math.min(8, w*.016);   // longer for a bigger a
        force(g, st, [st[0] + d[0]*L2, st[1] + d[1]*L2], C.amber, 'a', [st[0] + d[0]*L2 + nh[0]*14, st[1] + d[1]*L2 + nh[1]*14 + 4], 12, 1, 3.5); }
      const a2 = f1(p.a, 2);
      q('.readout').innerHTML = `<div><b>n = mg cos θ</b>${f1(p.n, 2)} N</div><div><b>mg sin θ</b>${f1(p.along, 2)} N</div><div><b>${p.slides ? 'f = μ n' : 'largest f = μ n'}</b>${f1(p.f, 2)} N</div>`
        + `<div><b>a = g sin θ − μ g cos θ</b><span style="color:${C.amber}">${p.slides ? a2 : '0 (it stays)'} m/s²</span></div>`;
      let msg;
      if (!p.slides) msg = `mg sin θ = ${f1(p.along, 2)} N is not bigger than μ mg cos θ = ${f1(p.f, 2)} N: friction is enough to hold the block, so it does not slide (a = 0, equilibrium). Make the ramp steeper or μ smaller.`;
      else if (p.mu === 0) msg = `<b>Smooth</b> (no friction): mg sin θ = ma → a = g sin θ = 9.8 × sin ${p.th}° = ${a2} m/s². The mass cancels: change m, a stays the same.`;
      else msg = `<b>Rough:</b> mg sin θ − μ mg cos θ = ma → a = g(sin θ − μ cos θ) = 9.8(${f1(p.s, 3)} − ${p.mu.toFixed(2)} × ${f1(p.c, 3)}) = ${a2} m/s². The mass cancels: change m, the forces change but a does not.`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
      return sNow >= L - bw*.8 - .5;
    }
    function step(now){ if (!S.run) return; S.t += Math.min(.05, (now - S.last)/1000)*.8; S.last = now;
      const end = draw(); if (end || S.t > 8){ S.run = false; q('[data-play]').textContent = '↺ Again'; } if (S.run) requestAnimationFrame(step); }
    q('[data-play]').onclick = () => { S.t = 0; S.run = true; S.last = performance.now(); q('[data-play]').textContent = '… sliding'; requestAnimationFrame(step); };
    el.addEventListener('input', () => { S.run = false; S.t = 0; q('[data-play]').textContent = '▶ Release'; draw(); });
    addEventListener('resize', draw); draw();
  };

  /* ================= Physics 1 · Circular motion (Lecture 5) ================= */
  const cpt = (c, R, deg) => [c[0] + R*Math.cos(deg*D2R), c[1] - R*Math.sin(deg*D2R)];   // point on a circle, deg CCW from +x
  const cdir = deg => [Math.cos(deg*D2R), -Math.sin(deg*D2R)];                               // unit vector on the canvas (y down)
  const along = (p, d, L) => [p[0] + d[0]*L, p[1] + d[1]*L];
  function ring(g, c, R){ g.strokeStyle = '#3E4957'; g.lineWidth = 1.4; g.beginPath(); g.arc(c[0], c[1], R, 0, 7); g.stroke();
    g.fillStyle = '#788492'; g.beginPath(); g.arc(c[0], c[1], 3, 0, 7); g.fill(); }
  function ballAt(g, p, r=7){ g.save(); g.shadowColor = '#D5DCE4'; g.shadowBlur = 14; g.fillStyle = C.ink; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); g.restore(); }
  function tipLabel(g, tip, d, s, col, size=13){ // a label just past an arrow's tip
    txt(g, s, tip[0] + d[0]*13, tip[1] + d[1]*13 + 5, col, size, Math.abs(d[0]) < .35 ? 'center' : d[0] > 0 ? 'left' : 'right', true, MONO); }
  function rightMark(g, p, d1, d2, s=9){ g.strokeStyle = 'rgba(196,205,215,.55)'; g.lineWidth = 1; g.beginPath();
    g.moveTo(p[0] + d1[0]*s, p[1] + d1[1]*s); g.lineTo(p[0] + (d1[0] + d2[0])*s, p[1] + (d1[1] + d2[1])*s); g.lineTo(p[0] + d2[0]*s, p[1] + d2[1]*s); g.stroke(); }

  /* circular: uniform circular motion (slides 3–8). r = 5 m, v = 10 m/s (constant speed), CCW.
     v is tangent; after a quarter turn the speed is the same but v points another way → an acceleration a_c,
     always toward the centre: a_c = v²/r = 20 m/s². Last: the string is cut → no a_c → it goes straight along the tangent. */
  Anim.circular = function(cv, o){
    const RM = 5, V = 10, AC = V*V/RM;
    const CAP = [
      'v is tangent to the circle, at 90° to the radius. Speed = 10 m/s, r = 5 m',
      'A quarter turn later: the speed is still 10 m/s, but v now points left. Its direction changed, so the velocity changed',
      'A changing velocity means an acceleration: a_c points to the centre, at 90° to v. a_c = v²/r = 10²/5 = 20 m/s²',
      'All the way round: the same speed and the same size a_c = 20 m/s², but a_c keeps turning so it always points to the centre',
      'Cut the string: no a_c any more, so the ball goes straight on along the tangent, in the direction v had' ];
    const SEG = [ {k:'stop', d:4.2, th:0, i:0}, {k:'move', d:1.7, from:0, to:90}, {k:'stop', d:4.8, th:90, i:1}, {k:'grow', d:1.1, th:90}, {k:'stop', d:5.4, th:90, i:2},
      {k:'move', d:3.4, from:90, to:270}, {k:'stop', d:5.2, th:270, i:3}, {k:'move', d:1.7, from:270, to:360}, {k:'fly', d:1.5}, {k:'stop', d:4.8, i:4}, {k:'fade', d:.7} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0), iGrow = 3, iFly = 8;
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const th = seg.k === 'move' ? seg.from + (seg.to - seg.from)*u : idx >= iFly ? 0 : seg.th;
      const fly = idx > iFly ? 1 : idx === iFly ? u : 0, acG = idx >= iFly ? 0 : idx > iGrow ? 1 : idx === iGrow ? ease(u) : 0;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const R = Math.min(w*(narrow ? .28 : .2), (h - 150)/2), c = [w/2, h/2 + 22], KV = R*.06, KA = R*.03;
      ring(g, c, R);
      const A = cpt(c, R, 0), P = fly ? along(A, [0, -1], R*.6*fly) : cpt(c, R, th);
      if (!fly){ g.strokeStyle = '#596574'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(...c); g.lineTo(...P); g.stroke();
        if (idx === 0) txt(g, 'r = 5 m', (c[0] + P[0])/2, c[1] - 8, C.muted, 12, 'center', true, MONO); }
      else { g.save(); g.setLineDash([3, 5]); g.strokeStyle = '#596574'; g.lineWidth = 1; g.beginPath(); g.moveTo(...A); g.lineTo(A[0], A[1] - R*.6 - 6); g.stroke(); g.restore(); }
      if (idx >= 1 && idx < iFly){ g.save(); g.globalAlpha *= .3; gvec(g, A, along(A, [0, -1], V*KV), C.red, 2); g.restore(); }      // the first v, left behind
      if (idx === 6) [90, 180].forEach(d => { const p = cpt(c, R, d); g.save(); g.globalAlpha *= .35; gvec(g, p, along(p, cdir(d + 180), AC*KA), C.amber, 2); g.restore(); });
      const vd = fly ? [0, -1] : cdir(th + 90), vt = along(P, vd, V*KV);
      if (acG){ const ad = cdir(th + 180), at = along(P, ad, AC*KA*acG); gvec(g, P, at, C.amber, 3, 10); if (acG > .5) vlab(g, P, at, 'a_c', C.amber, 1, 13);
        if (idx === 4) rightMark(g, P, vd, ad); }
      gvec(g, P, vt, C.red, 3, 10); tipLabel(g, vt, vd, 'v', C.red);
      ballAt(g, P);
      txt(g, 'speed = 10 m/s', 26, h - 52, C.red, 12, 'left', true, MONO);
      if (acG) txt(g, 'a_c = 20 m/s²', 26, h - 34, C.amber, 12, 'left', true, MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'circular motion' : 'uniform circular motion', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* tangentRadial: non-uniform circular motion (slides 13–16), r = 5 m, CCW.
     Speeds up 2 → 5 m/s in 1 s (a_t = 3 m/s² along v), then a_c = 5²/5 = 5 m/s², then their sum a = √(5² + 3²) = 5.83 m/s².
     Then constant speed (a_t = 0, a = a_c), then slows down 5 → 2 m/s in 1 s (a_t = −3: opposite to v, a_c = 0.8 m/s²). */
  Anim.tangentRadial = function(cv, o){
    const RM = 5, AT = 3, V0 = 2, V1 = 5, ARC = (V1*V1 - V0*V0)/(2*AT)/RM/D2R, THs = 90 - ARC;
    const mv = (s, u) => s.ph === 'up' ? { th: -ARC + (V0*u + .5*AT*u*u)/RM/D2R, v: V0 + AT*u, at: AT }
      : s.ph === 'down' ? { th: THs + (V1*u - .5*AT*u*u)/RM/D2R, v: V1 - AT*u, at: -AT } : { th: s.from + (s.to - s.from)*u, v: V1, at: 0 };
    const CAP = [
      'Start: v = 2 m/s on a circle of r = 5 m. This time the speed will change too',
      'Speeding up: v grows from 2 to 5 m/s in 1 s, so a_t = Δv/Δt = 3/1 = 3 m/s². a_t lies along the tangent, the same way as v',
      'The direction changes too, so there is also a_c = v²/r = 5²/5 = 5 m/s², toward the centre',
      'Total acceleration: a = √(a_c² + a_t²) = √(5² + 3²) = 5.83 m/s². It points inside the circle, but not at the centre',
      'Constant speed for a moment: a_t = 0, so a = a_c = 5 m/s² (uniform circular motion)',
      'Slowing down: v drops from 5 to 2 m/s in 1 s → a_t = (2 − 5)/1 = −3 m/s², opposite to v. Now a_c = 2²/5 = 0.8 m/s²' ];
    const SEG = [ {k:'stop', d:3.8, i:0, show:{}}, {k:'move', d:2.0, ph:'up'}, {k:'stop', d:5.2, i:1, show:{at:1}}, {k:'grow', d:1.0, show:{at:1, ac:'g'}},
      {k:'stop', d:4.8, i:2, show:{at:1, ac:1}}, {k:'grow', d:1.0, show:{at:1, ac:1, sum:'g'}}, {k:'stop', d:5.8, i:3, show:{at:1, ac:1, sum:1}},
      {k:'move', d:1.0, ph:'coast', from:0, to:25}, {k:'stop', d:4.6, i:4, show:{ac:1}, fin:1}, {k:'move', d:.8, ph:'coast', from:25, to:THs},
      {k:'move', d:2.0, ph:'down'}, {k:'stop', d:6.0, i:5, show:{at:1, ac:1, sum:1}, fin:1}, {k:'fade', d:.7, show:{}} ];
    let cur = { th: -ARC, v: V0, at: 0 };
    SEG.forEach(s => { if (s.k === 'move') cur = mv(s, 1); else s.st = cur; });
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const st = seg.k === 'move' ? mv(seg, u) : seg.st, sh = seg.show || {};
      const fade = seg.fin ? Math.min(1, u*seg.d/.6) : 1, f = k => sh[k] === 'g' ? ease(u) : sh[k] ? fade : 0;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const R = Math.min(w*(narrow ? .28 : .22), (h - 160)/2), c = [w/2, h/2 + 26], KV = R*.1, KA = R*.14;
      ring(g, c, R);
      const P = cpt(c, R, st.th), td = cdir(st.th + 90), rd = cdir(st.th + 180), out = cdir(st.th);
      g.strokeStyle = '#3A4452'; g.lineWidth = 1; g.beginPath(); g.moveTo(...c); g.lineTo(...P); g.stroke();
      const ac = st.v*st.v/RM, fa = f('at'), fc = f('ac'), fs = f('sum');
      const vt = along(P, td, st.v*KV); gvec(g, P, vt, C.red, 3, 10); tipLabel(g, vt, td, 'v', C.red);
      const P2 = along(P, out, 14), atv = [td[0]*st.at*KA, td[1]*st.at*KA], acv = [rd[0]*ac*KA, rd[1]*ac*KA];   // a_t drawn just outside v, so both show
      if (fa && st.at){ const e = [P2[0] + atv[0]*fa, P2[1] + atv[1]*fa]; g.save(); g.globalAlpha *= Math.min(1, fa*1.5); gvec(g, P2, e, C.amber, 2.5, 8); g.restore();
        if (fa > .5){ const L = Math.hypot(e[0] - P2[0], e[1] - P2[1]) || 1, side = Math.sign(-(e[1] - P2[1])/L*out[0] + (e[0] - P2[0])/L*out[1]) || 1; vlab(g, P2, e, 'a_t', C.amber, side, 13); } }
      if (fc){ const e = [P[0] + acv[0]*fc, P[1] + acv[1]*fc]; g.save(); g.globalAlpha *= Math.min(1, fc*1.5); gvec(g, P, e, C.amber, 2.5, 8); g.restore();
        if (fc > .5 && ac > 1.5) vlab(g, P, e, 'a_c', C.amber, st.at < 0 ? 1 : -1, 13); else if (fc > .5) tipLabel(g, e, rd, 'a_c', C.amber); }
      if (fs){ const at = sh.at ? atv : [0, 0], tot = [acv[0] + at[0], acv[1] + at[1]], e = [P[0] + tot[0]*fs, P[1] + tot[1]*fs];
        if (sh.at && st.at){ g.save(); g.setLineDash([3, 4]); g.strokeStyle = 'rgba(214,165,92,.5)'; g.lineWidth = 1; g.beginPath();
          g.moveTo(P[0] + acv[0], P[1] + acv[1]); g.lineTo(P[0] + tot[0], P[1] + tot[1]); g.lineTo(P[0] + at[0], P[1] + at[1]); g.stroke(); g.restore(); }
        if (sh.at && st.at){ g.save(); g.globalAlpha *= fs; gvec(g, P, e, C.amber, 4, 14); g.restore(); const L = Math.hypot(...tot) || 1; if (fs > .5) tipLabel(g, e, [tot[0]/L, tot[1]/L], 'a', C.amber, 15); } }
      ballAt(g, P);
      txt(g, 'v = ' + f1(st.v) + ' m/s', 26, h - 70, C.red, 12, 'left', true, MONO);
      if (seg !== SEG[0] && seg.k !== 'fade') txt(g, 'a_t = ' + (st.at > 0 ? '+' : st.at < 0 ? '−' : '') + Math.abs(st.at) + ' m/s²', 26, h - 52, C.amber, 12, 'left', true, MONO);
      if (fc) txt(g, 'a_c = ' + f1(ac) + ' m/s²', 26, h - 34, C.amber, 12, 'left', true, MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'non-uniform' : 'tangential + centripetal', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* circular practical: speed v and radius r → a_c = v²/r (toward the centre), T = 2πr/v, f = 1/T, ω = v/r.
     The caption compares with the previous setting (double v → a_c × 4; double r → a_c ÷ 2). */
  Lab.circular = function(el, o){
    const q = shell(el, `<canvas width="900" height="400" data-minh="280"></canvas><div class="ctrls">
      ${slider('v', 'speed v', 1, 20, 1, o.v ?? 10)}${slider('r', 'radius r', 1, 10, .5, o.r ?? 5)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), body = q('.lab-b'), S = { th: 30, last: performance.now(), prev: null, cur: null };
    const val = () => { const v = +q('[data-k=v]').value, r = +q('[data-k=r]').value; return { v, r, ac: v*v/r, T: 2*Math.PI*r/v, om: v/r }; };
    const n2 = x => f1(x, 2).replace(/\.?0+$/, '');
    function draw(){
      const p = val(); q('[data-o=v]').textContent = p.v + ' m/s'; q('[data-o=r]').textContent = p.r + ' m';
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const Rmax = Math.min(w*.3, (h - 70)/2), R = Rmax*p.r/10, c = [w/2, h/2 + 6], P = cpt(c, R, S.th);
      ring(g, c, R); g.strokeStyle = '#596574'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(...c); g.lineTo(...P); g.stroke();
      const vd = cdir(S.th + 90), ad = cdir(S.th + 180), vt = along(P, vd, p.v*Rmax*.6/20), La = Math.min(p.ac*Rmax*.45/20, Rmax*1.1), at = along(P, ad, La);
      gvec(g, P, at, C.amber, 3, 10); vlab(g, P, at, 'a_c', C.amber, 1, 13);
      gvec(g, P, vt, C.red, 3, 10); tipLabel(g, vt, vd, 'v', C.red); ballAt(g, P, 6);
      txt(g, 'red = v (tangent) · amber = a_c (to the centre)', 10, 18, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>a<sub>c</sub> = v²/r</b><span style="color:${C.amber}">${p.v}²/${p.r} = ${n2(p.ac)} m/s²</span></div><div><b>T = 2πr/v</b>${n2(p.T)} s</div>`
        + `<div><b>f = 1/T</b>${n2(1/p.T)} Hz</div><div><b>ω = v/r</b>${n2(p.om)} rad/s</div>`;
      let msg = `The speed stays ${p.v} m/s all the way round, but v keeps turning, so there is an acceleration: a<sub>c</sub> = ${p.v}²/${p.r} = ${n2(p.ac)} m/s², always toward the centre.`;
      const b = S.prev;
      if (b && (b.v !== p.v || b.r !== p.r)){
        const k = p.ac/b.ac;
        msg += ` <b>Before</b> (v = ${b.v} m/s, r = ${b.r} m): ${n2(b.ac)} m/s². Now ${k >= 1 ? '× ' + n2(k) : '÷ ' + n2(1/k)}.`;
        if (b.r === p.r) msg += ` Only v changed: v × ${n2(p.v/b.v)} → a<sub>c</sub> × ${n2((p.v/b.v)**2)}, because v is squared.`;
        else if (b.v === p.v) msg += ` Only r changed: r × ${n2(p.r/b.r)} → a<sub>c</sub> ÷ ${n2(p.r/b.r)}: a bigger circle turns more gently.`;
      }
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
    }
    el.addEventListener('change', () => { const p = val(); if (S.cur && (S.cur.v !== p.v || S.cur.r !== p.r)) S.prev = S.cur; S.cur = p; draw(); });
    (function loop(now){ const dt = Math.min(.05, (now - S.last)/1000); S.last = now;
      if (!body.hidden && el.isConnected){ const p = val(); S.th = (S.th + Math.max(.25, Math.min(4, p.om*.5))*dt/D2R) % 360; draw(); }
      requestAnimationFrame(loop); })(S.last);
    addEventListener('resize', draw); S.cur = val(); draw();
  };

  /* accelPoint practical (slide 20, page 20): a_c = 5 and a_t = 3 m/s². Pick the direction (CW/CCW), speeding up or
     slowing down, and a point A (r, 0), B (0, −r), C (−r, 0), D (0, r) → the arrows and a = (… î + … ĵ) m/s². */
  Lab.accelPoint = function(el, o){
    const AC = o.ac ?? 5, AT = o.at ?? 3;
    const grp = (k, lab, opts) => `<div class="pick"><span>${lab}</span>` + opts.map(([v, s]) => `<button type="button" class="ghost" data-g="${k}" data-v="${v}">${s}</button>`).join('') + '</div>';
    const q = shell(el, `<canvas width="900" height="420" data-minh="300"></canvas><div class="ctrls">
      ${grp('dir', 'direction of motion', [['ccw', 'anti-clockwise'], ['cw', 'clockwise']])}${grp('sp', 'speed', [['1', 'speeding up'], ['-1', 'slowing down']])}
      ${grp('pt', 'point', [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D']])}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const S = { dir: o.dir || 'cw', sp: String(o.sp ?? 1), pt: o.pt || 'A' }, cv = q('canvas'), PH = { A: 0, B: 270, C: 180, D: 90 };
    const fmt = (x, y) => `${x < 0 ? '−' : ''}${Math.abs(x)}î ${y < 0 ? '−' : '+'} ${Math.abs(y)}ĵ`;
    function draw(){
      el.querySelectorAll('[data-g]').forEach(b => b.classList.toggle('on', S[b.dataset.g] === b.dataset.v));
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, R = Math.min(w*(narrow ? .3 : .24), (h - 90)/2), c = [w/2, h/2 + 6], ph = PH[S.pt], sp = +S.sp, ccw = S.dir === 'ccw';
      g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); g.moveTo(c[0] - R - 30, c[1]); g.lineTo(c[0] + R + 30, c[1]); g.moveTo(c[0], c[1] - R - 30); g.lineTo(c[0], c[1] + R + 30); g.stroke();
      txt(g, '+x', c[0] + R + 34, c[1] + 4, C.muted, 11, 'left', true, MONO); txt(g, '+y', c[0], c[1] - R - 36, C.muted, 11, 'center', true, MONO);
      ring(g, c, R);
      // direction of travel: a curved arrow outside the circle
      const a0 = 20, a1 = 70, rr = R + 16; g.strokeStyle = C.muted; g.lineWidth = 1.4; g.beginPath(); g.arc(c[0], c[1], rr, -a1*D2R, -a0*D2R); g.stroke();
      const tipDeg = ccw ? a1 : a0, tp = cpt(c, rr, tipDeg), hd = cdir(tipDeg + (ccw ? 90 : -90)); arrow(g, tp[0] - hd[0]*8, tp[1] - hd[1]*8, tp[0] + hd[0]*2, tp[1] + hd[1]*2, C.muted, 1.4);
      Object.entries(PH).forEach(([k, d]) => { const p = cpt(c, R, d), off = cdir(d); txt(g, k, p[0] + off[0]*18 + (d === 90 || d === 270 ? 14 : 0), p[1] + off[1]*18 + 5, k === S.pt ? C.ink : '#596574', 13, 'center', true, MONO); });
      const P = cpt(c, R, ph), vd = cdir(ph + (ccw ? 90 : -90)), rd = cdir(ph + 180), K = R*.13;
      const acv = [rd[0]*AC*K, rd[1]*AC*K], atv = [vd[0]*sp*AT*K, vd[1]*sp*AT*K], tot = [acv[0] + atv[0], acv[1] + atv[1]];
      const vt = along(P, vd, R*.55); gvec(g, P, vt, C.red, 2.5, 8); tipLabel(g, vt, vd, 'v', C.red);
      g.save(); g.setLineDash([3, 4]); g.strokeStyle = 'rgba(214,165,92,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(P[0] + acv[0], P[1] + acv[1]); g.lineTo(P[0] + tot[0], P[1] + tot[1]); g.lineTo(P[0] + atv[0], P[1] + atv[1]); g.stroke(); g.restore();
      const P2 = along(P, cdir(ph), 12), eT = [P2[0] + atv[0], P2[1] + atv[1]], eC = [P[0] + acv[0], P[1] + acv[1]], eA = [P[0] + tot[0], P[1] + tot[1]];
      gvec(g, P2, eT, C.amber, 2.5, 6); tipLabel(g, eT, [atv[0]/(AT*K), atv[1]/(AT*K)], 'a_t', C.amber);
      gvec(g, P, eC, C.amber, 2.5, 6); tipLabel(g, eC, rd, 'a_c', C.amber);
      gvec(g, P, eA, C.amber, 4, 12); const L = Math.hypot(...tot); tipLabel(g, eA, [tot[0]/L, tot[1]/L], 'a', C.amber, 15);
      ballAt(g, P, 6);
      // the î ĵ parts (canvas y is down, so flip y); rounding removes −0
      const ax = Math.round((acv[0] + atv[0])/K), ay = Math.round(-(acv[1] + atv[1])/K), cx = Math.round(acv[0]/K), cy = Math.round(-acv[1]/K), tx = Math.round(atv[0]/K), ty = Math.round(-atv[1]/K);
      const part = (x, y) => x ? `${x < 0 ? '−' : '+'}${Math.abs(x)}î` : `${y < 0 ? '−' : '+'}${Math.abs(y)}ĵ`;
      q('.readout').innerHTML = `<div><b>a<sub>c</sub></b><span style="color:${C.amber}">${part(cx, cy)}</span></div><div><b>a<sub>t</sub></b><span style="color:${C.amber}">${part(tx, ty)}</span></div><div><b>a =</b><span style="color:${C.amber}">${fmt(ax, ay)} m/s²</span></div>`;
      const vname = { '0,1': '+y (up)', '0,-1': '−y (down)', '1,0': '+x (right)', '-1,0': '−x (left)' }[Math.round(vd[0]) + ',' + Math.round(-vd[1])];
      const msg = `At ${S.pt}, the centre is ${ { A: 'to the left (−x)', B: 'above (+y)', C: 'to the right (+x)', D: 'below (−y)' }[S.pt] }, so a<sub>c</sub> = ${part(cx, cy)}. Going ${ccw ? 'anti-clockwise' : 'clockwise'}, v points ${vname}. `
        + (sp > 0 ? `Speeding up → a<sub>t</sub> points the same way as v: ${part(tx, ty)}.` : `Slowing down → a<sub>t</sub> points opposite to v: ${part(tx, ty)}.`)
        + ` Together: <b>a = ${fmt(ax, ay)} m/s²</b>, |a| = √(${AC}² + ${AT}²) = ${f1(Math.hypot(AC, AT), 2)} m/s².`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; S[b.dataset.g] = b.dataset.v; draw(); });
    addEventListener('resize', draw); draw();
  };

  /* ================= Physics 1 · Newton's laws in circular motion (Lecture 6, Ch. 6) ================= */
  const lerp = (a, b, u) => [a[0] + (b[0] - a[0])*u, a[1] + (b[1] - a[1])*u];
  function dashLine(g, a, b, col='rgba(196,205,215,.45)', w=1){ g.save(); g.setLineDash([4, 4]); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.restore(); }
  function toCentre(g, x, y, s='to the centre'){ txt(g, '← ' + s, x, y, C.muted, 11, 'left', true, MONO); }

  /* whoPulls: "Fc is not a new kind of force" (slides 10–12, 17, 36–41). Three scenes, one at a time:
     1. a ball on a string (top view): T = mv²/r = 0.5 × 4²/1 = 8 N;
     2. a car on a flat curve (rear view): mg, n (cancel), then friction f toward the centre = mv²/r = 1000 × 14²/25 = 7840 N;
     3. a banked curve, no friction (rear view): mg, n ⟂ road, n cos θ = mg, n sin θ = mv²/r → tan θ = v²/(rg).
     The free-body diagram comes first (real forces only); ΣF (white, thick) toward the centre comes last. */
  Anim.whoPulls = function(cv, o){
    const TH = 20;
    const CAP = [
      'Top view: a 0.5 kg ball on a string goes round at 4 m/s, r = 1 m. Mark the centre first',
      'The only real force toward the centre is the string\'s tension T (n and mg cancel up/down, so they are not in this top view)',
      'ΣF toward the centre = T, so T = mv²/r = 0.5 × 4²/1 = 8 N. Here the centripetal force IS the tension',
      'A 1000 kg car on a flat curve, seen from behind (centre to the left). Up/down: n = mg, they cancel',
      'Static friction from the road on the tyres points toward the centre: it is the only sideways force',
      'ΣF toward the centre = f = mv²/r = 1000 × 14²/25 = 7840 N. Here the centripetal force IS the friction. No friction (ice): the car goes straight on',
      'A banked curve with no friction: mg down, n at 90° to the road, so n leans toward the centre',
      'Split n: n cos θ (up) balances mg; n sin θ points to the centre',
      'ΣF toward the centre = n sin θ = mv²/r, and n cos θ = mg → tan θ = v²/(rg). For θ = 20°, r = 50 m: v = √(50 × 9.8 × tan 20°) = 13.4 m/s' ];
    const SEG = [ {k:'stop', d:3.8, sc:1, i:0}, {k:'grow', d:1, sc:1, f:'T'}, {k:'stop', d:5, sc:1, i:1}, {k:'grow', d:1.1, sc:1, f:'S1'}, {k:'stop', d:5.2, sc:1, i:2}, {k:'fade', d:.6, sc:1},
      {k:'grow', d:1, sc:2, f:'W'}, {k:'grow', d:1, sc:2, f:'n'}, {k:'stop', d:4.4, sc:2, i:3}, {k:'grow', d:1, sc:2, f:'f'}, {k:'stop', d:4.4, sc:2, i:4}, {k:'grow', d:1.1, sc:2, f:'S2'}, {k:'stop', d:6, sc:2, i:5}, {k:'fade', d:.6, sc:2},
      {k:'grow', d:1, sc:3, f:'W3'}, {k:'grow', d:1, sc:3, f:'n3'}, {k:'stop', d:4.6, sc:3, i:6}, {k:'grow', d:1.2, sc:3, f:'split'}, {k:'stop', d:4.6, sc:3, i:7}, {k:'grow', d:1.1, sc:3, f:'S3'}, {k:'stop', d:6.4, sc:3, i:8}, {k:'fade', d:.7, sc:3} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0), pos = k => SEG.findIndex(s => s.f === k);
    let phi = 0, lastT = 0;
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const gr = k => { const i = pos(k); return idx > i ? 1 : idx === i ? ease(u) : 0; };
      const glow = k => (seg.f === k || (seg.k === 'stop' && SEG[idx - 1] && SEG[idx - 1].f === k)) ? 14 : 0;
      const dt = Math.max(0, Math.min(.1, T - lastT)); lastT = T;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      if (seg.sc === 1){
        phi = (phi + dt*40) % 360;                                   // the ball keeps going round (CCW)
        const R = Math.min(w*(narrow ? .3 : .2), (h - 140)/2), c = [w/2, h/2 + 20], P = cpt(c, R, phi), id = cdir(phi + 180), vd = cdir(phi + 90);
        ring(g, c, R); g.strokeStyle = '#596574'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(...c); g.lineTo(...P); g.stroke();
        txt(g, 'centre', c[0], c[1] + 18, C.muted, 11, 'center', true, MONO);
        const vt = along(P, vd, R*.42); gvec(g, P, vt, C.red, 2.5, 8); tipLabel(g, vt, vd, 'v', C.red);
        const gT = gr('T'), gS = gr('S1'), L = R*.62;
        if (gT && !gS) { force(g, P, along(P, id, L*gT), FGREY, '', null, glow('T')); if (gT > .5) vlab(g, P, along(P, id, L), 'T', FGREY, 1, 14); }
        if (gS){ g.save(); g.globalAlpha *= 1 - gS*.6; force(g, P, along(P, id, L), FGREY); g.restore();
          const e = along(P, id, L*gS); force(g, P, e, C.ink, '', null, 16, 1, 4.5); if (gS > .5) txt(g, 'ΣF = T = 8 N', 26, h - 52, C.ink, 13, 'left', true, MONO); }
        ballAt(g, P);
        txt(g, 'm = 0.5 kg · v = 4 m/s · r = 1 m', 26, h - 34, C.muted, 12, 'left', true, MONO);
        frame(g, w, h, narrow ? 'string · top view' : 'ball on a string · top view', '', t/TOTAL, '');
      } else if (seg.sc === 2){
        const road = h*.6, cx = w*(narrow ? .58 : .55), bw = Math.min(w*.26, 150), bh = bw*.5, cy = road - bh/2 - 6, top = cy - bh/2, K = Math.min(top - 40, h - road - 56)/9800;
        floorLine(g, w*.06, w*.94, road);
        g.fillStyle = '#596574'; [[-1], [1]].forEach(([s]) => { g.beginPath(); g.arc(cx + s*bw*.32, road - 6, 6, 0, 7); g.fill(); });
        block(g, cx, cy, bw, bh, narrow ? '' : 'car (rear view)');
        toCentre(g, 22, road + 30, narrow ? 'centre' : 'centre of the curve');
        const gW = gr('W'), gn = gr('n'), gf = gr('f'), gS = gr('S2');
        if (gW) force(g, [cx, road], [cx, road + 9800*K*gW], FGREY, gW > .5 ? 'mg' : '', [cx + 10, road + 9800*K*.7, 'left'], glow('W'), 1 - .6*gS);
        if (gn) force(g, [cx, top], [cx, top - 9800*K*gn], FGREY, gn > .5 ? 'n' : '', [cx + 10, top - 9800*K*.7, 'left'], glow('n'), 1 - .6*gS);
        const fL = 7840*K;
        if (gf) force(g, [cx - bw*.32, road - 1], [cx - bw*.32 - fL*gf, road - 1], VINK, gf > .5 ? 'f' : '', [cx - bw*.32 - fL/2, road + 20], glow('f'), 1 - .5*gS);
        if (gS){ const y = cy - 4, e = [cx - bw/2 - fL*gS, y]; force(g, [cx - bw/2, y], e, C.ink, '', null, 16, 1, 4.5); if (gS > .5) txt(g, 'ΣF = f', cx - bw/2 - fL/2, y - 12, C.ink, 13, 'center', true, MONO); }
        txt(g, 'm = 1000 kg · v = 14 m/s · r = 25 m', 26, h - 34, C.muted, 12, 'left', true, MONO);
        frame(g, w, h, narrow ? 'flat curve' : 'flat curve · rear view', '', t/TOTAL, '');
      } else {
        const th = TH*D2R, ud = [Math.cos(th), -Math.sin(th)], nd = [-Math.sin(th), -Math.cos(th)];
        const base = [w*(narrow ? .5 : .5), h*.66], road0 = along(base, ud, -w*.42), road1 = along(base, ud, w*.42);
        g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(...road0); g.lineTo(...road1); g.stroke();
        dashLine(g, [base[0] - w*.2, base[1]], [base[0] + w*.3, base[1]]); arcDeg(g, base, w*.14, 0, TH, C.muted, 1.2);
        txt(g, 'θ', base[0] + w*.15 + 6, base[1] - 8, C.muted, 13, 'left', true, MONO);
        const bw = Math.min(w*.24, 140), bh = bw*.5, mid = along(along(base, ud, narrow ? w*.04 : -w*.1), nd, bh/2 + 2);
        block(g, mid[0], mid[1], bw, bh, '', -th);
        toCentre(g, 22, h*.2, narrow ? 'centre' : 'centre of the curve');
        const L = Math.min((h*.66 - 60)*.5, w*.24), gW = gr('W3'), gn = gr('n3'), gp = gr('split'), gS = gr('S3');
        const nL = L/Math.cos(th), top = along(mid, nd, bh/2);
        if (gW) force(g, mid, [mid[0], mid[1] + L*gW], FGREY, gW > .5 ? 'mg' : '', [mid[0] + 10, mid[1] + L*.8, 'left'], glow('W3'), 1 - .5*gS);
        if (gn) force(g, top, along(top, nd, nL*gn), FGREY, gn > .5 ? 'n' : '', [top[0] + nd[0]*nL + 14, top[1] + nd[1]*nL, 'left'], glow('n3'), 1);
        if (gp){ const tip = along(top, nd, nL), cy = [top[0], top[1] - L], sx = [top[0] - nL*Math.sin(th), top[1]];
          g.save(); g.globalAlpha *= gp; dashLine(g, top, cy, 'rgba(171,181,194,.8)', 1.6); dashLine(g, cy, tip); dashLine(g, top, sx, 'rgba(212,219,227,.9)', 1.6); dashLine(g, sx, tip);
          txt(g, 'n cos θ', top[0] + 8, top[1] - L*.55, FGREY, 12, 'left', true, MONO); if (gS < .3) txt(g, 'n sin θ', (top[0] + sx[0])/2, top[1] - 10, VINK, 12, 'center', true, MONO); g.restore(); }
        if (gS){ const y = top[1] - 2, e = [top[0] - nL*Math.sin(th)*gS*1.0 - 2, y]; force(g, [top[0] - 2, y], e, C.ink, '', null, 16, 1, 4.5); if (gS > .5) txt(g, 'ΣF = n sin θ', 26, h - 34, C.ink, 13, 'left', true, MONO); }
        frame(g, w, h, narrow ? 'banked curve' : 'banked curve · no friction', '', t/TOTAL, '');
      }
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      if (si >= 0){ g.save(); g.font = '10px ' + MONO; g.fillStyle = '#84909E'; g.textAlign = 'right'; g.fillText(`0${si + 1} / 0${stops.length}`, w - 26, 30); g.restore(); }
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* verticalCircle: the loop (slides 23–27). m = 10 kg, r = 10 m, v = 14 m/s → mv²/r = 196 N, mg = 98 N.
     Bottom: n − mg = 196 → n = 294 N (heavier). Top (upside down): n + mg = 196 → n = 98 N (lighter).
     Slower, v = √(gr) = 9.9 m/s → n = 0 (the minimum speed). Slower still (7 m/s) → mg is more than needed → falls. */
  Anim.verticalCircle = function(cv, o){
    const M = 10, RM = 10, G = 9.8, WT = M*G, V0 = 14, VMIN = Math.sqrt(G*RM), VS = 7;
    const CAP = [
      'A 10 kg rider goes round a vertical loop (r = 10 m) at a constant 14 m/s. At the bottom the centre is above',
      'Real forces only: weight mg = 10 × 9.8 = 98 N down, the seat\'s normal force n up',
      'Up (toward the centre) is +: n − mg = mv²/r = 10 × 14²/10 = 196 N → n = 196 + 98 = 294 N. n > mg: the rider feels heavier',
      'At the top (upside down) the centre is below: mg and n BOTH point down, toward the centre',
      'n + mg = mv²/r = 196 N → n = 196 − 98 = 98 N. n < mg: the rider feels lighter',
      'Slower: v = √(gr) = √(9.8 × 10) = 9.9 m/s. Now mg alone = mv²/r, so n = 0. This is the minimum speed at the top',
      'Below that, at 7 m/s: mv²/r = 10 × 7²/10 = 49 N, less than mg = 98 N. n would have to be negative, so the rider falls out of the seat' ];
    const SEG = [ {k:'stop', d:4.2, at:'bot', i:0}, {k:'grow', d:1, at:'bot', f:'W'}, {k:'grow', d:1, at:'bot', f:'n'}, {k:'stop', d:4, at:'bot', i:1}, {k:'grow', d:1.1, at:'bot', f:'S'}, {k:'stop', d:6, at:'bot', i:2},
      {k:'move', d:2.2}, {k:'grow', d:1, at:'top', f:'W2'}, {k:'grow', d:1, at:'top', f:'n2'}, {k:'stop', d:4.4, at:'top', i:3}, {k:'grow', d:1.1, at:'top', f:'S2'}, {k:'stop', d:5.4, at:'top', i:4},
      {k:'slow', d:2, at:'top'}, {k:'stop', d:6, at:'top', i:5, v:VMIN}, {k:'slow2', d:1.2, at:'top'}, {k:'stop', d:2.4, at:'top', v:VS, i:6}, {k:'fall', d:1.4, at:'top'}, {k:'stop', d:3.6, at:'fall', v:VS, i:6}, {k:'fade', d:.7, at:'fall'} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0), pos = k => SEG.findIndex(s => s.f === k || s.k === k);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const gr = k => { const i = pos(k); return idx > i ? 1 : idx === i ? ease(u) : 0; }, done = k => idx > pos(k);
      const glow = k => (seg.f === k || (seg.k === 'stop' && SEG[idx - 1] && SEG[idx - 1].f === k)) ? 14 : 0;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const R = Math.min(w*(narrow ? .26 : .18), (h - 140)/2), c = [w*(narrow ? .5 : .46), h/2 - 18], K = R*1.25/294;
      ring(g, c, R); txt(g, 'r = 10 m', c[0] + 8, c[1] - 12, C.muted, 11, 'left', true, MONO);
      // speed now
      let v = V0;
      if (seg.k === 'slow') v = V0 + (VMIN - V0)*ease(u); else if (seg.k === 'slow2') v = VMIN + (VS - VMIN)*ease(u); else if (idx > pos('slow2') || (seg.k === 'stop' && seg.v)) v = seg.v || VS;
      if (idx > pos('slow') && idx < pos('slow2')) v = VMIN;
      const need = M*v*v/RM;
      let th = seg.k === 'move' ? 270 + 180*ease(u) : seg.at === 'bot' ? 270 : 90, P = cpt(c, R, th);
      if (seg.at === 'fall' || seg.k === 'fall'){ const s = seg.k === 'fall' ? u : 1, tt = s*1.1, px = R/RM;   // a projectile from the top, moving left (CCW)
        const T0 = cpt(c, R, 90); P = [T0[0] - VS*tt*px, T0[1] + .5*G*tt*tt*px];
        dashLine(g, cpt(c, R, 90), P); }
      const bot = seg.at === 'bot', top = !bot && seg.k !== 'move';
      if (bot){
        const gW = gr('W'), gn = gr('n'), gS = gr('S'), n = WT + need;
        if (gW) force(g, P, [P[0], P[1] + WT*K*gW], FGREY, gW > .5 ? 'mg = 98 N' : '', [P[0] - 10, P[1] + WT*K*.8, 'right'], glow('W'), 1 - .5*gS);
        if (gn) force(g, P, [P[0], P[1] - n*K*gn], FGREY, gn > .5 ? 'n = ' + (gS > .5 ? '294 N' : '?') : '', [P[0] - 10, P[1] - n*K*.7, 'right'], glow('n'), 1 - .5*gS);
        if (gS){ const x = P[0] + 26; force(g, [x, P[1]], [x, P[1] - need*K*gS], C.ink, gS > .5 ? 'ΣF = 196 N' : '', [x + 10, P[1] - need*K*.6, 'left'], 16, 1, 4.5); }
      } else if (top){
        const gW = gr('W2'), gn = gr('n2'), gS = gr('S2'), n = Math.max(0, need - WT), falling = seg.at === 'fall' || seg.k === 'fall';
        if (gW) force(g, [P[0] + 8, P[1]], [P[0] + 8, P[1] + WT*K*gW], FGREY, gW > .5 ? 'mg' : '', [P[0] + 18, P[1] + WT*K*.7, 'left'], glow('W2'), 1 - .4*gS);
        if (gn && n*K > 2 && !falling) force(g, [P[0] - 8, P[1]], [P[0] - 8, P[1] + n*K*gn], FGREY, gn > .5 ? 'n' : '', [P[0] - 18, P[1] + n*K*.7, 'right'], glow('n2'), 1 - .4*gS);
        else if (gn && !falling && idx >= pos('slow')) txt(g, 'n = 0', P[0] - 16, P[1] + 22, FGREY, 13, 'right', true, MONO);
        if (gS && !falling){ const x = P[0] - (narrow ? 70 : 90); force(g, [x, P[1]], [x, P[1] + need*K*gS], C.ink, gS > .5 ? 'ΣF = ' + f1(need, 0) + ' N' : '', [x - 8, P[1] + need*K*.6, 'right'], 16, 1, 4.5); }
      }
      ballAt(g, P, 8);
      txt(g, 'v = ' + f1(v) + ' m/s', 26, h - 70, C.red, 12, 'left', true, MONO);
      txt(g, 'mv²/r = ' + f1(need, 0) + ' N', 26, h - 52, C.ink, 12, 'left', true, MONO);
      txt(g, 'mg = 98 N', 26, h - 34, FGREY, 12, 'left', true, MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'vertical circle' : 'vertical circle · top and bottom', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* vcircle practical: top or bottom of a vertical circle (slides 23–30). n = m(g + v²/r) at the bottom;
     on top of a hill / a Ferris-wheel seat (centre below, rider above the track): mg − n = mv²/r → n = m(g − v²/r);
     upside down inside a loop: n + mg = mv²/r → n = m(v²/r − g). n < 0 means the rider leaves the seat/track. */
  Lab.vcircle = function(el, o){
    const grp = (k, lab, opts) => `<div class="pick"><span>${lab}</span>` + opts.map(([v, s]) => `<button type="button" class="ghost" data-g="${k}" data-v="${v}">${s}</button>`).join('') + '</div>';
    const q = shell(el, `<canvas width="900" height="420" data-minh="320"></canvas><div class="ctrls">
      ${grp('at', 'where is the rider?', [['bot', 'bottom'], ['hill', 'top, sitting on it'], ['loop', 'top, upside down']])}
      ${slider('v', 'speed v', 1, 30, .5, o.v ?? 20)}${slider('r', 'radius r', 2, 40, 1, o.r ?? 10)}${slider('m', 'mass m', 10, 600, 10, o.m ?? 500)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const S = { at: o.at || 'bot' }, cv = q('canvas');
    function draw(){
      el.querySelectorAll('[data-g]').forEach(b => b.classList.toggle('on', S[b.dataset.g] === b.dataset.v));
      const v = +q('[data-k=v]').value, r = +q('[data-k=r]').value, m = +q('[data-k=m]').value, G = 9.8;
      q('[data-o=v]').textContent = v + ' m/s'; q('[data-o=r]').textContent = r + ' m'; q('[data-o=m]').textContent = m + ' kg';
      const mg = m*G, need = m*v*v/r, n = S.at === 'bot' ? mg + need : S.at === 'hill' ? mg - need : need - mg, vlim = Math.sqrt(G*r);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, R = Math.min(w*(narrow ? .3 : .2), (h - 80)/2), c = [w*(narrow ? .52 : .45), h/2 + (S.at === 'bot' ? -30 : 40)];
      const P = cpt(c, R, S.at === 'bot' ? 270 : 90), big = Math.max(mg, Math.abs(n), need), K = R*.85/big;
      if (S.at === 'hill'){ g.strokeStyle = '#3E4957'; g.lineWidth = 1.4; g.beginPath(); g.arc(c[0], c[1], R, Math.PI*1.1, Math.PI*1.9); g.stroke(); }   // a hill: the track is under the rider
      else ring(g, c, R);
      g.fillStyle = '#788492'; g.beginPath(); g.arc(c[0], c[1], 3, 0, 7); g.fill(); txt(g, 'centre', c[0] + 8, c[1] + 4, C.muted, 11, 'left', true, MONO);
      const down = S.at !== 'bot', nDir = S.at === 'loop' ? 1 : -1;          // canvas y: +1 = down
      const off = S.at === 'bot' ? 0 : 9;
      force(g, [P[0] + off, P[1]], [P[0] + off, P[1] + mg*K], FGREY, 'mg', [P[0] + off + 10, P[1] + mg*K*.7, 'left']);
      if (n > 0.5) force(g, [P[0] - off, P[1]], [P[0] - off, P[1] + nDir*n*K], FGREY, 'n', [P[0] - off - 10, P[1] + nDir*n*K*.7, 'right']);
      else txt(g, 'n = 0', P[0] - 14, P[1] + (S.at === 'loop' ? 24 : -16), FGREY, 13, 'right', true, MONO);
      const sx = P[0] + (narrow ? 60 : 80), sd = S.at === 'bot' ? -1 : 1;
      if (n >= -0.5) force(g, [sx, P[1]], [sx, P[1] + sd*need*K], C.ink, 'ΣF', [sx + 10, P[1] + sd*need*K*.6, 'left'], 12, 1, 4);
      ballAt(g, P, 8);
      txt(g, 'grey = real forces · white = ΣF toward the centre', 10, 18, C.muted, 11, 'left', false, MONO);
      const N0 = x => f1(x, Math.abs(x) >= 100 ? 0 : 1);
      const law = S.at === 'bot' ? 'n − mg = mv²/r' : S.at === 'hill' ? 'mg − n = mv²/r' : 'n + mg = mv²/r';
      q('.readout').innerHTML = `<div><b>mg</b>${N0(mg)} N</div><div><b>mv²/r</b>${N0(need)} N</div><div><b>${law} → n</b>${n < 0 ? '<span style="color:' + C.red + '">' + N0(n) + ' N</span>' : N0(n) + ' N'}</div><div><b>√(gr)</b>${f1(vlim, 2)} m/s</div>`;
      let msg;
      if (S.at === 'bot') msg = `Bottom: the centre is above, so up is +. n − mg = mv²/r → n = ${N0(mg)} + ${N0(need)} = <b>${N0(n)} N</b>, more than mg: the rider feels heavier. n is never 0 here.`;
      else if (S.at === 'hill') msg = n >= 0 ? `On top, sitting on the track/seat: the centre is below, so down is +. mg − n = mv²/r → n = ${N0(mg)} − ${N0(need)} = <b>${N0(n)} N</b>, less than mg: the rider feels lighter. Faster than √(gr) = ${f1(vlim, 2)} m/s, n would be negative.`
        : `Too fast: mg (${N0(mg)} N) is less than mv²/r (${N0(need)} N), so n would be ${N0(n)} N. A seat can only push, so the car <b>leaves the track</b>. The maximum speed on top is √(gr) = ${f1(vlim, 2)} m/s (n = 0).`;
      else msg = n >= 0 ? `Upside down: the centre is below, so mg and n both point down. n + mg = mv²/r → n = ${N0(need)} − ${N0(mg)} = <b>${N0(n)} N</b>. The minimum speed here is √(gr) = ${f1(vlim, 2)} m/s (n = 0).`
        : `Too slow: mg (${N0(mg)} N) is more than mv²/r (${N0(need)} N), so n would be ${N0(n)} N. The rider <b>falls out of the seat</b>. Go at least √(gr) = ${f1(vlim, 2)} m/s.`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; S[b.dataset.g] = b.dataset.v; draw(); });
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* flatCurve practical (slides 36–38): static friction is the centripetal force. Needed f = mv²/r, the most the road
     can give is μmg, so v_max = √(μgr) (the mass cancels). Too fast → the car slides off along the tangent. */
  Lab.flatCurve = function(el, o){
    const q = shell(el, `<canvas width="900" height="420" data-minh="300"></canvas><div class="ctrls">
      ${slider('v', 'speed v', 2, 30, .5, o.v ?? 12)}${slider('r', 'radius r', 10, 100, 5, o.r ?? 35)}${slider('mu', 'μ (static)', .1, 1, .05, o.mu ?? .5)}${slider('m', 'mass m', 500, 3000, 100, o.m ?? 1500)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), body = q('.lab-b'), S = { th: 200, slide: 0, last: performance.now() };
    const val = () => { const v = +q('[data-k=v]').value, r = +q('[data-k=r]').value, mu = +q('[data-k=mu]').value, m = +q('[data-k=m]').value;
      return { v, r, mu, m, need: m*v*v/r, fmax: mu*m*9.8, vmax: Math.sqrt(mu*9.8*r) }; };
    function draw(){
      const p = val(), ok = p.need <= p.fmax + 1e-9;
      q('[data-o=v]').textContent = p.v + ' m/s'; q('[data-o=r]').textContent = p.r + ' m'; q('[data-o=mu]').textContent = p.mu.toFixed(2); q('[data-o=m]').textContent = p.m + ' kg';
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, Rmax = Math.min(w*(narrow ? .34 : .26), (h - 130)/2), R = Rmax*(.45 + .55*p.r/100), c = [w*.5, (h - 70)/2 + 8];
      g.strokeStyle = '#3E4957'; g.lineWidth = 16; g.beginPath(); g.arc(c[0], c[1], R, 0, 7); g.stroke();      // the road
      g.save(); g.setLineDash([6, 8]); g.strokeStyle = '#596574'; g.lineWidth = 1; g.beginPath(); g.arc(c[0], c[1], R, 0, 7); g.stroke(); g.restore();
      g.fillStyle = '#788492'; g.beginPath(); g.arc(c[0], c[1], 3, 0, 7); g.fill();
      let P, d;
      if (S.slide > 0){ const A = cpt(c, R, S.th), vd = cdir(S.th + 90); P = along(A, vd, S.slide); d = vd; dashLine(g, A, P); }
      else { P = cpt(c, R, S.th); d = cdir(S.th + 90); }
      g.save(); g.translate(...P); g.rotate(Math.atan2(d[1], d[0])); g.fillStyle = '#222934'; g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.6; g.beginPath(); g.rect(-13, -8, 26, 16); g.fill(); g.stroke(); g.restore();
      if (S.slide === 0){ const id = cdir(S.th + 180), L = Math.min(R*.75, Math.min(p.need, p.fmax)/p.fmax*R*.6); force(g, P, along(P, id, L), C.ink, '', null, 10, 1, 3.5); vlab(g, P, along(P, id, L), 'f', C.ink, 1, 13); }
      // needed vs available friction bars
      const bx = 18, by = h - 46, bw = Math.min(170, w*.32), big = Math.max(p.need, p.fmax);
      g.fillStyle = '#28313C'; g.fillRect(bx, by, bw, 8); g.fillRect(bx, by + 22, bw, 8);
      g.fillStyle = ok ? C.ink : C.red; g.fillRect(bx, by, bw*p.need/big, 8); g.fillStyle = FGREY; g.fillRect(bx, by + 22, bw*p.fmax/big, 8);
      txt(g, 'needed  mv²/r', bx + bw + 8, by + 8, ok ? C.ink : C.red, 11, 'left', true, MONO); txt(g, 'max  μmg', bx + bw + 8, by + 30, FGREY, 11, 'left', true, MONO);
      txt(g, 'top view', 10, 18, C.muted, 11, 'left', false, MONO);
      const N0 = x => Math.round(x).toLocaleString('en-US');
      q('.readout').innerHTML = `<div><b>needed f = mv²/r</b>${N0(p.need)} N</div><div><b>max f = μmg</b>${N0(p.fmax)} N</div><div><b>v<sub>max</sub> = √(μgr)</b>${f1(p.vmax, 2)} m/s</div>`;
      const msg = ok ? `Friction is the only force toward the centre, so f = mv²/r = ${p.m} × ${p.v}²/${p.r} = ${N0(p.need)} N. The road can give up to μmg = ${N0(p.fmax)} N, so the car <b>makes the turn</b>. v<sub>max</sub> = √(μgr) = ${f1(p.vmax, 2)} m/s. Change m: both bars change together, so v<sub>max</sub> stays the same (the mass cancels).`
        : `Too fast: the turn needs f = ${N0(p.need)} N but the road can give only μmg = ${N0(p.fmax)} N. Without enough force toward the centre the car <b>slides off along the tangent</b>. Slow down to v<sub>max</sub> = √(μgr) = ${f1(p.vmax, 2)} m/s or less.`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>${msg}</div>`;
    }
    el.addEventListener('input', () => { S.slide = 0; draw(); });
    (function loop(now){ const dt = Math.min(.05, (now - S.last)/1000); S.last = now;
      if (!body.hidden && el.isConnected){ const p = val();
        if (p.need > p.fmax + 1e-9 && S.slide === 0 && Math.abs(((S.th % 360) + 360) % 360 - 200) < 3) S.slide = .01;   // lets go at the same place each lap
        if (S.slide > 0){ S.slide += dt*160; if (S.slide > 240){ S.slide = 0; S.th = 120; } }
        else S.th = (S.th + Math.max(10, Math.min(120, p.v*5))*dt) % 360;
        draw(); }
      requestAnimationFrame(loop); })(S.last);
    addEventListener('resize', draw); draw();
  };

  /* conical practical (slides 19–22): angle θ, string length L, mass m → r = L sin θ, T = mg/cos θ, v = √(gL sin θ tan θ),
     period = 2π√(L cos θ/g). Forces on the ball: T along the string, mg down; T cos θ balances mg, T sin θ points to the centre. */
  Lab.conical = function(el, o){
    const q = shell(el, `<canvas width="900" height="440" data-minh="330"></canvas><div class="ctrls">
      ${slider('th', 'angle θ', 5, 70, 1, o.th ?? 30)}${slider('L', 'string L', .5, 3, .1, o.L ?? 1.5)}${slider('m', 'mass m', .5, 5, .5, o.m ?? 1)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), body = q('.lab-b'), S = { ph: 0, last: performance.now() };
    const val = () => { const th = +q('[data-k=th]').value, L = +q('[data-k=L]').value, m = +q('[data-k=m]').value, G = 9.8, t = th*D2R;
      return { th, L, m, r: L*Math.sin(t), T: m*G/Math.cos(t), v: Math.sqrt(G*L*Math.sin(t)*Math.tan(t)), per: 2*Math.PI*Math.sqrt(L*Math.cos(t)/G) }; };
    function draw(){
      const p = val(), t = p.th*D2R;
      q('[data-o=th]').textContent = p.th + '°'; q('[data-o=L]').textContent = p.L.toFixed(1) + ' m'; q('[data-o=m]').textContent = p.m + ' kg';
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, sc = Math.min((h - 90)/3, w*(narrow ? .42 : .3)/(3*Math.sin(70*D2R))), piv = [w*.5, 34], Lp = p.L*sc;
      const cy = piv[1] + Lp*Math.cos(t), rp = Lp*Math.sin(t), c = [piv[0], cy];
      g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(piv[0] - 50, piv[1]); g.lineTo(piv[0] + 50, piv[1]); g.stroke();
      dashLine(g, piv, [piv[0], cy + 30]);
      g.save(); g.setLineDash([4, 5]); g.strokeStyle = '#3E4957'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(c[0], c[1], rp, rp*.22, 0, 0, 7); g.stroke(); g.restore();
      const P = [c[0] + rp*Math.cos(S.ph), c[1] + rp*.22*Math.sin(S.ph)], front = Math.sin(S.ph) > 0;
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(...piv); g.lineTo(...P); g.stroke();
      if (Math.abs(Math.cos(S.ph)) > .5) arcDeg(g, piv, 34, 270, 270 + (Math.cos(S.ph) > 0 ? 1 : -1)*Math.atan2(Math.abs(P[0] - piv[0]), P[1] - piv[1])/D2R, C.muted, 1.2);
      txt(g, 'θ', piv[0] + (Math.cos(S.ph) > 0 ? 8 : -14), piv[1] + 52, C.muted, 13, 'left', true, MONO);
      const K = Lp*.6/p.T, mgL = p.m*9.8*K, sd = [(piv[0] - P[0]), (piv[1] - P[1])], sl = Math.hypot(...sd), su = [sd[0]/sl, sd[1]/sl];
      g.save(); g.globalAlpha = front ? 1 : .55;
      force(g, P, along(P, su, p.T*K), FGREY, 'T', null); tipLabel(g, along(P, su, p.T*K), su, 'T', FGREY);
      force(g, P, [P[0], P[1] + mgL], FGREY, 'mg', [P[0] + 10, P[1] + mgL*.8, 'left']);
      const hd = [c[0] - P[0], c[1] - P[1]], hl = Math.hypot(...hd) || 1, hu = [hd[0]/hl, hd[1]/hl], Ls = p.T*Math.sin(t)*K;
      force(g, [P[0], P[1] - 2], along([P[0], P[1] - 2], hu, Ls), C.ink, '', null, 12, 1, 3.5);
      if (Ls > 14 && Math.abs(hu[0]) > .4) tipLabel(g, along([P[0], P[1] - 2], hu, Ls), hu, 'T sin θ', C.ink, 12);
      g.restore();
      ballAt(g, P, 7);
      txt(g, 'grey = T, mg · white = T sin θ (to the centre)', 10, h - 22, C.muted, 11, 'left', false, MONO);
      const n2 = x => f1(x, 2);
      q('.readout').innerHTML = `<div><b>r = L sin θ</b>${n2(p.r)} m</div><div><b>T = mg/cos θ</b>${n2(p.T)} N</div><div><b>v = √(gL sin θ tan θ)</b>${n2(p.v)} m/s</div><div><b>period = 2π√(L cos θ/g)</b>${n2(p.per)} s</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHAT HAPPENS</span><div>Up/down: T cos θ = mg → T = ${p.m} × 9.8 / cos ${p.th}° = ${n2(p.T)} N. Toward the centre: T sin θ = mv²/r → v = ${n2(p.v)} m/s, one turn every ${n2(p.per)} s. `
        + `A bigger angle needs more tension and goes faster. Change m: T changes, but v and the period do not (the mass cancels, slide 21).</div>`;
    }
    el.addEventListener('input', draw);
    (function loop(now){ const dt = Math.min(.05, (now - S.last)/1000); S.last = now;
      if (!body.hidden && el.isConnected){ const p = val(); S.ph = (S.ph + 2*Math.PI/p.per*dt*.6) % (2*Math.PI); draw(); }
      requestAnimationFrame(loop); })(S.last);
    addEventListener('resize', draw); draw();
  };

  /* ================= Physics 1 · Work and Energy (Lecture 7, Ch. 7) ================= */

  /* workAngle (slides 3–6): a 10 N force acts on a block over S = 4 m as θ turns through 0°, 60°, 90°, 180°.
     Shows the projection F cos θ along S and how the sign of W = F S cos θ means gaining (+), zero (0), or losing (−) energy. */
  Anim.workAngle = function(cv, o){
    const F = 10, S = 4;
    const CAP = [
      'θ = 0° (same direction as S): F cos 0° = 10 N → W = 10 × 4 × 1 = +40 J (gains energy)',
      'θ = 60° (angled pull): only F cos 60° = 5 N acts along S → W = 10 × 4 × 0.5 = +20 J',
      'θ = 90° (perpendicular, like n or mg on a flat floor): F cos 90° = 0 → W = 0 J',
      'θ = 180° (opposite S, like friction): F cos 180° = −10 N → W = −40 J (loses energy)' ];
    const SEG = [
      {k:'stop', d:4.4, a0:0, a1:0, i:0}, {k:'turn', d:1.3, a0:0, a1:60},
      {k:'stop', d:4.6, a0:60, a1:60, i:1}, {k:'turn', d:1.1, a0:60, a1:90},
      {k:'stop', d:4.6, a0:90, a1:90, i:2}, {k:'turn', d:1.5, a0:90, a1:180},
      {k:'stop', d:4.8, a0:180, a1:180, i:3}, {k:'fade', d:.7, a0:180, a1:180} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const deg = seg.a0 + (seg.a1 - seg.a0)*(seg.k === 'turn' ? ease(u) : 1), rad = deg*D2R;
      const cosT = Math.cos(rad), W = F*S*cosT, fx = F*cosT;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const fy = h*.66, bx = narrow ? w*.44 : w*.40, bw = narrow ? 58 : 68, bh = narrow ? 38 : 44, by = fy - bh/2;
      floorLine(g, 24, narrow ? w - 24 : w*.72, fy);
      // displacement S arrow below the floor
      const sx0 = bx - bw/2, sx1 = bx + (narrow ? 96 : 124);
      force(g, [sx0, fy + 24], [sx1, fy + 24], C.muted, 'S = 4 m', [(sx0 + sx1)/2, fy + 42, 'center'], 0, 1, 2);
      block(g, bx, by, bw, bh, 'm');
      // force F arrow (grey) and its horizontal projection F cos θ (white if +, red if −)
      const L = narrow ? 78 : 102, O = [bx, by], tip = [O[0] + L*Math.cos(rad), O[1] - L*Math.sin(rad)];
      const proj = [O[0] + L*cosT, O[1]];
      if (Math.abs(cosT) > .05){
        const pcol = cosT > 0 ? C.ink : C.red;
        dashLine(g, tip, proj);
        force(g, O, proj, pcol, '', null, seg.k === 'stop' ? 10 : 0, 1, 3.5);
        txt(g, `F cos θ = ${fx > 0 ? '+' : ''}${f1(fx, 0)} N`, (O[0] + proj[0])/2, O[1] + bh/2 + 16, pcol, narrow ? 11 : 12, 'center', true, MONO);
      }
      force(g, O, tip, FGREY, '', null, 0, 1, 2.8);
      tipLabel(g, tip, [Math.cos(rad), -Math.sin(rad)], 'F = 10 N', FGREY, narrow ? 11 : 12);
      if (deg > 2 && deg < 178){
        arcDeg(g, O, 28, 0, deg, C.muted, 1.3);
        const mid = (deg/2)*D2R;
        txt(g, Math.round(deg) + '°', O[0] + 40*Math.cos(mid), O[1] - 40*Math.sin(mid) + 4, C.muted, 11, 'center', true, MONO);
      } else if (deg >= 178){
        arcDeg(g, O, 26, 0, 180, C.muted, 1.3);
        txt(g, '180°', O[0], O[1] - 34, C.muted, 11, 'center', true, MONO);
      }
      // Work bar on right (or top-right on narrow)
      const mx = narrow ? w - 68 : w*.84, my = narrow ? 62 : h*.24, mh = narrow ? 110 : 160, midY = my + mh/2;
      txt(g, 'W = F S cos θ', mx, my - 12, C.muted, 11, 'center', true, MONO);
      g.fillStyle = '#28313C'; g.fillRect(mx - 14, my, 28, mh);
      g.strokeStyle = '#596574'; g.lineWidth = 1; g.beginPath(); g.moveTo(mx - 22, midY); g.lineTo(mx + 22, midY); g.stroke();
      const bhW = (W/40)*(mh/2);
      g.fillStyle = W > .5 ? C.ink : W < -.5 ? C.red : C.muted;
      if (Math.abs(bhW) > 1) g.fillRect(mx - 14, bhW > 0 ? midY - bhW : midY, 28, Math.abs(bhW));
      txt(g, (W > .5 ? '+' : '') + f1(W, 0) + ' J', mx, my + mh + 20, W > .5 ? C.ink : W < -.5 ? C.red : C.muted, narrow ? 13 : 15, 'center', true, MONO);
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'work = F S cos θ', si >= 0 ? `${String(si+1).padStart(2,'0')} / ${String(stops.length).padStart(2,'0')}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i], 14, 14);
      g.globalAlpha = 1;
    };
  };

  /* workKE (slides 23–24): a 2 kg block starts at v = 2 m/s (K = 4 J).
     Stage 1: +6 N pull over 2 m → W = +12 J → K grows 4 → 16 J (v = 4 m/s).
     Stage 2: −6 N friction over 2 m → W = −12 J → K drops 16 → 4 J (v = 2 m/s). */
  Anim.workKE = function(cv, o){
    const CAP = [
      'Start: a 2 kg block moves at v_i = 2 m/s, so K_i = ½(2)(2²) = 4 J',
      'Positive work: F = +6 N over 2 m does W = +12 J → K_f = 4 + 12 = 16 J, so speed rises to v = 4 m/s',
      'Negative work: friction f = 6 N opposes motion over 2 m (W = −12 J) → K drops 16 − 12 = 4 J, back to v = 2 m/s' ];
    const SEG = [
      {k:'stop', d:3.8, st:0, i:0}, {k:'push', d:2.2, st:1}, {k:'stop', d:5.0, st:1, i:1},
      {k:'brake', d:2.2, st:2}, {k:'stop', d:5.2, st:2, i:2}, {k:'fade', d:.7, st:2} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const e = ease(u);
      let xFrac = .16, K = 4, v = 2, fDir = 0;
      if (seg.k === 'push'){ xFrac = .16 + .32*e; K = 4 + 12*e; v = Math.sqrt(K); fDir = 1; }
      else if (seg.st === 1){ xFrac = .48; K = 16; v = 4; fDir = 1; }
      else if (seg.k === 'brake'){ xFrac = .48 + .32*e; K = 16 - 12*e; v = Math.sqrt(K); fDir = -1; }
      else if (seg.st === 2){ xFrac = .80; K = 4; v = 2; fDir = -1; }
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const fy = h*.72, bx = w*xFrac, bw = narrow ? 52 : 62, bh = narrow ? 36 : 42, by = fy - bh/2;
      floorLine(g, 20, w - 20, fy);
      // stage markers along the floor
      const xA = w*.16, xB = w*.48, xC = w*.80;
      [[xA,'0 m'],[xB,'2 m'],[xC,'4 m']].forEach(([px,lb]) => {
        g.strokeStyle = '#3E4957'; g.lineWidth = 1; g.beginPath(); g.moveTo(px, fy); g.lineTo(px, fy + 8); g.stroke();
        txt(g, lb, px, fy + 22, C.muted, 11, 'center', false, MONO);
      });
      block(g, bx, by, bw, bh, '2 kg');
      // velocity arrow (red) above block
      const vL = v*(narrow ? 14 : 18);
      force(g, [bx, by - bh/2 - 14], [bx + vL, by - bh/2 - 14], C.red, `v = ${f1(v, 1)} m/s`, [bx + vL/2, by - bh/2 - 24, 'center'], 0, 1, 2.8);
      // active force arrow
      if (fDir === 1) force(g, [bx + bw/2 + 4, by], [bx + bw/2 + (narrow ? 46 : 60), by], C.ink, 'F = +6 N', [bx + bw/2 + (narrow ? 28 : 34), by - 12, 'center'], 10, 1, 3.2);
      if (fDir === -1) force(g, [bx - bw/2 - 4, by], [bx - bw/2 - (narrow ? 46 : 60), by], C.red, 'f = 6 N', [bx - bw/2 - (narrow ? 28 : 34), by - 12, 'center'], 10, 1, 3.2);
      // Kinetic energy bar at top
      const barX = narrow ? 24 : w*.22, barW = narrow ? w - 48 : w*.56, barY = 58;
      txt(g, `K = ½mv² = ${f1(K, 1)} J`, barX, barY - 8, C.ink, narrow ? 12 : 13, 'left', true, MONO);
      txt(g, seg.st === 0 ? 'W_net = 0' : seg.st === 1 ? 'W = +12 J  (ΔK = +12 J)' : 'W = −12 J  (ΔK = −12 J)', barX + barW, barY - 8, seg.st === 2 ? C.red : C.muted, narrow ? 11 : 12, 'right', true, MONO);
      g.fillStyle = '#28313C'; g.fillRect(barX, barY, barW, 14);
      g.fillStyle = seg.st === 2 ? C.red : C.ink; g.fillRect(barX, barY, barW*(K/18), 14);
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'W_net = ΔK', si >= 0 ? `${String(si+1).padStart(2,'0')} / ${String(stops.length).padStart(2,'0')}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i], 14, 14);
      g.globalAlpha = 1;
    };
  };

  /* workArea practical (slides 12–17): interactive F_x(x) graph with presets for Example 3 (signed areas) and Example 4 (trapezoid).
     Student drags x_i and x_f and sees positive (above axis) and negative (below axis) areas sum to W_total. */
  Lab.workArea = function(el, o){
    const PRESETS = {
      ex3: { name:'Example 3 (signed)', min:0, max:9, ymin:-10, ymax:6, xi:1, xf:8, pts:[[0,-8],[4,-8],[7,4],[9,4]] },
      ex4: { name:'Example 4 (trapezoid)', min:0, max:15, ymin:-1, ymax:4, xi:0, xf:15, pts:[[0,0],[5,3],[10,3],[15,0]] }
    };
    const q = shell(el, `<div class="ctrls" style="margin-bottom:8px"><div class="pick"><span>graph</span><button type="button" class="ghost on" data-p="ex3">Example 3 (signed)</button><button type="button" class="ghost" data-p="ex4">Example 4 (trapezoid)</button></div></div>
      <canvas width="900" height="340" data-minh="250"></canvas><div class="ctrls">
      ${slider('xi', 'start x<sub>i</sub>', 0, 8, .5, 1)}${slider('xf', 'end x<sub>f</sub>', 1, 9, .5, 8)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sXi = q('[data-k=xi]'), sXf = q('[data-k=xf]');
    let pk = 'ex3';
    function fAt(pts, x){
      if (x <= pts[0][0]) return pts[0][1];
      for (let i = 0; i < pts.length - 1; i++){
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        if (x <= x1) return y0 + (y1 - y0)*((x - x0)/(x1 - x0 || 1));
      }
      return pts[pts.length - 1][1];
    }
    function areaBetween(pts, a, b){
      const N = 400, dx = (b - a)/N; let pos = 0, neg = 0;
      for (let i = 0; i < N; i++){
        const y = fAt(pts, a + (i + .5)*dx), dA = y*dx;
        if (dA >= 0) pos += dA; else neg += dA;
      }
      return { pos, neg, tot: pos + neg };
    }
    function setPreset(k){
      pk = k; const P = PRESETS[k];
      sXi.min = P.min; sXi.max = P.max - 1; sXi.value = P.xi;
      sXf.min = P.min + 1; sXf.max = P.max; sXf.value = P.xf;
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', b.dataset.p === k));
      draw();
    }
    function draw(){
      const P = PRESETS[pk];
      let xi = +sXi.value, xf = +sXf.value;
      if (xf <= xi){ xf = Math.min(P.max, xi + .5); sXf.value = xf; }
      q('[data-o=xi]').textContent = f1(xi, 1) + ' m'; q('[data-o=xf]').textContent = f1(xf, 1) + ' m';
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const pad = { l:46, r:20, t:22, b:36 }, pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
      const X = x => pad.l + (x - P.min)/(P.max - P.min)*pw;
      const Y = y => pad.t + (P.ymax - y)/(P.ymax - P.ymin)*ph;
      const y0 = Y(0);
      // grid & axes
      g.strokeStyle = '#252E38'; g.lineWidth = 1;
      for (let gx = Math.ceil(P.min); gx <= P.max; gx += (P.max > 10 ? 5 : 1)){
        g.beginPath(); g.moveTo(X(gx), pad.t); g.lineTo(X(gx), h - pad.b); g.stroke();
        txt(g, String(gx), X(gx), h - pad.b + 16, C.muted, 11, 'center', false, MONO);
      }
      const ystep = P.ymax - P.ymin > 8 ? 4 : 1;
      for (let gy = Math.ceil(P.ymin/ystep)*ystep; gy <= P.ymax; gy += ystep){
        g.beginPath(); g.moveTo(pad.l, Y(gy)); g.lineTo(w - pad.r, Y(gy)); g.stroke();
        txt(g, String(gy), pad.l - 8, Y(gy) + 4, C.muted, 11, 'right', false, MONO);
      }
      // shaded area strips between xi and xf
      const N = 180, dx = (xf - xi)/N;
      for (let i = 0; i < N; i++){
        const xm = xi + (i + .5)*dx, y = fAt(P.pts, xm), px = X(xi + i*dx), px2 = X(xi + (i + 1)*dx);
        g.fillStyle = y >= 0 ? 'rgba(196,205,215,.22)' : 'rgba(231,119,111,.25)';
        g.fillRect(px, Math.min(y0, Y(y)), Math.max(1, px2 - px + .4), Math.abs(Y(y) - y0));
      }
      // axes
      g.strokeStyle = '#596574'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(pad.l, y0); g.lineTo(w - pad.r, y0); g.moveTo(pad.l, pad.t); g.lineTo(pad.l, h - pad.b); g.stroke();
      txt(g, 'F_x (N)', pad.l + 4, pad.t - 6, C.muted, 11, 'left', true, MONO);
      txt(g, 'x (m)', w - pad.r, y0 - 6, C.muted, 11, 'right', true, MONO);
      // curve
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      P.pts.forEach(([px, py], i) => i ? g.lineTo(X(px), Y(py)) : g.moveTo(X(px), Y(py)));
      g.stroke();
      // x_i and x_f markers
      [[xi, 'x_i'], [xf, 'x_f']].forEach(([xv, lb]) => {
        dashLine(g, [X(xv), pad.t], [X(xv), h - pad.b], C.red, 1.3);
        txt(g, lb, X(xv), pad.t + 12, C.red, 11, 'center', true, MONO);
      });
      const A = areaBetween(P.pts, xi, xf);
      q('.readout').innerHTML = `<div><b>above axis (+)</b>+${f1(A.pos, 1)} J</div><div><b>below axis (−)</b>${f1(A.neg, 1)} J</div><div><b>total work W</b>${f1(A.tot, 1)} J</div>`;
      const msg = A.neg < -0.05
        ? `Area above the x-axis is positive (+${f1(A.pos, 1)} J) and area below is negative (${f1(A.neg, 1)} J). Add them with their signs: W = ${f1(A.pos, 1)} + (${f1(A.neg, 1)}) = <b>${f1(A.tot, 1)} J</b>.`
        : `From x = ${f1(xi, 1)} m to ${f1(xf, 1)} m, F<sub>x</sub> stays above the axis, so every piece of area is positive: W = <b>${f1(A.tot, 1)} J</b>.`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>${msg}</div>`;
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) setPreset(b.dataset.p); });
    el.addEventListener('input', draw); addEventListener('resize', draw); setPreset('ex3');
  };

  /* springWork practical (slides 18–22): Hooke's law F_s = −kx and W_s = ½k(x_i² − x_f²).
     Defaults match Example 5 (k = 60 N/m, x_i = −0.2 m, x_f = 0 → W_s = +1.2 J). */
  Lab.springWork = function(el, o){
    const q = shell(el, `<canvas width="900" height="360" data-minh="270"></canvas><div class="ctrls">
      ${slider('k', 'spring k', 20, 200, 10, o.k ?? 60)}${slider('xi', 'start x<sub>i</sub>', -.4, .4, .05, o.xi ?? -.2)}${slider('xf', 'end x<sub>f</sub>', -.4, .4, .05, o.xf ?? 0)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      const k = +q('[data-k=k]').value, xi = +q('[data-k=xi]').value, xf = +q('[data-k=xf]').value;
      q('[data-o=k]').textContent = k + ' N/m'; q('[data-o=xi]').textContent = f1(xi, 2) + ' m'; q('[data-o=xf]').textContent = f1(xf, 2) + ' m';
      const Ws = .5*k*(xi*xi - xf*xf), Fs = -k*xf;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, fy = h*.62, wallX = 28, eqX = w*.54, scale = Math.min(w*.34, 180)/.4;
      const xI = eqX + xi*scale, xF = eqX + xf*scale, bw = narrow ? 38 : 46, bh = narrow ? 32 : 38, by = fy - bh/2;
      // wall + floor + equilibrium line
      g.fillStyle = '#28313C'; g.fillRect(wallX - 10, fy - 70, 10, 72);
      g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(wallX, fy - 70); g.lineTo(wallX, fy); g.stroke();
      floorLine(g, wallX, w - 20, fy);
      dashLine(g, [eqX, 24], [eqX, fy + 16], '#596574', 1.2);
      txt(g, 'x = 0 (equilibrium)', eqX, 20, C.muted, 11, 'center', true, MONO);
      // ghost block at x_i
      if (Math.abs(xi - xf) > .01){
        g.save(); g.setLineDash([4, 4]); g.strokeStyle = '#596574'; g.lineWidth = 1.4;
        g.strokeRect(xI - bw/2, by - bh/2, bw, bh); g.restore();
        txt(g, 'x_i', xI, fy + 20, C.muted, 11, 'center', true, MONO);
      }
      // zigzag spring from wall to left face of block at xF
      const sx0 = wallX, sx1 = xF - bw/2, coils = 10, amp = 10;
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx0, by); g.lineTo(sx0 + 12, by);
      const span = Math.max(20, sx1 - sx0 - 24);
      for (let i = 0; i <= coils; i++){
        const px = sx0 + 12 + (i/coils)*span, py = i === 0 || i === coils ? by : by + (i % 2 ? -amp : amp);
        g.lineTo(px, py);
      }
      g.lineTo(sx1, by); g.stroke();
      block(g, xF, by, bw, bh, 'm');
      txt(g, 'x_f', xF, fy + 34, C.ink, 11, 'center', true, MONO);
      // restoring force arrow F_s = -k x_f (always toward x = 0)
      if (Math.abs(Fs) > .5){
        const fL = Math.min(86, Math.max(24, Math.abs(Fs)*1.2)), dir = Fs > 0 ? 1 : -1;
        force(g, [xF, by - bh/2 - 14], [xF + dir*fL, by - bh/2 - 14], C.red, `F_s = ${f1(Fs, 1)} N`, [xF + dir*fL/2, by - bh/2 - 24, 'center'], 8, 1, 3);
      } else {
        txt(g, 'F_s = 0 at equilibrium', xF, by - bh/2 - 18, C.muted, 11, 'center', true, MONO);
      }
      // displacement arrow x_i → x_f
      if (Math.abs(xF - xI) > 8) force(g, [xI, fy + 48], [xF, fy + 48], C.ink, '', null, 0, 1, 2);
      txt(g, `state at x_f: ${xf > .005 ? 'stretched (+x)' : xf < -.005 ? 'compressed (−x)' : 'at rest (x = 0)'}`, 14, h - 14, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>F<sub>s</sub> at x<sub>f</sub> = −kx<sub>f</sub></b>${f1(Fs, 1)} N</div><div><b>spring work W<sub>s</sub></b>${Ws > 0 ? '+' : ''}${f1(Ws, 2)} J</div><div><b>external work −W<sub>s</sub></b>${-Ws > 0 ? '+' : ''}${f1(-Ws, 2)} J</div>`;
      const msg = Math.abs(xi - xf) < 1e-6 ? `x<sub>f</sub> = x<sub>i</sub>: the block ends where it started, so W<sub>s</sub> = 0 (slide 21).`
        : `W<sub>s</sub> = ½k(x<sub>i</sub>² − x<sub>f</sub>²) = ½(${k})((${f1(xi,2)})² − (${f1(xf,2)})²) = <b>${Ws > 0 ? '+' : ''}${f1(Ws, 2)} J</b>. `
          + (Ws > 0 ? `Moving closer to x = 0: the spring pulls in the direction of motion, so W<sub>s</sub> is positive.` : Ws < 0 ? `Moving further from x = 0: the spring pulls against the motion, so W<sub>s</sub> is negative.` : `Same distance from x = 0 on both sides (|x<sub>i</sub>| = |x<sub>f</sub>|), so the positive and negative halves cancel: W<sub>s</sub> = 0.`);
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>${msg}</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ================= Physics 1 · Conservation of Energy (Lecture 8, Ch. 8) ================= */

  /* energySwap (slides 13–14): a 2 kg ball slides on a smooth U-track from h = 5 m (U_g = 98 J, K = 0)
     to the bottom (U_g = 0, K = 98 J, v = 9.9 m/s) and up to h = 5 m on the other side. E = K + U_g stays 98 J. */
  Anim.energySwap = function(cv, o){
    const CAP = [
      'Top left (h = 5 m, v = 0): all energy is potential — U_g = mgh = 2 × 9.8 × 5 = 98 J, K = 0, E = 98 J',
      'Halfway down (h = 2.5 m): U_g = 49 J and K = 49 J (v = 7.0 m/s). Total E = 49 + 49 = 98 J',
      'Bottom (h = 0): all U_g became kinetic — U_g = 0, K = 98 J, v = √(2gh) = 9.9 m/s. E is still 98 J',
      'Top right (h = 5 m, v = 0): with no friction, it climbs back to the exact same height h = 5 m' ];
    const SEG = [
      {k:'stop', d:4.2, p0:-1, p1:-1, i:0}, {k:'move', d:1.2, p0:-1, p1:-.5},
      {k:'stop', d:4.2, p0:-.5, p1:-.5, i:1}, {k:'move', d:1.2, p0:-.5, p1:0},
      {k:'stop', d:4.6, p0:0, p1:0, i:2}, {k:'move', d:1.8, p0:0, p1:1},
      {k:'stop', d:4.4, p0:1, p1:1, i:3}, {k:'fade', d:.7, p0:1, p1:1} ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const p = seg.p0 + (seg.p1 - seg.p0)*(seg.k === 'move' ? ease(u) : 1);
      const yFrac = p * p, hm = 5 * yFrac, Ug = 2 * 9.8 * hm, K = 98 - Ug, v = Math.sqrt(K);
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h); g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      // U-shaped smooth track on left 64%
      const tx0 = narrow ? 28 : 44, tx1 = narrow ? w*.62 : w*.60, tcx = (tx0 + tx1)/2, tw = (tx1 - tx0)/2;
      const tyBot = h*.76, tyTop = h*.26, th = tyBot - tyTop;
      dashLine(g, [tx0 - 8, tyBot], [tx1 + 10, tyBot], '#3E4957', 1);
      txt(g, 'h = 0 (ground)', tx0, tyBot + 16, C.muted, 10, 'left', false, MONO);
      dashLine(g, [tx0 - 8, tyTop], [tx1 + 10, tyTop], '#2C3643', 1);
      txt(g, 'h = 5 m', tx0, tyTop - 8, C.muted, 10, 'left', false, MONO);
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 2.4; g.beginPath();
      for (let i = -30; i <= 30; i++){
        const s = i/30, px = tcx + s*tw, py = tyBot - s*s*th;
        i === -30 ? g.moveTo(px, py) : g.lineTo(px, py);
      }
      g.stroke();
      const bx = tcx + p*tw, by = tyBot - yFrac*th - 9;
      ballAt(g, [bx, by], 8);
      txt(g, `v = ${f1(v, 1)} m/s`, bx, by - 16, C.red, 11, 'center', true, MONO);
      // Energy bars on right: K, U_g, E
      const bx0 = narrow ? w*.69 : w*.68, bw = narrow ? 22 : 30, gap = narrow ? 12 : 20, by0 = h*.24, bh = h*.52;
      [[K, C.red, 'K'], [Ug, C.ink, 'U_g'], [98, FGREY, 'E']].forEach(([val, col, lb], i) => {
        const x = bx0 + i*(bw + gap), barH = (val/98)*bh;
        g.fillStyle = '#28313C'; g.fillRect(x, by0, bw, bh);
        g.fillStyle = col; g.fillRect(x, by0 + bh - barH, bw, barH);
        txt(g, lb, x + bw/2, by0 + bh + 16, col, 11, 'center', true, MONO);
        txt(g, f1(val, 0), x + bw/2, by0 - 6, col, 10, 'center', true, MONO);
      });
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'E = K + U_g = const', si >= 0 ? `${String(si+1).padStart(2,'0')} / ${String(stops.length).padStart(2,'0')}` : '', t/TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i], 14, 14);
      g.globalAlpha = 1;
    };
  };

  /* pendulumEnergy practical (slides 7, 21–22): simple pendulum released from angle θ.
     h = L(1 − cos θ), U_g = mgh, v_B = √(2gh). Defaults match Lecture 8 Problem 3 (L = 2 m, θ = 54°, m = 0.6 kg → v_B = 4.0 m/s). */
  Lab.pendulumEnergy = function(el, o){
    const q = shell(el, `<canvas width="900" height="360" data-minh="270"></canvas><div class="ctrls">
      ${slider('th', 'release angle θ', 10, 90, 1, o.th ?? 54)}${slider('L', 'string L', .5, 4, .1, o.L ?? 2)}${slider('m', 'mass m', .2, 4, .2, o.m ?? .6)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      const th = +q('[data-k=th]').value, L = +q('[data-k=L]').value, m = +q('[data-k=m]').value;
      q('[data-o=th]').textContent = th + '°'; q('[data-o=L]').textContent = f1(L, 1) + ' m'; q('[data-o=m]').textContent = f1(m, 1) + ' kg';
      const rad = th*D2R, hh = L*(1 - Math.cos(rad)), Ug = m*9.8*hh, vB = Math.sqrt(2*9.8*hh);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const piv = [w*.48, 28], Lp = Math.min(h - 90, w*.36), bot = [piv[0], piv[1] + Lp];
      const A = [piv[0] + Lp*Math.sin(rad), piv[1] + Lp*Math.cos(rad)];
      // ceiling & vertical reference
      g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(piv[0] - 50, piv[1]); g.lineTo(piv[0] + 50, piv[1]); g.stroke();
      dashLine(g, piv, bot, '#596574', 1.2);
      // swing arc
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = '#3E4957'; g.lineWidth = 1.2;
      g.beginPath(); g.arc(piv[0], piv[1], Lp, Math.PI/2 - rad, Math.PI/2); g.stroke(); g.restore();
      // string to A and height h
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(...piv); g.lineTo(...A); g.stroke();
      dashLine(g, [piv[0], A[1]], A, '#3E4957', 1);
      dashLine(g, bot, [A[0] + 18, bot[1]], '#3E4957', 1);
      if (bot[1] - A[1] > 14){
        force(g, [A[0] + 14, bot[1]], [A[0] + 14, A[1]], C.ink, `h = ${f1(hh, 2)} m`, [A[0] + 22, (A[1] + bot[1])/2 + 4, 'left'], 0, 1, 1.8);
      }
      arcDeg(g, piv, 34, 270, 270 + th, C.muted, 1.2);
      txt(g, th + '°', piv[0] + 18, piv[1] + 50, C.muted, 11, 'left', true, MONO);
      // bottom ghost & v_B arrow
      g.save(); g.setLineDash([3, 3]); g.strokeStyle = '#788492'; g.lineWidth = 1.4; g.beginPath(); g.arc(bot[0], bot[1], 8, 0, 7); g.stroke(); g.restore();
      txt(g, 'B (U_g = 0)', bot[0], bot[1] + 24, C.muted, 11, 'center', true, MONO);
      force(g, [bot[0] - 10, bot[1]], [bot[0] - 58, bot[1]], C.red, `v_B = ${f1(vB, 2)} m/s`, [bot[0] - 64, bot[1] + 4, 'right'], 0, 1, 2.5);
      ballAt(g, A, 8);
      txt(g, 'A (v = 0)', A[0], A[1] - 16, C.ink, 11, 'center', true, MONO);
      q('.readout').innerHTML = `<div><b>height h = L(1 − cos θ)</b>${f1(hh, 2)} m</div><div><b>U<sub>g</sub> at A = mgh</b>${f1(Ug, 2)} J</div><div><b>speed at bottom v<sub>B</sub></b>${f1(vB, 2)} m/s</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>h = ${f1(L,1)}(1 − cos ${th}°) = ${f1(hh,2)} m. By E<sub>A</sub> = E<sub>B</sub>: mgh = ½mv<sub>B</sub>² → <b>v<sub>B</sub> = √(2gh) = ${f1(vB,2)} m/s</b>. Change mass m: U<sub>g</sub> changes, but v<sub>B</sub> stays identical (the mass cancels!).</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* rampFriction practical (slides 15, 19–20): crate slides down a rough ramp of height h and length d_r,
     then across a rough floor until it stops. Defaults match Lecture 8 Problem 2 (m = 3 kg, h = 0.5 m, d_r = 1 m, f = 5 N → v = 2.54 m/s, d_f = 1.93 m). */
  Lab.rampFriction = function(el, o){
    const q = shell(el, `<canvas width="900" height="330" data-minh="250"></canvas><div class="ctrls">
      ${slider('f', 'friction f', 0, 14, .5, o.f ?? 5)}${slider('h', 'ramp height h', .3, 2, .1, o.h ?? .5)}${slider('m', 'mass m', 1, 8, .5, o.m ?? 3)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      const f = +q('[data-k=f]').value, h0 = +q('[data-k=h]').value, m = +q('[data-k=m]').value;
      const dr = h0 / Math.sin(30 * D2R); // 30° ramp (for h = 0.5 m → dr = 1.0 m)
      q('[data-o=f]').textContent = f1(f, 1) + ' N'; q('[data-o=h]').textContent = f1(h0, 1) + ' m'; q('[data-o=m]').textContent = f1(m, 1) + ' kg';
      const Ei = m * 9.8 * h0, lossRamp = f * dr, Kbot = Ei - lossRamp;
      const stuck = Kbot <= 0, vbot = stuck ? 0 : Math.sqrt(2 * Kbot / m);
      const dfloor = stuck ? 0 : (f > 0 ? Kbot / f : Infinity);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const fy = h * .76, rx0 = 36, rx1 = w * .38, ryTop = fy - Math.min(h * .50, 40 + h0 * 52);
      // ramp + floor
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 2; g.beginPath(); g.moveTo(rx0, ryTop); g.lineTo(rx1, fy); g.lineTo(w - 24, fy); g.stroke();
      floorLine(g, rx1, w - 24, fy);
      txt(g, `h = ${f1(h0,1)} m`, rx0 - 2, (ryTop + fy)/2, C.muted, 11, 'left', true, MONO);
      // ghost at top, block at stop point
      block(g, rx0 + 18, ryTop - 8, 28, 18, 'i', 30*D2R);
      if (!stuck){
        const maxD = 8, stopX = f === 0 ? w - 42 : rx1 + Math.min(1, dfloor/maxD)*(w - 48 - rx1);
        block(g, stopX, fy - 11, 28, 18, f === 0 ? '→' : 'stop');
        if (f > 0) force(g, [rx1, fy + 22], [stopX, fy + 22], C.ink, `d = ${f1(dfloor, 2)} m`, [(rx1 + stopX)/2, fy + 38, 'center'], 0, 1, 1.8);
      } else {
        txt(g, 'friction is too large — crate never reaches the bottom!', w*.66, h*.44, C.red, 12, 'center', true, MONO);
      }
      // Energy bar breakdown at top right
      const bx = w*.52, bw = w*.42, by = 36;
      txt(g, `E_i = mgh = ${f1(Ei, 1)} J`, bx, by - 8, C.muted, 11, 'left', true, MONO);
      g.fillStyle = '#28313C'; g.fillRect(bx, by, bw, 14);
      const lFrac = Math.min(1, lossRamp/Ei);
      g.fillStyle = C.red; g.fillRect(bx, by, bw*lFrac, 14);
      g.fillStyle = C.ink; g.fillRect(bx + bw*lFrac, by, bw*(1 - lFrac), 14);
      txt(g, `ramp friction: −${f1(Math.min(Ei, lossRamp), 1)} J`, bx, by + 30, C.red, 11, 'left', false, MONO);
      txt(g, `K at bottom: ${f1(Math.max(0, Kbot), 1)} J`, bx + bw, by + 30, C.ink, 11, 'right', false, MONO);
      q('.readout').innerHTML = `<div><b>E<sub>i</sub> = mgh</b>${f1(Ei, 1)} J</div><div><b>v at bottom</b>${f1(vbot, 2)} m/s</div><div><b>floor slide d</b>${f === 0 ? '∞ (no friction)' : f1(dfloor, 2) + ' m'}</div>`;
      const msg = stuck ? `Friction loss on the 30° ramp (${f1(lossRamp,1)} J) exceeds E<sub>i</sub> = ${f1(Ei,1)} J, so the crate cannot slide down.`
        : f === 0 ? `No friction: all E<sub>i</sub> = ${f1(Ei,1)} J turns into K at the bottom (v = ${f1(vbot,2)} m/s), and it slides forever on the smooth floor.`
        : `On the ramp (d = ${f1(dr,2)} m): K<sub>bot</sub> = E<sub>i</sub> − f d = ${f1(Ei,1)} − ${f1(lossRamp,1)} = ${f1(Kbot,1)} J → <b>v = ${f1(vbot,2)} m/s</b>. On the floor: 0 − K<sub>bot</sub> = −f d<sub>floor</sub> → <b>d<sub>floor</sub> = ${f1(dfloor,2)} m</b>.`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>${msg}</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* powerLift practical (Lecture 9, slides 60–67): elevator lifted at constant speed v against gravity Mg and friction f.
     T = Mg + f (a = 0), P = T v in W, kW and hp (1 hp = 746 W). Defaults match Example 10 (M = 1800 kg, f = 4000 N, v = 3 m/s). */
  Lab.powerLift = function(el, o){
    const q = shell(el, `<canvas width="900" height="320" data-minh="240"></canvas><div class="ctrls">
      ${slider('M', 'total mass M', 600, 3000, 100, o.M ?? 1800)}${slider('f', 'friction f', 0, 8000, 500, o.f ?? 4000)}${slider('v', 'constant speed v', .5, 8, .5, o.v ?? 3)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      const M = +q('[data-k=M]').value, f = +q('[data-k=f]').value, v = +q('[data-k=v]').value;
      q('[data-o=M]').textContent = M + ' kg'; q('[data-o=f]').textContent = f + ' N'; q('[data-o=v]').textContent = f1(v, 1) + ' m/s';
      const W = M * 9.8, T = W + f, P = T * v, kw = P / 1000, hp = P / 746;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const cx = w * .34, cy = h * .54, bw = 64, bh = 54;
      // cable + elevator car
      g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, 16); g.lineTo(cx, cy - bh/2); g.stroke();
      txt(g, 'motor', cx, 12, C.muted, 11, 'center', true, MONO);
      block(g, cx, cy, bw, bh, M + ' kg');
      // force arrows (scaled to Tmax = 37400 N)
      const K = (h * .30) / 38000;
      const tL = Math.max(24, T * K), wL = Math.max(18, W * K), fL = f * K;
      force(g, [cx, cy - bh/2], [cx, cy - bh/2 - tL], C.ink, `T = ${Math.round(T)} N`, [cx + 12, cy - bh/2 - tL*.6, 'left'], 8, 1, 3);
      force(g, [cx - 12, cy + bh/2], [cx - 12, cy + bh/2 + wL], FGREY, `Mg`, [cx - 20, cy + bh/2 + wL*.7, 'right'], 0, 1, 2.4);
      if (f > 0) force(g, [cx + 12, cy + bh/2], [cx + 12, cy + bh/2 + Math.max(14, fL)], C.red, `f`, [cx + 22, cy + bh/2 + Math.max(14, fL)*.7, 'left'], 0, 1, 2.4);
      // velocity arrow beside car
      force(g, [cx + bw/2 + 24, cy + 16], [cx + bw/2 + 24, cy - 22], C.red, `v = ${f1(v,1)} m/s`, [cx + bw/2 + 32, cy, 'left'], 0, 1, 2.5);
      // Power bar on right
      const bx = w * .62, bwP = w * .32, by = h * .44;
      txt(g, `P = T · v = ${f1(kw, 1)} kW (${f1(hp, 1)} hp)`, bx, by - 10, C.ink, 12, 'left', true, MONO);
      g.fillStyle = '#28313C'; g.fillRect(bx, by, bwP, 16);
      g.fillStyle = C.red; g.fillRect(bx, by, bwP * Math.min(1, kw / 220), 16);
      txt(g, 'constant speed → a = 0 → T = Mg + f', bx, by + 36, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>tension T = Mg + f</b>${Math.round(T).toLocaleString('en-US')} N</div><div><b>power P = T v</b>${f1(kw, 2)} kW</div><div><b>in horsepower</b>${f1(hp, 1)} hp</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>Constant speed means a = 0, so T = Mg + f = ${Math.round(W).toLocaleString('en-US')} + ${f.toLocaleString('en-US')} = <b>${Math.round(T).toLocaleString('en-US')} N</b>. Since T and v both point up, P = T v = <b>${f1(kw, 2)} kW</b> (${f1(hp, 1)} hp). Double the speed v → double the required power!</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ================= Probability & Statistics ================= */
  function die(g, cx, cy, s, n, col){ // small die face with n pips
    const r = s*.18, x = cx-s/2, y = cy-s/2; g.save(); g.strokeStyle = col; g.lineWidth = 1.4; g.fillStyle = '#101419';
    g.beginPath(); g.roundRect ? g.roundRect(x,y,s,s,r) : g.rect(x,y,s,s); g.fill(); g.stroke();
    const P = {1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]}[n];
    g.fillStyle = col; P.forEach(([i,j]) => { g.beginPath(); g.arc(x+s*(.25+i*.25), y+s*(.25+j*.25), s*.085, 0, 7); g.fill(); }); g.restore();
  }
  const RED_FILL = 'rgba(147,64,74,.55)';
  const setStr = a => a.length ? '{' + a.join(', ') + '}' : '∅';

  /* ---------- diceGrid: two dice, 36 outcomes (x, y); an event lights up, optional complement ---------- */
  Lab.diceGrid = function(el, o){
    const R = (o.rules || [['x + y &lt; 8','x+y<8'], ['x &gt; y','x>y'], ['x + y = 10','x+y==10'], ['x + y &gt; 8','x+y>8'], ['a 2 on either die','x==2||y==2'], ['x &gt; 4','x>4']])
      .map(([l,e]) => [l, new Function('x','y','return ' + e)]);
    let ri = o.rule || 0, comp = !!o.complement;
    const q = shell(el, `<div class="choices">${R.map((r,i) => `<button class="ghost" type="button" data-i="${i}">E: ${r[0]}</button>`).join('')}</div>
      <div class="choices"><button class="ghost" type="button" data-c>Show the complement E′</button></div>
      <canvas width="900" height="400" data-minh="330"></canvas><div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ri = +b.dataset.i; draw(); });
    q('[data-c]').onclick = () => { comp = !comp; draw(); };
    function draw(){
      el.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === ri)); q('[data-c]').classList.toggle('on', comp);
      const f = R[ri][1], [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const cs = Math.min((w-80)/6, (h-80)/6, 58), X0 = 70, Y0 = 70, shown = [];
      txt(g,'2nd die (y) →',X0,16,C.red,12,'left',true,MONO); g.save(); g.translate(14,Y0); g.rotate(Math.PI/2); txt(g,'1st die (x) →',0,0,C.ink,12,'left',true,MONO); g.restore();
      const ds = Math.min(26, cs*.5); for (let k = 1; k <= 6; k++){ die(g,X0+(k-.5)*cs,Y0-ds/2-8,ds,k,C.red); die(g,X0-ds/2-8,Y0+(k-.5)*cs,ds,k,C.ink); }
      let n = 0;
      for (let x = 1; x <= 6; x++) for (let y = 1; y <= 6; y++){
        const inE = !!f(x,y); if (inE) n++; const on = comp ? !inE : inE; if (on) shown.push(`(${x},${y})`);
        const cx = X0+(y-1)*cs, cy = Y0+(x-1)*cs;
        if (on){ g.save(); g.shadowColor = C.red; g.shadowBlur = 8; g.fillStyle = RED_FILL; g.fillRect(cx+2,cy+2,cs-4,cs-4); g.restore(); }
        else { g.fillStyle = '#1F2630'; g.fillRect(cx+2,cy+2,cs-4,cs-4); }
        g.strokeStyle = on ? C.red : C.soft; g.lineWidth = 1; g.strokeRect(cx+2.5,cy+2.5,cs-5,cs-5);
        txt(g,`${x},${y}`,cx+cs/2,cy+cs/2+4,on ? C.ink : '#4E5A69',Math.max(10,cs*.24),'center',false,MONO);
      }
      const name = comp ? 'E′' : 'E', cnt = comp ? 36-n : n;
      if (w >= 560){ const rx = X0 + 6*cs + 40;
        txt(g,'n(S) = 36',rx,Y0+20,C.muted,14,'left',false,MONO);
        txt(g,`n(E) = ${n}`,rx,Y0+56,comp ? '#788492' : C.ink,22,'left',true,MONO);
        txt(g,`n(E′) = ${36-n}`,rx,Y0+92,comp ? C.ink : '#788492',22,'left',true,MONO);
        if (comp) txt(g,`${n} + ${36-n} = 36`,rx,Y0+130,C.red,16,'left',true,MONO); }
      q('.readout').innerHTML = `<div><b>${name} = ${comp ? 'not (' + R[ri][0] + ')' : R[ri][0]}</b>${cnt} of 36 outcomes</div><div style="flex-basis:100%"><b>${name}</b><span style="font-family:var(--mono);font-size:12.5px">${setStr(shown)}</span></div>`;
      q('[data-verdict]').innerHTML = `<div>` + (comp
        ? `E′ holds every outcome of S that is <b>not</b> in E. E and E′ share nothing and together fill S: ${n} + ${36-n} = 36.`
        : `An event is a <b>subset</b> of S: here ${n} of the 36 outcomes make "${R[ri][0]}" true.`) + `</div>`;
    }
    addEventListener('resize', draw); draw();
  };

  /* ---------- Venn helpers ---------- */
  function vennFill(g, op, A, B, rect, alpha=1){
    const circ = (c) => { g.moveTo(c[0]+c[2],c[1]); g.arc(c[0],c[1],c[2],0,Math.PI*2); };
    g.save(); g.globalAlpha *= alpha; g.fillStyle = RED_FILL; g.shadowColor = C.red; g.shadowBlur = 12;
    if (op === 'and' || op === 'minus'){ g.beginPath(); circ(A); g.clip(); }
    g.beginPath();
    if (op === 'and') { circ(B); g.fill(); }
    else if (op === 'or') { circ(A); circ(B); g.fill(); }
    else if (op === 'notA') { g.rect(...rect); circ(A); g.fill('evenodd'); }
    else if (op === 'minus') { g.rect(...rect); circ(B); g.fill('evenodd'); }
    g.restore();
  }
  function vennLines(g, A, B, rect){
    g.strokeStyle = '#4E5A69'; g.lineWidth = 1; g.strokeRect(...rect); txt(g,'S',rect[0]+10,rect[1]+18,'#788492',14,'left',true,MONO);
    g.lineWidth = 2; g.strokeStyle = C.ink; g.beginPath(); g.arc(A[0],A[1],A[2],0,7); g.stroke();
    g.strokeStyle = C.red; g.beginPath(); g.arc(B[0],B[1],B[2],0,7); g.stroke();
    txt(g,'A',A[0]-A[2]*.72,A[1]-A[2]*.72,C.ink,15,'center',true,MONO); txt(g,'B',B[0]+B[2]*.72,B[1]-B[2]*.72,C.red,15,'center',true,MONO);
  }

  /* ---------- vennDie: one die, S = {1..6}; pick A, B and an operation ---------- */
  Lab.vennDie = function(el, o){
    const EV = o.events || [['even',[2,4,6]], ['odd',[1,3,5]], ['greater than 3',[4,5,6]], ['divisible by 3',[3,6]], ['less than 3',[1,2]]];
    const OPS = [['and','A ∩ B'], ['or','A ∪ B'], ['notA','A′'], ['minus','A − B']];
    let a = o.a ?? 0, b = o.b ?? 2, op = o.op || 'and';
    const row = (k, lab) => `<div class="choices"><b style="align-self:center;min-width:22px;color:${k === 'a' ? C.ink : C.red}">${lab}</b>${EV.map((e,i) => `<button class="ghost" type="button" data-${k}="${i}">${e[0]}</button>`).join('')}</div>`;
    const q = shell(el, row('a','A') + row('b','B') + `<div class="choices"><b style="align-self:center;min-width:22px;color:${C.muted}">→</b>${OPS.map(([k,l]) => `<button class="ghost" type="button" data-op="${k}">${l}</button>`).join('')}</div>
      <canvas width="900" height="360" data-minh="260"></canvas><div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    el.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.a) a = +t.dataset.a; else if (t.dataset.b) b = +t.dataset.b; else if (t.dataset.op) op = t.dataset.op; else return; draw(); });
    function draw(){
      el.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('on', +x.dataset.a === a));
      el.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', +x.dataset.b === b));
      el.querySelectorAll('[data-op]').forEach(x => x.classList.toggle('on', x.dataset.op === op));
      const SA = EV[a][1], SB = EV[b][1], inA = n => SA.includes(n), inB = n => SB.includes(n), S = [1,2,3,4,5,6];
      const both = S.filter(n => inA(n) && inB(n)), res = S.filter(n => op === 'and' ? inA(n) && inB(n) : op === 'or' ? inA(n) || inB(n) : op === 'notA' ? !inA(n) : inA(n) && !inB(n));
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const rect = [16,16,w-32,h-32], cy = h/2 + 6, r = Math.min(h*.33, w*.18), apart = !both.length;
      const A = [w/2 - r*(apart ? 1.18 : .6), cy, r], B = [w/2 + r*(apart ? 1.18 : .6), cy, r];
      vennFill(g, op, A, B, rect); vennLines(g, A, B, rect);
      const place = (list, x) => list.forEach((n,k) => txt(g, n, x, cy + (k-(list.length-1)/2)*24 + 6, res.includes(n) ? C.ink : '#5E6A79', 18, 'center', true, MONO));
      place(S.filter(n => inA(n) && !inB(n)), apart ? A[0] : A[0] - r*.45);
      place(both, w/2);
      place(S.filter(n => inB(n) && !inA(n)), apart ? B[0] : B[0] + r*.45);
      const spots = [[w/2, 40], [44, h-30], [w-44, h-30], [w/2, h-26], [w-44, 40], [70, 40]];
      S.filter(n => !inA(n) && !inB(n)).forEach((n,k) => txt(g, n, spots[k][0], spots[k][1], res.includes(n) ? C.ink : '#5E6A79', 18, 'center', true, MONO));
      const opName = OPS.find(x => x[0] === op)[1];
      q('.readout').innerHTML = `<div><b>A (${EV[a][0]})</b>${setStr(SA)}</div><div><b>B (${EV[b][0]})</b>${setStr(SB)}</div><div><b>${opName}</b><span style="color:${C.red}">${setStr(res)}</span></div>`;
      q('[data-verdict]').innerHTML = `<div>` + (apart
        ? `A ∩ B = ∅: A and B have no outcomes in common, so they are <b>mutually exclusive (disjoint)</b>. They can't happen together.`
        : { and: `A ∩ B = the outcomes in A <b>and</b> in B (the common ones).`, or: `A ∪ B = everything in A <b>or</b> B or both. A repeated outcome is written only once.`,
            notA: `A′ = everything in S that is <b>not</b> in A.`, minus: `A − B = the outcomes in A but <b>not</b> in B (A without A ∩ B).` }[op]) + `</div>`;
    }
    addEventListener('resize', draw); draw();
  };

  /* tree diagram: coin, then a 2nd coin (after H) or a die (after T); each path = one outcome */
  Anim.treeDiagram = function(cv, o){
    const KIDS = [['H',['H','T']], ['T',['1','2','3','4','5','6']]];
    const SEG = [ {k:'stop', d:1.6, card:'Draw a tree one stage at a time'},
                  {k:'grow1', d:1.4},
                  {k:'stop', d:1.8, card:'Stage 1: the coin gives H or T'},
                  {k:'grow2', d:1.8},
                  {k:'trace', d:3.6},
                  {k:'stop', d:2.2, card:'Each path from start to end = one outcome'},
                  {k:'stop', d:2.6, card:'8 outcomes: S = {HH, HT, T1, T2, T3, T4, T5, T6}'},
                  {k:'fade', d:.6} ];
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    const leaves = []; KIDS.forEach(([p,ks]) => ks.forEach(k => leaves.push([p,k])));
    const edge = (g,x1,y1,x2,y2,p,col,lw) => { if (p <= 0) return; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x1+(x2-x1)*p, y1+(y2-y1)*p); g.stroke(); };
    return function draw(T){
      const [g,w,h] = fit(cv); const t = T % TOTAL;
      let acc = 0, seg = SEG[0], u = 0, idx = 0;
      for (let i = 0; i < SEG.length; i++){ if (t < acc + SEG[i].d){ seg = SEG[i]; idx = i; u = (t-acc)/SEG[i].d; break; } acc += SEG[i].d; }
      const p1 = idx > 1 ? 1 : idx === 1 ? ease(u) : 0, p2 = idx > 3 ? 1 : idx === 3 ? ease(u) : 0;
      const traced = idx > 4 ? 8 : idx === 4 ? Math.min(8, u*8.6) : 0, alpha = seg.k === 'fade' ? 1-u : 1;
      const narrow = w < 560, top = 68, bot = h - 40;
      const x0 = w*.08, x1 = w*(narrow ? .3 : .26), x2 = w*(narrow ? .56 : .46), xl = x2 + 14;
      const ly = leaves.map((_,i) => top + (bot-top)*i/7), ny = [ (ly[0]+ly[1])/2, (ly[2]+ly[7])/2 ], y0 = (ny[0]+ny[1])/2;
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h); g.globalAlpha = alpha;
      txt(g,'stage 1',x1,top-14,'#54606F',10,'center',false,MONO); txt(g,'stage 2',x2,top-14,'#54606F',10,'center',false,MONO);
      if (!narrow) txt(g,'outcomes',xl+40,top-14,'#54606F',10,'center',false,MONO);
      KIDS.forEach(([p], i) => edge(g,x0,y0,x1,ny[i],p1,'#687483',1.5));
      leaves.forEach(([p], i) => edge(g,x1,ny[p === 'H' ? 0 : 1],x2,ly[i],p2,'#687483',1.5));
      const cur = Math.floor(traced);
      if (idx === 4 && cur < 8){ const i = cur, pi = leaves[i][0] === 'H' ? 0 : 1;
        g.save(); g.shadowColor = C.red; g.shadowBlur = 10; edge(g,x0,y0,x1,ny[pi],1,C.red,2.5); edge(g,x1,ny[pi],x2,ly[i],1,C.red,2.5); g.restore(); }
      const dot = (x,y,col,r=4) => { g.fillStyle = col; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
      g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 10; dot(x0,y0,C.ink,6); g.restore(); txt(g,'start',x0,y0+20,'#75818F',11,'center',false,MONO);
      if (p1 >= 1) KIDS.forEach(([p], i) => { dot(x1,ny[i],C.ink); txt(g,p,x1,ny[i]-9,C.ink,14,'center',true,MONO); });
      if (p2 >= 1) leaves.forEach(([p,k], i) => { dot(x2,ly[i],'#818D9B',3); txt(g,k,x2-10,ly[i]+4,'#818D9B',12,'right',false,MONO); });
      leaves.forEach(([p,k], i) => { if (i < traced) txt(g,p+k,xl,ly[i]+5,i === cur && idx === 4 ? C.red : C.ink,14,'left',true,MONO); });
      if (!narrow && traced > 0) txt(g,'n = ' + Math.min(8, Math.ceil(traced)),w*.8,h*.42,C.ink,28,'center',true,MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'tree diagram', si >= 0 ? `0${si+1} / 0${stops.length}` : '', t/TOTAL, 't = ' + t.toFixed(2) + ' s');
      if (seg.k === 'stop'){ g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, h - (narrow ? 92 : 74)); g.globalAlpha = 1; }
    };
  };

  /* Venn operations: disjoint → overlap (∩) → union (∪) → complement (′) */
  Anim.vennOps = function(cv, o){
    const SEG = [ {k:'stop', d:2.2, s:0, card:'No common outcomes: A ∩ B = ∅, so A and B are mutually exclusive'},
                  {k:'move', d:2.0},
                  {k:'stop', d:2.2, s:1, op:'and', card:'The overlap is A ∩ B: A and B happen together'},
                  {k:'stop', d:2.2, s:1, op:'or', card:'A ∪ B: A happens, B happens, or both'},
                  {k:'stop', d:2.2, s:1, op:'notA', card:'A′: everything in S that is not in A'},
                  {k:'fade', d:.6, s:1, op:'notA'} ];
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    return function draw(T){
      const [g,w,h] = fit(cv); const t = T % TOTAL;
      let acc = 0, seg = SEG[0], u = 0;
      for (const S of SEG){ if (t < acc + S.d){ seg = S; u = (t-acc)/S.d; break; } acc += S.d; }
      const s = seg.k === 'move' ? ease(u) : seg.s, alpha = seg.k === 'fade' ? 1-u : 1, narrow = w < 560;
      const top = 40, rect = [w*.08, top, w*.84, h-top-34], cy = top + rect[3]/2;
      const r = Math.min(rect[3]*.4, w*.17), off = r*(1.3 - .7*s), A = [w/2-off, cy, r], B = [w/2+off, cy, r];
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h); g.globalAlpha = alpha;
      if (seg.op) vennFill(g, seg.op, A, B, rect, Math.min(1, u*4) * (seg.k === 'fade' ? 1 : 1));
      vennLines(g, A, B, rect);
      if (seg.op) txt(g, {and:'A ∩ B', or:'A ∪ B', notA:'A′'}[seg.op], rect[0]+rect[2]-12, rect[1]+20, C.red, 15, 'right', true, MONO);
      g.globalAlpha = 1;
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'operations with events', si >= 0 ? `0${si+1} / 0${stops.length}` : '', t/TOTAL, 't = ' + t.toFixed(2) + ' s');
      if (seg.k === 'stop'){ g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, 34); g.globalAlpha = 1; }
    };
  };

  /* countSlots practical (P&S Lecture 2): visual slots for Permutation nPr, Repetition n^r, Combination nCr, Circular (n−1)!.
     No amber (P&S rule): white = slots/choices, red = result/division. */
  Lab.countSlots = function(el, o){
    const grp = (opts) => `<div class="pick"><span>rule</span>` + opts.map(([v, s], i) => `<button type="button" class="ghost${i ? '' : ' on'}" data-m="${v}">${s}</button>`).join('') + '</div>';
    const q = shell(el, `<div class="ctrls" style="margin-bottom:8px">${grp([['perm','Permutation nPr'],['rep','With repetition n^r'],['comb','Combination nCr'],['circ','Circular (n−1)!']])}</div>
      <canvas width="900" height="290" data-minh="230"></canvas><div class="ctrls">
      ${slider('n', 'objects n', 3, 10, 1, o.n ?? 5)}${slider('r', 'slots r', 1, 5, 1, o.r ?? 3)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), fact = k => { let s = 1; for (let i = 2; i <= k; i++) s *= i; return s; };
    let mode = 'perm';
    function draw(){
      const n = +q('[data-k=n]').value;
      let r = +q('[data-k=r]').value;
      if (mode !== 'rep' && mode !== 'circ' && r > n){ r = n; q('[data-k=r]').value = r; }
      q('[data-o=n]').textContent = String(n); q('[data-o=r]').textContent = mode === 'circ' ? 'all n' : String(r);
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      let ans = 0, expr = '', note = '';
      if (mode === 'circ'){
        ans = fact(n - 1); expr = `(${n} − 1)! = ${n - 1}!`;
        const cx = w / 2, cy = h * .52, R = Math.min(w * .24, h * .34);
        g.strokeStyle = '#596574'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
        for (let i = 0; i < n; i++){
          const a = -Math.PI/2 + i * (2*Math.PI/n), sx = cx + R*Math.cos(a), sy = cy + R*Math.sin(a);
          g.fillStyle = i === 0 ? C.red : '#222934'; g.strokeStyle = i === 0 ? C.red : C.ink; g.lineWidth = 1.6;
          g.beginPath(); g.arc(sx, sy, 15, 0, 7); g.fill(); g.stroke();
          txt(g, i === 0 ? 'fix' : String(n - i), sx, sy + 4, i === 0 ? '#171C23' : C.ink, 11, 'center', true, MONO);
        }
        txt(g, '1 fixed seat · remaining (n − 1) seats arranged in (n − 1)! ways', w/2, h - 16, C.muted, 11, 'center', false, MONO);
        note = `Fix one object to remove rotations, then arrange the remaining ${n - 1} objects: (${n} − 1)! = <b>${ans.toLocaleString('en-US')}</b> ways.`;
      } else {
        const bw = Math.min(72, (w - 80) / r - 18), bh = 56, gap = 22, totW = r * bw + (r - 1) * gap, x0 = (w - totW) / 2, cy = h * .44;
        const vals = [];
        for (let i = 0; i < r; i++){
          const v = mode === 'rep' ? n : n - i; vals.push(v);
          const x = x0 + i * (bw + gap);
          g.fillStyle = '#222934'; g.strokeStyle = C.ink; g.lineWidth = 1.6;
          g.beginPath(); g.rect(x, cy - bh/2, bw, bh); g.fill(); g.stroke();
          txt(g, String(v), x + bw/2, cy + 7, C.ink, 20, 'center', true, MONO);
          txt(g, `slot ${i + 1}`, x + bw/2, cy - bh/2 - 10, C.muted, 10, 'center', false, MONO);
          if (i < r - 1) txt(g, '×', x + bw + gap/2, cy + 6, C.muted, 16, 'center', true, MONO);
        }
        const prod = vals.reduce((a, b) => a * b, 1);
        if (mode === 'perm'){
          ans = prod; expr = `${n}P${r} = ${vals.join(' × ')}`;
          note = `Order matters, no repetition: choices drop by 1 each slot (${vals.join(' × ')}) = <b>${ans.toLocaleString('en-US')}</b>.`;
        } else if (mode === 'rep'){
          ans = Math.pow(n, r); expr = `${n}^${r} = ${vals.join(' × ')}`;
          note = `Order matters, repetition allowed: every slot keeps all ${n} choices → ${n}<sup>${r}</sup> = <b>${ans.toLocaleString('en-US')}</b>.`;
        } else {
          const rf = fact(r); ans = Math.round(prod / rf); expr = `${n}C${r} = ${prod} / ${r}!`;
          g.strokeStyle = C.red; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x0, cy + bh/2 + 18); g.lineTo(x0 + totW, cy + bh/2 + 18); g.stroke();
          txt(g, `÷ ${r}! = ${rf}  (order doesn't matter)`, w/2, cy + bh/2 + 40, C.red, 12, 'center', true, MONO);
          note = `Order does NOT matter: divide the ${prod.toLocaleString('en-US')} ordered arrangements by ${r}! = ${rf} duplicate orderings → <b>${ans.toLocaleString('en-US')}</b>.`;
        }
      }
      q('.readout').innerHTML = `<div><b>formula</b>${expr}</div><div><b>total ways</b>${ans.toLocaleString('en-US')}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>${note}</div>`;
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b){ mode = b.dataset.m; draw(); } });
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* bayesTree practical (P&S Lecture 4): 2-cause probability tree → Total Probability P(D) → Bayes reversal P(C|D).
     Defaults match Section 5 Ex 2.101/2.103 (P(C) = 0.05, P(D|C) = 0.78, P(D|C') = 0.06 → P(D) = 0.096, P(C|D) = 0.406). */
  Lab.bayesTree = function(el, o){
    const q = shell(el, `<canvas width="900" height="310" data-minh="240"></canvas><div class="ctrls">
      ${slider('pc', 'prior P(C)', .01, .50, .01, o.pc ?? .05)}${slider('pdc', 'P(D | C)', .10, .99, .01, o.pdc ?? .78)}${slider('pdnc', "P(D | C')", .01, .50, .01, o.pdnc ?? .06)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      const pc = +q('[data-k=pc]').value, pdc = +q('[data-k=pdc]').value, pdnc = +q('[data-k=pdnc]').value;
      const pnc = 1 - pc, b1 = pc * pdc, b2 = pnc * pdnc, pd = b1 + b2, post = b1 / pd;
      q('[data-o=pc]').textContent = pc.toFixed(2); q('[data-o=pdc]').textContent = pdc.toFixed(2); q('[data-o=pdnc]').textContent = pdnc.toFixed(2);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, x0 = 26, x1 = w * .30, x2 = w * .62, yMid = h * .50, y1 = h * .28, y2 = h * .72;
      // root → C and C'
      g.strokeStyle = C.red; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x0, yMid); g.lineTo(x1, y1); g.lineTo(x2, y1); g.stroke();
      g.strokeStyle = '#788492'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x0, yMid); g.lineTo(x1, y2); g.lineTo(x2, y2); g.stroke();
      [[x0, yMid, C.ink], [x1, y1, C.red], [x2, y1, C.red], [x1, y2, '#9DA8B5'], [x2, y2, '#9DA8B5']].forEach(([px, py, col]) => {
        g.fillStyle = col; g.beginPath(); g.arc(px, py, 4.5, 0, 7); g.fill();
      });
      txt(g, `C (${pc.toFixed(2)})`, (x0 + x1)/2 - 4, (yMid + y1)/2 - 8, C.red, narrow ? 11 : 12, 'center', true, MONO);
      txt(g, `C' (${pnc.toFixed(2)})`, (x0 + x1)/2 - 4, (yMid + y2)/2 + 16, C.muted, narrow ? 11 : 12, 'center', true, MONO);
      txt(g, `P(D|C) = ${pdc.toFixed(2)}`, (x1 + x2)/2, y1 - 10, C.red, narrow ? 11 : 12, 'center', true, MONO);
      txt(g, `P(D|C') = ${pdnc.toFixed(2)}`, (x1 + x2)/2, y2 - 10, C.muted, narrow ? 11 : 12, 'center', true, MONO);
      txt(g, `P(C ∩ D) = ${b1.toFixed(4)}`, x2 + 10, y1 + 4, C.red, narrow ? 11 : 12, 'left', true, MONO);
      txt(g, `P(C' ∩ D) = ${b2.toFixed(4)}`, x2 + 10, y2 + 4, C.ink, narrow ? 11 : 12, 'left', true, MONO);
      txt(g, `red branch ÷ (red + grey) = P(C | D) = ${(post * 100).toFixed(1)}%`, w/2, h - 16, C.red, narrow ? 11 : 12, 'center', true, MONO);
      q('.readout').innerHTML = `<div><b>P(C ∩ D)</b>${b1.toFixed(4)}</div><div><b>total P(D)</b>${pd.toFixed(4)}</div><div><b>posterior P(C | D)</b>${post.toFixed(4)} (${(post*100).toFixed(1)}%)</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>Total probability: P(D) = ${b1.toFixed(4)} + ${b2.toFixed(4)} = <b>${pd.toFixed(4)}</b>. Reversing with Bayes' rule: P(C | D) = ${b1.toFixed(4)} / ${pd.toFixed(4)} = <b>${post.toFixed(4)}</b> (${(post*100).toFixed(1)}%). Notice how even a small false-positive rate P(D | C') can outweigh a rare prior P(C)!</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* discreteDist practical (P&S Lecture 7): interactive Binomial B(n, p) & Poisson(λ) PMF bar chart (white/red/grey, no amber). */
  Lab.discreteDist = function(el, o){
    let mode = o.mode || 'binom';
    const q = shell(el, `<div class="choices" style="margin-bottom:8px">
        <button class="ghost" type="button" data-m="binom">Binomial B(n, p)</button>
        <button class="ghost" type="button" data-m="pois">Poisson (λ)</button></div>
      <canvas width="900" height="300" data-minh="240"></canvas><div class="ctrls">
      <div data-b>${slider('n', 'trials n', 1, 20, 1, o.n ?? 10)}</div>
      <div data-b>${slider('p', 'success prob p', .05, .95, .05, o.p ?? .5)}</div>
      <div data-po style="display:none">${slider('lam', 'average rate λ', .5, 12, .5, o.lam ?? 4)}</div>
      ${slider('k', 'highlight x = k', 0, 20, 1, o.k ?? 3)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), slK = q('[data-k=k]');
    const fact = m => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
    const nCr = (n, r) => fact(n) / (fact(r) * fact(n - r));
    function syncUI(){
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      el.querySelectorAll('[data-b]').forEach(d => d.style.display = mode === 'binom' ? '' : 'none');
      el.querySelectorAll('[data-po]').forEach(d => d.style.display = mode === 'pois' ? '' : 'none');
      const maxK = mode === 'binom' ? +q('[data-k=n]').value : 20;
      slK.max = maxK; if (+slK.value > maxK) slK.value = maxK;
    }
    function draw(){
      syncUI();
      const n = +q('[data-k=n]').value, p = +q('[data-k=p]').value, lam = +q('[data-k=lam]').value, k = +slK.value;
      q('[data-o=n]').textContent = n; q('[data-o=p]').textContent = p.toFixed(2);
      q('[data-o=lam]').textContent = lam.toFixed(1); q('[data-o=k]').textContent = k;
      const maxX = mode === 'binom' ? n : Math.min(24, Math.max(12, Math.ceil(lam + 4 * Math.sqrt(lam))));
      const probs = [];
      for (let x = 0; x <= maxX; x++){
        probs.push(mode === 'binom' ? nCr(n, x) * Math.pow(p, x) * Math.pow(1 - p, n - x) : Math.exp(-lam) * Math.pow(lam, x) / fact(x));
      }
      const mu = mode === 'binom' ? n * p : lam;
      const vr = mode === 'binom' ? n * p * (1 - p) : lam;
      const sd = Math.sqrt(vr);
      const pk = k <= maxX ? probs[k] : 0;
      let ple = 0; for (let x = 0; x <= Math.min(k, maxX); x++) ple += probs[x];
      const pge = Math.max(0, 1 - ple + pk);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const L = 44, R = w - 18, T = 26, B = h - 38, pw = R - L, ph = B - T;
      const maxP = Math.max(.2, ...probs) * 1.15;
      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, B); g.lineTo(R, B); g.moveTo(L, T); g.lineTo(L, B); g.stroke();
      const step = pw / (maxX + 1), bw = Math.max(4, Math.min(28, step * .68));
      for (let x = 0; x <= maxX; x++){
        const cx = L + (x + .5) * step, bh = (probs[x] / maxP) * ph, hit = x === k;
        g.fillStyle = hit ? C.red : '#596574';
        if (hit){ g.save(); g.shadowColor = C.red; g.shadowBlur = 10; g.fillRect(cx - bw/2, B - bh, bw, bh); g.restore(); }
        else g.fillRect(cx - bw/2, B - bh, bw, bh);
        if (maxX <= 14 || x % 2 === 0 || hit) txt(g, String(x), cx, B + 16, hit ? C.red : C.muted, 10, 'center', hit, MONO);
      }
      const mx = L + (mu + .5) * step;
      if (mx >= L && mx <= R){
        g.save(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.setLineDash([5, 4]);
        g.beginPath(); g.moveTo(mx, T); g.lineTo(mx, B); g.stroke(); g.restore();
        txt(g, `μ = ${mu.toFixed(2)}`, Math.min(R - 36, Math.max(L + 36, mx)), T - 8, C.ink, 11, 'center', true, MONO);
      }
      txt(g, maxP.toFixed(2), L - 6, T + 6, C.muted, 10, 'right', false, MONO);
      txt(g, '0', L - 6, B + 3, C.muted, 10, 'right', false, MONO);
      q('.readout').innerHTML = `<div><b>mean μ</b>${mu.toFixed(2)}</div><div><b>variance σ²</b>${vr.toFixed(3)}</div><div><b>SD σ</b>${sd.toFixed(3)}</div>`
        + `<div><b>P(X = ${k})</b><span style="color:${C.red}">${pk.toFixed(4)}</span></div><div><b>P(X ≤ ${k})</b>${ple.toFixed(4)}</div><div><b>P(X ≥ ${k})</b>${pge.toFixed(4)}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>` + (mode === 'binom'
        ? `Binomial B(${n}, ${p.toFixed(2)}): μ = np = <b>${mu.toFixed(2)}</b>, σ² = npq = <b>${vr.toFixed(3)}</b>. Highlighted red bar: P(X = ${k}) = <b>${pk.toFixed(4)}</b>.`
        : `Poisson(λ = ${lam.toFixed(1)}): mean and variance are both λ = <b>${lam.toFixed(1)}</b> (σ = √λ = ${sd.toFixed(3)}). Highlighted red bar: P(X = ${k}) = <b>${pk.toFixed(4)}</b>.`) + `</div>`;
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b){ mode = b.dataset.m; draw(); } });
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* normalCurve practical (P&S Lecture 8): interactive N(μ, σ) bell curve with z-scores and shaded area P(a < X < b) (white/red/grey, no amber). */
  Lab.normalCurve = function(el, o){
    const q = shell(el, `<canvas width="900" height="290" data-minh="230"></canvas><div class="ctrls">
      ${slider('mu', 'mean μ', 20, 80, 5, o.mu ?? 50)}${slider('sd', 'std dev σ', 4, 20, 1, o.sd ?? 10)}
      ${slider('a', 'lower bound a', 0, 100, 1, o.a ?? 45)}${slider('b', 'upper bound b', 0, 100, 1, o.b ?? 62)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function erf(x){
      const s = x < 0 ? -1 : 1; x = Math.abs(x);
      const t = 1 / (1 + .3275911 * x);
      const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - .284496736)*t + .254829592)*t * Math.exp(-x*x);
      return s * y;
    }
    const phi = z => .5 * (1 + erf(z / Math.SQRT2));
    const pdf = (x, mu, sd) => Math.exp(-.5 * Math.pow((x - mu) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI));
    function draw(){
      const mu = +q('[data-k=mu]').value, sd = +q('[data-k=sd]').value;
      let a = +q('[data-k=a]').value, b = +q('[data-k=b]').value;
      if (a > b){ const tmp = a; a = b; b = tmp; }
      q('[data-o=mu]').textContent = mu; q('[data-o=sd]').textContent = sd;
      q('[data-o=a]').textContent = a; q('[data-o=b]').textContent = b;
      const z1 = (a - mu) / sd, z2 = (b - mu) / sd;
      const p1 = phi(z1), p2 = phi(z2), pMid = Math.max(0, p2 - p1);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const L = 34, R = w - 24, T = 28, B = h - 38, pw = R - L, ph = B - T;
      const xmin = 0, xmax = 100, peak = pdf(mu, mu, sd), ymax = Math.max(peak, 1 / (6 * Math.sqrt(2 * Math.PI))) * 1.12;
      const X = x => L + ((x - xmin) / (xmax - xmin)) * pw;
      const Y = y => B - (y / ymax) * ph;
      // shaded region [a, b]
      g.fillStyle = 'rgba(231,119,111,.28)'; g.beginPath(); g.moveTo(X(a), B);
      for (let i = 0; i <= 120; i++){ const x = a + (b - a) * (i / 120); g.lineTo(X(x), Y(pdf(x, mu, sd))); }
      g.lineTo(X(b), B); g.closePath(); g.fill();
      // axis
      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, B); g.lineTo(R, B); g.stroke();
      for (let x = 0; x <= 100; x += 20){ txt(g, String(x), X(x), B + 18, C.muted, 10, 'center', false, MONO); }
      // bell curve
      g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath();
      for (let i = 0; i <= 200; i++){ const x = xmin + (xmax - xmin) * (i / 200), px = X(x), py = Y(pdf(x, mu, sd)); i ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.stroke();
      // mean dashed line
      g.save(); g.strokeStyle = C.ink; g.lineWidth = 1.4; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(X(mu), T); g.lineTo(X(mu), B); g.stroke(); g.restore();
      txt(g, `μ = ${mu}`, X(mu), T - 8, C.ink, 11, 'center', true, MONO);
      // boundary lines a and b
      [a, b].forEach((val, idx) => {
        const px = X(val), py = Y(pdf(val, mu, sd));
        g.strokeStyle = C.red; g.lineWidth = 1.8; g.beginPath(); g.moveTo(px, B); g.lineTo(px, py); g.stroke();
        txt(g, idx === 0 ? `a=${val}` : `b=${val}`, px, B + 30, C.red, 10, 'center', true, MONO);
      });
      q('.readout').innerHTML = `<div><b>z<sub>1</sub> = (a−μ)/σ</b>${z1.toFixed(2)}</div><div><b>z<sub>2</sub> = (b−μ)/σ</b>${z2.toFixed(2)}</div>`
        + `<div><b>P(X &lt; a)</b>${p1.toFixed(4)}</div><div><b>P(X &lt; b)</b>${p2.toFixed(4)}</div>`
        + `<div><b>P(a &lt; X &lt; b)</b><span style="color:${C.red}">${pMid.toFixed(4)}</span></div><div><b>P(X &gt; b)</b>${(1 - p2).toFixed(4)}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>Standardise: z<sub>1</sub> = (${a} − ${mu})/${sd} = <b>${z1.toFixed(2)}</b>, z<sub>2</sub> = (${b} − ${mu})/${sd} = <b>${z2.toFixed(2)}</b>. Shaded area: P(${a} &lt; X &lt; ${b}) = P(Z &lt; ${z2.toFixed(2)}) − P(Z &lt; ${z1.toFixed(2)}) = ${p2.toFixed(4)} − ${p1.toFixed(4)} = <b>${pMid.toFixed(4)}</b>.</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ================= Calculus 1 ================= */
  const cfn = (src, arg) => { try { const f = new Function(arg, 'return ' + src); return v => { try { const r = f(v); return typeof r === 'number' ? r : NaN; } catch(e){ return NaN; } }; } catch(e){ return () => NaN; } };
  const niceStep = span => span > 40 ? 10 : span > 20 ? 5 : span > 10 ? 2 : 1;
  const num2 = v => f1(v, 2);

  /* ---------- signChart: solve an inequality by testing the intervals ---------- */
  Lab.signChart = function(el, o){
    const P = o.presets || []; let pi = Math.min(o.preset || 0, P.length-1);
    const q = shell(el, `<div class="choices">${P.map((p,i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="260" data-minh="240"></canvas><div class="ctrls">${slider('x','test point x',0,1,.05,0)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=x]');
    function setPreset(i, keep){
      pi = i; const p = P[i]; sl.min = p.x[0]; sl.max = p.x[1]; sl.step = .05;
      if (!keep) sl.value = Math.round((p.x[0] + (p.x[1]-p.x[0])*.5)*20)/20;
    }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setPreset(+b.dataset.p); draw(); });
    function draw(){
      const p = P[pi]; if (!p) return;
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const F = cfn(p.f, 'x'), [x0,x1] = p.x, x = +sl.value, eq = p.op.includes('=');
      const test = v => p.op[0] === '<' ? v < 0 || (eq && v === 0) : v > 0 || (eq && v === 0);
      q('[data-o=x]').textContent = 'x = ' + num2(x);
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const L = 30, R = w-30, base = h*.66, X = v => L + (R-L)*(v-x0)/(x1-x0);
      const roots = (p.roots || []).filter(r => r >= x0 && r <= x1), holes = (p.holes || []).filter(r => r >= x0 && r <= x1);
      const crit = roots.concat(holes).sort((a,b) => a-b).filter((v,i,a) => !i || Math.abs(v-a[i-1]) > 1e-9);
      const bounds = [x0].concat(crit, [x1]);
      // axis + integer ticks
      g.strokeStyle = C.soft; g.lineWidth = 2; g.beginPath(); g.moveTo(L,base); g.lineTo(R,base); g.stroke();
      const st = niceStep(x1-x0);
      for (let v = Math.ceil(x0/st)*st; v <= x1+1e-9; v += st){ g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(v),base-4); g.lineTo(X(v),base+4); g.stroke(); txt(g,v,X(v),base+20,'#4E5A69',11,'center',false,MONO); }
      // intervals: sign + shading
      for (let i = 0; i < bounds.length-1; i++){
        const a = bounds[i], b = bounds[i+1]; if (b - a < 1e-9) continue;
        const v = F((a+b)/2); if (!isFinite(v)) continue;
        const ok = test(v), cx = (X(a)+X(b))/2;
        if (ok){ g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.strokeStyle = C.red; g.globalAlpha = .9; g.lineWidth = 6; g.lineCap = 'butt';
          g.beginPath(); g.moveTo(X(a),base); g.lineTo(X(b),base); g.stroke(); g.restore(); }
        txt(g, v > 0 ? '+' : v < 0 ? '−' : '0', cx, base-24, ok ? C.red : C.muted, 22, 'center', true, MONO);
      }
      // critical points
      const isRoot = r => roots.some(v => Math.abs(v-r) < 1e-9), isHole = r => holes.some(v => Math.abs(v-r) < 1e-9);
      crit.forEach(r => {
        const incl = eq && isRoot(r) && !isHole(r);
        g.beginPath(); g.arc(X(r),base,6.5,0,7);
        if (incl){ g.fillStyle = C.ink; g.fill(); } else { g.fillStyle = C.bg; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); }
        txt(g, +r.toFixed(2), X(r), base+40, isHole(r) ? C.muted : C.red, 12, 'center', true, MONO);
      });
      // test point
      const fx = F(x), ok = isFinite(fx), mx = X(x);
      g.strokeStyle = 'rgba(196,205,215,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(mx,base-8); g.lineTo(mx,base-70); g.stroke();
      g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 12; g.fillStyle = C.ink; g.beginPath(); g.arc(mx,base-70,6,0,7); g.fill(); g.restore();
      const lab = 'f(x) = ' + (ok ? num2(fx) : 'undefined'); txt(g, lab, Math.max(L+50, Math.min(R-50, mx)), base-86, C.ink, 13, 'center', true, MONO);
      const nearRoot = roots.some(r => Math.abs(x-r) <= .08), nearHole = holes.some(r => Math.abs(x-r) <= .08);
      if (nearHole) keyCard(g, w, 'Denominator = 0 here: this x is never included');
      else if (nearRoot) keyCard(g, w, 'f(x) = 0 here: the sign can change at a root');
      const sgn = !ok ? '—' : fx > 1e-9 ? '+' : fx < -1e-9 ? '−' : '0', t = ok && test(Math.abs(fx) < 1e-9 ? 0 : fx);
      q('.readout').innerHTML = `<div><b>x</b>${num2(x)}</div><div><b>f(x)</b>${ok ? num2(fx) : 'undefined'}</div><div><b>sign</b>${sgn}</div>`
        + `<div><b>f(x) ${p.op.replace('<=','≤').replace('>=','≥')} 0 ?</b>${ok ? `<span style="color:${t ? C.red : C.muted}">${t ? 'true' : 'false'}</span>` : '<span style="color:' + C.muted + '">not defined</span>'}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">ANSWER</span><div>x ∈ ${p.ans}</div>`;
    }
    setPreset(pi); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- verticalLine: the vertical line test on parametric curves ---------- */
  Lab.verticalLine = function(el, o){
    const P = o.presets || [
      {label:'y = x²', x:'t', y:'t*t', t:[-2.2,2.2], win:[-3,3,-1,5]},
      {label:'Sideways parabola x = y²', x:'t*t', y:'t', t:[-2.2,2.2], win:[-1,5,-3,3]},
      {label:'Circle x² + y² = 4', x:'2*Math.cos(t)', y:'2*Math.sin(t)', t:[0,2*Math.PI], win:[-3,3,-3,3]},
      {label:'Temperature over time (Fig. 1.2)', x:'t', y:'2+Math.sin(t)', t:[0,6], win:[0,6.5,0,4]}];
    let pi = Math.min(o.preset || 0, P.length-1), cur = null;
    const q = shell(el, `<div class="choices">${P.map((p,i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="320" data-minh="280"></canvas><div class="ctrls">${slider('c','vertical line x = ',0,1,.05,0)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=c]'), N = 600;
    function build(){ // sample the curve, scan 200 lines for the overall verdict
      const p = P[pi], fx = cfn(p.x,'t'), fy = cfn(p.y,'t'), [t0,t1] = p.t, [xa,xb,ya,yb] = p.win, xs = [], ys = [], brk = [];
      for (let i = 0; i < N; i++){ const t = t0 + (t1-t0)*i/(N-1); xs.push(fx(t)); ys.push(fy(t)); }
      for (let i = 1; i < N; i++) brk[i] = !isFinite(xs[i]) || !isFinite(ys[i]) || !isFinite(xs[i-1]) || !isFinite(ys[i-1]) || Math.abs(xs[i]-xs[i-1]) > (xb-xa)/4 || Math.abs(ys[i]-ys[i-1]) > (yb-ya)/4;
      cur = {p, xs, ys, brk, hits(c){ const out = [];
        if (xs[0] === c) out.push([xs[0], ys[0]]);
        for (let i = 1; i < N; i++){ if (brk[i]) continue; const d0 = xs[i-1]-c, d1 = xs[i]-c;
          if (d1 === 0) out.push([xs[i], ys[i]]); else if (d0*d1 < 0){ const u = d0/(d0-d1); out.push([c, ys[i-1] + (ys[i]-ys[i-1])*u]); } }
        return out; }};
      let bad = false; for (let k = 0; k < 200 && !bad; k++) if (cur.hits(xa + (xb-xa)*(k+.5)/200).length >= 2) bad = true;
      cur.bad = bad;
    }
    function setPreset(i){ pi = i; const p = P[i]; sl.min = p.win[0]; sl.max = p.win[1]; sl.step = .05; sl.value = Math.round((p.win[0] + (p.win[1]-p.win[0])*.4)*20)/20; build(); }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setPreset(+b.dataset.p); draw(); });
    function draw(){
      if (!cur) return; const {p, xs, ys, brk} = cur, [xa,xb,ya,yb] = p.win, c = +sl.value;
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      q('[data-o=c]').textContent = num2(c);
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const L = 40, R = w-20, T = 16, B = h-30, PX = v => L + (R-L)*(v-xa)/(xb-xa), PY = v => B - (B-T)*(v-ya)/(yb-ya);
      const ax = xa <= 0 && xb >= 0 ? PX(0) : L, ay = ya <= 0 && yb >= 0 ? PY(0) : B;
      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L,ay); g.lineTo(R,ay); g.moveTo(ax,T); g.lineTo(ax,B); g.stroke();
      const sx = niceStep(xb-xa), sy = niceStep(yb-ya);
      for (let v = Math.ceil(xa/sx)*sx; v <= xb+1e-9; v += sx){ if (Math.abs(v) < 1e-9) continue; g.beginPath(); g.moveTo(PX(v),ay-3); g.lineTo(PX(v),ay+3); g.stroke(); txt(g,v,PX(v),Math.min(ay+16,h-10),'#4E5A69',11,'center',false,MONO); }
      for (let v = Math.ceil(ya/sy)*sy; v <= yb+1e-9; v += sy){ if (Math.abs(v) < 1e-9) continue; g.beginPath(); g.moveTo(ax-3,PY(v)); g.lineTo(ax+3,PY(v)); g.stroke(); txt(g,v,Math.max(ax-8,22),PY(v)+4,'#4E5A69',11,'right',false,MONO); }
      txt(g,'x',R-4,ay-8,C.muted,13,'right',true); txt(g,'y',ax+8,T+10,C.muted,13,'left',true);
      // the curve (white)
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath();
      for (let i = 0; i < N; i++){ if (!isFinite(xs[i]) || !isFinite(ys[i])) continue; i === 0 || brk[i] ? g.moveTo(PX(xs[i]),PY(ys[i])) : g.lineTo(PX(xs[i]),PY(ys[i])); } g.stroke();
      // the vertical line (red, dashed) + hits
      g.strokeStyle = C.red; g.lineWidth = 1.8; g.setLineDash([6,5]); g.beginPath(); g.moveTo(PX(c),T); g.lineTo(PX(c),B); g.stroke(); g.setLineDash([]);
      const hits = cur.hits(c), n = hits.length;
      hits.forEach(pt => { g.save(); g.shadowColor = C.red; g.shadowBlur = 10; g.fillStyle = C.red; g.beginPath(); g.arc(PX(pt[0]),PY(pt[1]),6,0,7); g.fill(); g.restore(); });
      if (n >= 2) keyCard(g, w, `${n} hits on one vertical line: NOT a function`);
      q('.readout').innerHTML = `<div><b>hits</b><span style="color:${n >= 2 ? C.red : C.ink}">${n}</span></div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">RESULT</span><div>` + (cur.bad
        ? `<b>Not a function</b>: some vertical line hits the graph more than once.`
        : `<b>Function</b>: every vertical line hits the graph at most once.`) + `</div>`;
    }
    setPreset(pi); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- domainRange: read the domain (x-values) and range (y-values) off a graph ---------- */
  Lab.domainRange = function(el, o){
    const P = o.presets || []; let pi = Math.min(o.preset || 0, P.length-1), cur = null;
    const q = shell(el, `<div class="choices">${P.map((p,i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="340" data-minh="290"></canvas><div class="ctrls">${slider('x','x',0,1,.05,0)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=x]'), N = 800, NB = 300;
    function build(){
      const p = P[pi], F = cfn(p.f,'x'), [xa,xb,ya,yb] = p.win, asym = p.asym || [], xs = [], ys = [], brk = [], def = [];
      for (let i = 0; i <= N; i++){ const x = xa + (xb-xa)*i/N; xs.push(x); const y = F(x); ys.push(y); def.push(isFinite(y)); }
      const cutAt = (i) => asym.some(a => a >= xs[i-1] && a <= xs[i]);
      for (let i = 1; i <= N; i++) brk[i] = !def[i] || !def[i-1] || cutAt(i) || Math.abs(ys[i]-ys[i-1]) > (yb-ya) || Math.abs(ys[i]) > (yb-ya)*20 && Math.abs(ys[i-1]) > (yb-ya)*20;
      // domain runs (refine the edge of each run by bisection)
      const runs = []; let s = null;
      for (let i = 0; i <= N; i++){
        if (!def[i]){ if (s !== null){ runs.push([s, i-1]); s = null; } continue; }
        if (s !== null && cutAt(i)){ runs.push([s, i-1]); s = null; }
        if (s === null) s = i;
      }
      if (s !== null) runs.push([s, N]);
      const edge = (okx, badx) => { for (let k = 0; k < 40; k++){ const m = (okx+badx)/2; if (isFinite(F(m))) okx = m; else badx = m; } return okx; };
      const dom = runs.map(([a,b]) => { let l = xs[a], r = xs[b];
        if (a > 0 && !def[a-1]) l = edge(xs[a], xs[a-1]); if (b < N && !def[b+1]) r = edge(xs[b], xs[b+1]); return [l, r]; });
      // range: mark which y-bins the graph reaches
      const bins = new Array(NB).fill(false), bi = y => Math.floor((y-ya)/(yb-ya)*NB);
      const mark = (y0,y1) => { let a = Math.max(0, Math.min(bi(y0),bi(y1))), b = Math.min(NB-1, Math.max(bi(y0),bi(y1))); for (let k = a; k <= b; k++) bins[k] = true; };
      for (let i = 0; i <= N; i++){ if (!def[i]) continue; if (ys[i] >= ya && ys[i] <= yb) mark(ys[i],ys[i]);
        if (i > 0 && !brk[i]) { const lo = Math.min(ys[i],ys[i-1]), hi = Math.max(ys[i],ys[i-1]); if (hi >= ya && lo <= yb) mark(Math.max(lo,ya), Math.min(hi,yb)); } }
      cur = {p, F, xs, ys, brk, def, dom, bins, asym};
    }
    function setPreset(i){ pi = i; const p = P[i]; sl.min = p.win[0]; sl.max = p.win[1]; sl.step = (p.win[1]-p.win[0])/200; sl.value = p.win[0] + (p.win[1]-p.win[0])*.6; build(); }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setPreset(+b.dataset.p); draw(); });
    function draw(){
      if (!cur) return; const {p, F, xs, ys, brk, def, dom, bins, asym} = cur, [xa,xb,ya,yb] = p.win, x = +sl.value;
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      q('[data-o=x]').textContent = num2(x);
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const L = 70, R = w-20, T = 28, B = h-48, PX = v => L + (R-L)*(v-xa)/(xb-xa), PY = v => B - (B-T)*(v-ya)/(yb-ya);
      const ax = xa <= 0 && xb >= 0 ? PX(0) : L, ay = ya <= 0 && yb >= 0 ? PY(0) : B;
      const sx = niceStep(xb-xa), sy = niceStep(yb-ya);
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa/sx)*sx; v <= xb+1e-9; v += sx){ g.beginPath(); g.moveTo(PX(v),T); g.lineTo(PX(v),B); g.stroke(); }
      for (let v = Math.ceil(ya/sy)*sy; v <= yb+1e-9; v += sy){ g.beginPath(); g.moveTo(L,PY(v)); g.lineTo(R,PY(v)); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L,ay); g.lineTo(R,ay); g.moveTo(ax,T); g.lineTo(ax,B); g.stroke();
      for (let v = Math.ceil(xa/sx)*sx; v <= xb+1e-9; v += sx){ if (Math.abs(v) < 1e-9) continue; txt(g,v,PX(v),ay === B ? B+14 : Math.min(ay+15,B-3),'#4E5A69',10,'center',false,MONO); }
      for (let v = Math.ceil(ya/sy)*sy; v <= yb+1e-9; v += sy){ if (Math.abs(v) < 1e-9) continue; txt(g,v,ax === L ? L-6 : ax-6,PY(v)+4,'#4E5A69',10,'right',false,MONO); }
      // vertical asymptotes
      g.save(); g.beginPath(); g.rect(L,T,R-L,B-T); g.clip();
      g.strokeStyle = 'rgba(231,119,111,.55)'; g.lineWidth = 1.3; g.setLineDash([6,5]);
      asym.forEach(a => { g.beginPath(); g.moveTo(PX(a),T); g.lineTo(PX(a),B); g.stroke(); }); g.setLineDash([]);
      // graph
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath();
      for (let i = 0; i < xs.length; i++){ if (!def[i]) continue; i === 0 || brk[i] ? g.moveTo(PX(xs[i]),PY(ys[i])) : g.lineTo(PX(xs[i]),PY(ys[i])); } g.stroke();
      g.restore();
      // domain bar (white) under the plot
      const dy = B + 24;
      g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); g.moveTo(L,dy); g.lineTo(R,dy); g.stroke();
      g.fillStyle = 'rgba(196,205,215,.4)'; dom.forEach(([a,b]) => g.fillRect(PX(a),dy-4,Math.max(2,PX(b)-PX(a)),8));
      asym.forEach(a => { if (a < xa || a > xb) return; g.beginPath(); g.arc(PX(a),dy,4.5,0,7); g.fillStyle = C.bg; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke(); });
      txt(g,'Domain',L-8,dy+4,C.ink,10,'right',false,MONO);
      // range bar (red) left of the plot
      const ry = L-34; g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); g.moveTo(ry,T); g.lineTo(ry,B); g.stroke();
      g.fillStyle = 'rgba(147,64,74,.6)'; for (let k = 0; k < bins.length; k++){ if (!bins[k]) continue; let e = k; while (e+1 < bins.length && bins[e+1]) e++;
        const y0 = PY(ya + (yb-ya)*(e+1)/bins.length), y1 = PY(ya + (yb-ya)*k/bins.length); g.fillRect(ry-4,y0,8,Math.max(2,y1-y0)); k = e; }
      txt(g,'Range',ry,T-10,C.red,10,'center',false,MONO);
      // moving point
      const fx = F(x), ok = isFinite(fx), inWin = ok && fx >= ya && fx <= yb;
      if (ok && inWin){
        g.strokeStyle = 'rgba(196,205,215,.5)'; g.lineWidth = 1; g.setLineDash([4,4]);
        g.beginPath(); g.moveTo(PX(x),PY(fx)); g.lineTo(PX(x),ay); g.moveTo(PX(x),PY(fx)); g.lineTo(ax,PY(fx)); g.stroke(); g.setLineDash([]);
        g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 12; g.fillStyle = C.ink; g.beginPath(); g.arc(PX(x),PY(fx),6,0,7); g.fill(); g.restore();
      } else if (!ok){ g.strokeStyle = 'rgba(231,119,111,.7)'; g.lineWidth = 1.3; g.setLineDash([3,4]); g.beginPath(); g.moveTo(PX(x),T); g.lineTo(PX(x),B); g.stroke(); g.setLineDash([]); }
      if (!ok) keyCard(g, w, 'f(x) is undefined here: this x is not in the domain');
      q('.readout').innerHTML = `<div><b>x</b>${num2(x)}</div><div><b>f(x)</b>${ok ? num2(fx) : 'undefined'}</div><div><b>Domain</b>${p.dom}</div><div><b>Range</b><span style="color:${C.red}">${p.ran}</span></div>`;
      q('[data-verdict]').innerHTML = `<div>Domain = every x the function accepts (white bar). Range = every y it produces (red bar).</div>`;
    }
    setPreset(pi); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- transformGraph (Calculus 1 Lecture 2): y = c f(a(x - b)) + d vs base f(x) (white/red/grey, no amber) ---------- */
  Lab.transformGraph = function(el, o){
    const FNS = [
      { label: 'x²', fn: x => x * x },
      { label: '|x|', fn: x => Math.abs(x) },
      { label: '√x', fn: x => x >= 0 ? Math.sqrt(x) : NaN },
      { label: 'x³', fn: x => x * x * x * .25 }
    ];
    let fi = 0;
    const q = shell(el, `<div class="choices" style="margin-bottom:8px">${FNS.map((f,i)=>`<button class="ghost" type="button" data-f="${i}">f(x) = ${f.label}</button>`).join('')}</div>
      <canvas width="900" height="300" data-minh="240"></canvas><div class="ctrls">
      ${slider('a', 'horiz scale a', -2, 2, .5, o.a ?? 1)}${slider('b', 'horiz shift b', -4, 4, .5, o.b ?? 2)}
      ${slider('c', 'vert scale c', -2, 2, .5, o.c ?? 1)}${slider('d', 'vert shift d', -4, 4, .5, o.d ?? -1)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      el.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', +b.dataset.f === fi));
      let a = +q('[data-k=a]').value, b = +q('[data-k=b]').value, c = +q('[data-k=c]').value, d = +q('[data-k=d]').value;
      if (a === 0) a = .5; if (c === 0) c = .5;
      q('[data-o=a]').textContent = a; q('[data-o=b]').textContent = b; q('[data-o=c]').textContent = c; q('[data-o=d]').textContent = d;
      const fn = FNS[fi].fn;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const L = 40, R = w - 20, T = 20, B = h - 30, xa = -8, xb = 8, ya = -6, yb = 8;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => B - (B - T) * (y - ya) / (yb - ya);
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let x = -8; x <= 8; x += 2){ g.beginPath(); g.moveTo(PX(x), T); g.lineTo(PX(x), B); g.stroke(); }
      for (let y = -6; y <= 8; y += 2){ g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, PY(0)); g.lineTo(R, PY(0)); g.moveTo(PX(0), T); g.lineTo(PX(0), B); g.stroke();
      for (let x = -6; x <= 6; x += 2){ if (x) txt(g, String(x), PX(x), PY(0) + 14, C.muted, 10, 'center', false, MONO); }
      for (let y = -4; y <= 6; y += 2){ if (y) txt(g, String(y), PX(0) - 6, PY(y) + 4, C.muted, 10, 'right', false, MONO); }
      function plot(evalY, col, wd, dash){
        g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
        g.strokeStyle = col; g.lineWidth = wd; if (dash) g.setLineDash(dash); g.beginPath();
        let pen = false;
        for (let i = 0; i <= 320; i++){
          const x = xa + (xb - xa) * i / 320, y = evalY(x);
          if (!isFinite(y) || y < ya - 10 || y > yb + 10){ pen = false; continue; }
          pen ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)); pen = true;
        }
        g.stroke(); g.restore();
      }
      plot(fn, '#788492', 1.8, [6, 5]);
      plot(x => c * fn(a * (x - b)) + d, C.red, 2.6, null);
      txt(g, w < 420 ? 'grey = f(x) · red = transformed' : 'dashed grey = f(x) · red = c f(a(x − b)) + d', L + 6, T + 14, C.muted, 11, 'left', false, MONO);
      const parts = [];
      if (a < 0) parts.push('reflect across y-axis');
      if (Math.abs(a) !== 1) parts.push(Math.abs(a) > 1 ? `horiz compress (|a|=${Math.abs(a)})` : `horiz stretch (|a|=${Math.abs(a)})`);
      if (b !== 0) parts.push(`shift ${b > 0 ? 'right' : 'left'} ${Math.abs(b)}`);
      if (c < 0) parts.push('reflect across x-axis');
      if (Math.abs(c) !== 1) parts.push(Math.abs(c) > 1 ? `vert stretch (|c|=${Math.abs(c)})` : `vert compress (|c|=${Math.abs(c)})`);
      if (d !== 0) parts.push(`shift ${d > 0 ? 'up' : 'down'} ${Math.abs(d)}`);
      q('.readout').innerHTML = `<div><b>base</b>f(x) = ${FNS[fi].label}</div><div><b>a, b</b>${a}, ${b}</div><div><b>c, d</b>${c}, ${d}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">TRANSFORMATIONS</span><div>${parts.length ? parts.join(' → ') : 'No transformation (original graph).'}</div>`;
    }
    el.addEventListener('click', e => { const btn = e.target.closest('[data-f]'); if (btn){ fi = +btn.dataset.f; draw(); } });
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- unitCircle (Calculus 1 Lecture 3): drag θ on the unit circle → (cos θ, sin θ) + sine wave (white/red/grey, no amber) ---------- */
  Lab.unitCircle = function(el, o){
    const q = shell(el, `<canvas width="900" height="300" data-minh="240"></canvas><div class="ctrls">
      ${slider('deg', 'angle θ (degrees)', 0, 360, 15, o.deg ?? 60)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    const RAD_LABELS = {0:'0',30:'π/6',45:'π/4',60:'π/3',90:'π/2',120:'2π/3',135:'3π/4',150:'5π/6',180:'π',210:'7π/6',225:'5π/4',240:'4π/3',270:'3π/2',300:'5π/3',315:'7π/4',330:'11π/6',360:'2π'};
    function draw(){
      const deg = +q('[data-k=deg]').value, rad = deg * D2R;
      const c = Math.cos(rad), s = Math.sin(rad), t = Math.abs(c) < 1e-9 ? null : s / c;
      const rLab = RAD_LABELS[deg] || (rad / Math.PI).toFixed(2) + 'π';
      q('[data-o=deg]').textContent = `${deg}° (${rLab})`;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, cy = h * .5, R = Math.min(narrow ? w * .26 : w * .17, h * .37);
      const cx = narrow ? w * .34 : w * .23;
      // unit circle
      g.strokeStyle = C.faint; g.lineWidth = 1;
      g.beginPath(); g.moveTo(cx - R - 18, cy); g.lineTo(cx + R + 18, cy); g.moveTo(cx, cy - R - 18); g.lineTo(cx, cy + R + 18); g.stroke();
      g.strokeStyle = C.soft; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      const px = cx + R * c, py = cy - R * s;
      // cos (white) & sin (red) legs
      g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, cy); g.stroke();
      g.strokeStyle = C.red; g.lineWidth = 2.6; g.beginPath(); g.moveTo(px, cy); g.lineTo(px, py); g.stroke();
      g.strokeStyle = '#9DA8B5'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
      // angle arc
      g.strokeStyle = C.red; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, R * .24, -rad, 0); g.stroke();
      g.save(); g.shadowColor = C.red; g.shadowBlur = 10; g.fillStyle = C.red; g.beginPath(); g.arc(px, py, 5.5, 0, 7); g.fill(); g.restore();
      txt(g, '(cos θ, sin θ)', cx, cy + R + 24, C.muted, 11, 'center', false, MONO);
      // sine wave on the right (desktop)
      if (!narrow){
        const wx0 = w * .48, wx1 = w - 24, ww = wx1 - wx0;
        g.strokeStyle = C.faint; g.lineWidth = 1;
        g.beginPath(); g.moveTo(wx0, cy); g.lineTo(wx1, cy); g.moveTo(wx0, cy - R); g.lineTo(wx0, cy + R); g.stroke();
        g.strokeStyle = '#788492'; g.lineWidth = 1.8; g.beginPath();
        for (let i = 0; i <= 180; i++){ const a = (i / 180) * 2 * Math.PI, x = wx0 + (i / 180) * ww, y = cy - R * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.stroke();
        const wx = wx0 + (deg / 360) * ww;
        g.strokeStyle = 'rgba(231,119,111,.45)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(px, py); g.lineTo(wx, py); g.stroke(); g.setLineDash([]);
        g.fillStyle = C.red; g.beginPath(); g.arc(wx, py, 5, 0, 7); g.fill();
        txt(g, 'y = sin θ (period 2π)', (wx0 + wx1) / 2, cy + R + 24, C.muted, 11, 'center', false, MONO);
      }
      q('.readout').innerHTML = `<div><b>θ</b>${deg}° = ${rLab}</div><div><b>cos θ (x)</b>${c.toFixed(4)}</div>`
        + `<div><b>sin θ (y)</b><span style="color:${C.red}">${s.toFixed(4)}</span></div><div><b>tan θ = sin/cos</b>${t === null ? 'undefined' : t.toFixed(4)}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">UNIT CIRCLE</span><div>On the unit circle (r = 1), the point at angle θ = <b>${deg}° (${rLab})</b> is (cos θ, sin θ) = <b>(${c.toFixed(3)}, ${s.toFixed(3)})</b>. Check: cos²θ + sin²θ = ${(c*c + s*s).toFixed(2)}.</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- baseConverter (ICS Lecture 2): interactive 8-bit / 12-bit Decimal ↔ Binary ↔ Hex explorer (white/red/grey, no amber) ---------- */
  Lab.baseConverter = function(el, o){
    const maxV = o.max || 255;
    const nBits = maxV > 255 ? 12 : 8;
    const q = shell(el, `<canvas width="900" height="250" data-minh="220"></canvas><div class="ctrls">
      ${slider('val', 'decimal value', 0, maxV, 1, o.val ?? 52)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    function draw(){
      const val = +q('[data-k=val]').value;
      q('[data-o=val]').textContent = String(val);
      const binFull = val.toString(2).padStart(nBits, '0');
      const binTrim = val.toString(2);
      const hex = val.toString(16).toUpperCase().padStart(nBits / 4, '0');
      const hexTrim = val.toString(16).toUpperCase();
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, pad = narrow ? 14 : 28;
      const groups = nBits / 4, gapG = narrow ? 10 : 20, gapB = narrow ? 4 : 8;
      const boxW = Math.min(narrow ? 34 : 56, (w - 2 * pad - (groups - 1) * gapG - (nBits - groups) * gapB) / nBits);
      const totalW = nBits * boxW + (nBits - groups) * gapB + (groups - 1) * gapG;
      const x0 = (w - totalW) / 2, boxY = 58, boxH = narrow ? 42 : 52;
      txt(g, '4-bit groups (nibbles) · click any bit to toggle · red = active (1)', w / 2, 22, C.muted, narrow ? 10 : 11, 'center', false, MONO);
      const bxArr = [];
      for (let i = 0; i < nBits; i++){
        const gi = Math.floor(i / 4), bit = binFull[i] === '1', pwr = nBits - 1 - i, wt = 1 << pwr;
        const x = x0 + i * (boxW + gapB) + gi * (gapG - gapB);
        bxArr.push({ x, y: boxY, w: boxW, h: boxH, pwr });
        g.fillStyle = bit ? 'rgba(231,119,111,.18)' : '#1D242D';
        g.strokeStyle = bit ? C.red : '#3E4957'; g.lineWidth = bit ? 2 : 1.2;
        g.fillRect(x, boxY, boxW, boxH); g.strokeRect(x, boxY, boxW, boxH);
        txt(g, String(wt), x + boxW / 2, boxY - 8, bit ? C.ink : C.muted, narrow ? 9 : 11, 'center', bit, MONO);
        txt(g, bit ? '1' : '0', x + boxW / 2, boxY + boxH * .64, bit ? C.red : '#788492', narrow ? 16 : 20, 'center', true, MONO);
      }
      // 4-bit hex brackets below each nibble
      for (let gi = 0; gi < groups; gi++){
        const first = bxArr[gi * 4], last = bxArr[gi * 4 + 3];
        const lx = first.x + 2, rx = last.x + last.w - 2, mx = (lx + rx) / 2, by = boxY + boxH + 14;
        g.strokeStyle = '#4B5766'; g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(lx, by - 4); g.lineTo(lx, by); g.lineTo(rx, by); g.lineTo(rx, by - 4); g.stroke();
        const nib = binFull.slice(gi * 4, gi * 4 + 4), hd = parseInt(nib, 2).toString(16).toUpperCase();
        txt(g, `(${hd})₁₆`, mx, by + 24, C.ink, narrow ? 13 : 16, 'center', true, MONO);
        txt(g, `8·4·2·1 → ${parseInt(nib, 2)}`, mx, by + 42, C.muted, narrow ? 9 : 10, 'center', false, MONO);
      }
      cv._boxes = bxArr;
      // powers sum
      const activeWts = [];
      for (let p = nBits - 1; p >= 0; p--){ if ((val >> p) & 1) activeWts.push(1 << p); }
      const sumStr = activeWts.length ? activeWts.join(' + ') + ' = ' + val : '0';
      const spacedBin = binFull.replace(/(.{4})(?=.)/g, '$1 ');
      q('.readout').innerHTML = `<div><b>Decimal</b>(${val})₁₀</div><div><b>Binary</b>(${binTrim})₂</div><div><b>${nBits}-bit grouped</b>${spacedBin}</div><div><b>Hexadecimal</b><span style="color:${C.red}">(${hexTrim})₁₆</span></div>`;
      // repeated division by 2 preview
      let n = val, steps = [];
      if (n === 0) steps.push('0 ÷ 2 = 0 R 0');
      else while (n > 0){ steps.push(`${n}÷2=${Math.floor(n/2)} R <b>${n%2}</b>`); n = Math.floor(n/2); }
      q('[data-verdict]').innerHTML = `<span class="tag">CHECK</span><div><b>Weights:</b> ${sumStr}. &nbsp;<b>÷2 steps (bottom→top):</b> ${steps.join(' · ')} → <b>(${binTrim})₂</b> = <b>(${hex})₁₆</b>.</div>`;
    }
    cv.style.cursor = 'pointer';
    cv.addEventListener('click', e => {
      if (!cv._boxes) return;
      const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      for (const b of cv._boxes){
        if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h){
          const sl = q('[data-k=val]'); sl.value = (+sl.value) ^ (1 << b.pwr); draw(); break;
        }
      }
    });
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- limitApproach (Calculus 1 Lecture 4): one-sided approaches, hole + moved dot at x=1 vs jump DNE at x=3 ---------- */
  Anim.limitApproach = function(cv, o){
    // Matches Section 4 [1] & Slides 6, 12, 14: y = x + 1 on [0.2, 3) with hole at (1, 2) & dot f(1) = 3;
    // at x = 3: left → 4, dot f(3) = 2, right branch y = 1 + 0.35(x − 3) → 1.
    const CAP = [
      'From the left (x → 1⁻): as x gets close to 1, f(x) climbs toward y = 2',
      'From the right (x → 1⁺): f(x) also approaches 2. Left = right = 2, so lim_{x→1} f(x) = 2',
      'The filled dot f(1) = 3 sits above the hole — it does NOT change the limit: lim_{x→1} f(x) = 2 ≠ f(1)',
      'Now test x = 3 from the left (x → 3⁻): the upper branch approaches y = 4',
      'From the right (x → 3⁺): the lower branch approaches y = 1. Since 4 ≠ 1 (a jump), lim_{x→3} f(x) DNE'
    ];
    const SEG = [
      { k: 'walkL1', d: 2.2 }, { k: 'stop', d: 3.8, i: 0 },
      { k: 'walkR1', d: 2.2 }, { k: 'stop', d: 4.2, i: 1 },
      { k: 'dot1',   d: 1.0 }, { k: 'stop', d: 4.2, i: 2 },
      { k: 'walkL3', d: 2.2 }, { k: 'stop', d: 3.8, i: 3 },
      { k: 'walkR3', d: 2.2 }, { k: 'stop', d: 4.6, i: 4 },
      { k: 'fade',   d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 38 : 58, R = w - (narrow ? 18 : 34), TP = 44, BT = h - 40;
      const xa = 0, xb = 4.35, ya = 0, yb = 4.6;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      // subtle grid + axes
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let x = 1; x <= 4; x++){ g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); }
      for (let y = 1; y <= 4; y++){ g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(L, PY(0)); g.lineTo(R, PY(0)); g.moveTo(PX(0), TP); g.lineTo(PX(0), BT); g.stroke();
      for (let x = 1; x <= 4; x++) txt(g, String(x), PX(x), PY(0) + 15, C.muted, 11, 'center', false, MONO);
      for (let y = 1; y <= 4; y++) txt(g, String(y), PX(0) - 8, PY(y) + 4, C.muted, 11, 'right', false, MONO);
      txt(g, 'x', R - 2, PY(0) - 7, C.muted, 12, 'right', true);
      txt(g, 'y', PX(0) + 8, TP + 10, C.muted, 12, 'left', true);

      const act3 = idx >= 6;
      const focX = act3 ? 3 : 1;
      g.save(); g.setLineDash([5, 5]); g.strokeStyle = 'rgba(196,205,215,.28)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(PX(focX), TP); g.lineTo(PX(focX), PY(0)); g.stroke(); g.restore();

      // graph branches (white)
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(PX(0.2), PY(1.2)); g.lineTo(PX(0.985), PY(1.985)); g.stroke();
      g.beginPath(); g.moveTo(PX(1.015), PY(2.015)); g.lineTo(PX(2.985), PY(3.985)); g.stroke();
      g.beginPath(); g.moveTo(PX(3.015), PY(1.005)); g.lineTo(PX(4.2), PY(1 + 0.35 * 1.2)); g.stroke();

      const hole = (x, y, col, rad=5.5) => {
        g.beginPath(); g.arc(PX(x), PY(y), rad, 0, 7);
        g.fillStyle = C.bg2; g.fill(); g.strokeStyle = col || C.ink; g.lineWidth = 2.2; g.stroke();
      };
      const dot = (x, y, col, rad=5.5, gl=0) => {
        g.save(); if (gl){ g.shadowColor = col; g.shadowBlur = gl; }
        g.fillStyle = col; g.beginPath(); g.arc(PX(x), PY(y), rad, 0, 7); g.fill(); g.restore();
      };
      hole(1, 2, !act3 ? C.red : C.ink);
      hole(3, 4, act3 ? C.red : C.ink);
      hole(3, 1, act3 ? C.red : C.ink);
      const highlightDot1 = idx === 4 || idx === 5;
      dot(1, 3, highlightDot1 ? C.red : C.ink, highlightDot1 ? 6.5 : 5, highlightDot1 ? 14 : 0);
      dot(3, 2, C.ink, 5, 0);

      const guide = (x, y, col, lab) => {
        g.save(); g.setLineDash([4, 4]); g.strokeStyle = col; g.globalAlpha *= 0.65; g.lineWidth = 1.3;
        g.beginPath(); g.moveTo(PX(x), PY(y)); g.lineTo(PX(0), PY(y));
        g.moveTo(PX(x), PY(y)); g.lineTo(PX(x), PY(0)); g.stroke(); g.restore();
        dot(x, y, col, 6.5, 14);
        if (lab) txt(g, lab, PX(x), PY(y) - 13, col, narrow ? 11 : 12, 'center', true, MONO);
      };

      if (idx <= 5){
        const xL = idx === 0 ? 0.25 + (0.93 - 0.25) * ease(u) : 0.93;
        guide(xL, xL + 1, C.ink, idx <= 1 ? 'x → 1⁻' : '');
        if (idx >= 2){
          const xR = idx === 2 ? 1.85 - (1.85 - 1.07) * ease(u) : 1.07;
          guide(xR, xR + 1, C.red, idx <= 3 ? 'x → 1⁺' : '');
        }
        if (idx >= 3){
          txt(g, 'L = 2', PX(0) + 10, PY(2) - 7, C.red, narrow ? 11 : 13, 'left', true, MONO);
        }
        if (highlightDot1){
          const p = idx === 4 ? ease(u) : 1;
          g.save(); g.globalAlpha *= p;
          txt(g, 'f(1) = 3', PX(1) + 12, PY(3) + 4, C.red, narrow ? 11 : 13, 'left', true, MONO);
          txt(g, 'hole at y = 2', PX(1) + 12, PY(2) + 14, C.ink, narrow ? 10 : 12, 'left', false, MONO);
          g.restore();
        }
      } else if (seg.k !== 'fade'){
        const xL = idx === 6 ? 2.15 + (2.93 - 2.15) * ease(u) : 2.93;
        guide(xL, xL + 1, C.ink, idx <= 7 ? 'x → 3⁻' : '');
        txt(g, '4', PX(0) + 8, PY(4) - 6, C.ink, 12, 'left', true, MONO);
        if (idx >= 8){
          const xR = idx === 8 ? 4.05 - (4.05 - 3.07) * ease(u) : 3.07;
          guide(xR, 1 + 0.35 * (xR - 3), C.red, 'x → 3⁺');
          if (idx === 9){
            const gx = PX(3) + (narrow ? 16 : 22);
            arrow(g, gx, PY(2.5) - 6, gx, PY(4) + 5, C.red, 2.2);
            arrow(g, gx, PY(2.5) + 6, gx, PY(1) - 5, C.red, 2.2);
            txt(g, '4 ≠ 1 (jump)', gx + 8, PY(2.5) + 4, C.red, narrow ? 11 : 12, 'left', true, MONO);
          }
        }
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'one-sided limits' : 'one-sided & two-sided limits', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- limitExplorer (Calculus 1 Lecture 4): drag x across a on 0/0 holes & piecewise jumps ---------- */
  Lab.limitExplorer = function(el, o){
    const PRESETS = [
      {
        label: '(x²+x−6)/(x−2) · a = 2', a: 2, dxMin: -1.5, dxMax: 1.5, win: [-0.5, 4.2, 1.5, 7.8],
        fn: x => Math.abs(x - 2) < 1e-7 ? NaN : (x * x + x - 6) / (x - 2),
        holes: [[2, 5]], dots: [], L: '5',
        how: 'At x = 2 direct substitution gives 0/0. Factoring (x − 2)(x + 3)/(x − 2) = x + 3 (for x ≠ 2) leaves one open hole at (2, 5), so both sides approach L = 5.'
      },
      {
        label: '(x²−6x+8)/(x²−4) · a = 2', a: 2, dxMin: -1.4, dxMax: 1.5, win: [0.2, 4.2, -1.6, 0.8],
        fn: x => Math.abs(x - 2) < 1e-7 ? NaN : (x * x - 6 * x + 8) / (x * x - 4),
        holes: [[2, -0.5]], dots: [], L: '−0.5 (−1/2)',
        how: 'Slide 26 Ex 6a: 0/0 at x = 2. Factor (x − 2)(x − 4)/[(x − 2)(x + 2)] = (x − 4)/(x + 2) → (2 − 4)/(2 + 2) = −1/2.'
      },
      {
        label: '(√x − 1)/(x − 1) · a = 1', a: 1, dxMin: -0.95, dxMax: 1.5, win: [0, 2.8, 0.2, 1.15],
        fn: x => x < 0 || Math.abs(x - 1) < 1e-7 ? NaN : (Math.sqrt(x) - 1) / (x - 1),
        holes: [[1, 0.5]], dots: [], L: '0.5 (1/2)',
        how: 'Slide 28 Ex 6b: multiply by the conjugate (√x + 1)/(√x + 1) → (x − 1)/[(x − 1)(√x + 1)] = 1/(√x + 1) → 1/(1 + 1) = 1/2.'
      },
      {
        label: 'Piecewise jump · a = 1', a: 1, dxMin: -1.4, dxMax: 1.5, win: [-0.6, 3.0, -0.4, 5.4],
        fn: x => x <= 1 ? -2 * x + 4 : Math.sqrt(x - 1),
        holes: [[1, 0]], dots: [[1, 2]], L: 'DNE (2 ≠ 0)',
        how: 'Slides 24–25: from the left, −2(1) + 4 = 2; from the right, √(1 − 1) = 0. Because 2 ≠ 0, the two-sided limit at x = 1 does not exist.'
      }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="300" data-minh="240"></canvas>
      <div class="ctrls">${slider('dx', 'offset Δx = x − a', -1.5, 1.5, 0.05, -0.35)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=dx]');
    function setP(i){
      pi = i; const p = PRESETS[i];
      sl.min = p.dxMin; sl.max = p.dxMax; sl.step = 0.05; sl.value = -0.35;
    }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setP(+b.dataset.p); draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const dx = +sl.value, x = +(p.a + dx).toFixed(4), atA = Math.abs(dx) < 1e-6;
      q('[data-o=dx]').textContent = (dx >= 0 ? '+' : '') + dx.toFixed(2) + ` (x = ${x.toFixed(2)})`;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, L = narrow ? 40 : 54, R = w - 20, T = 22, B = h - 32;
      const [xa, xb, ya, yb] = p.win;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa), PY = v => B - (B - T) * (v - ya) / (yb - ya);
      const ax = xa <= 0 && xb >= 0 ? PX(0) : L, ay = ya <= 0 && yb >= 0 ? PY(0) : B;
      const sx = (xb - xa) > 3.5 ? 1 : 0.5, sy = (yb - ya) > 4 ? 1 : 0.5;
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa / sx) * sx; v <= xb + 1e-9; v += sx){ g.beginPath(); g.moveTo(PX(v), T); g.lineTo(PX(v), B); g.stroke(); }
      for (let v = Math.ceil(ya / sy) * sy; v <= yb + 1e-9; v += sy){ g.beginPath(); g.moveTo(L, PY(v)); g.lineTo(R, PY(v)); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, T); g.lineTo(ax, B); g.stroke();
      for (let v = Math.ceil(xa / sx) * sx; v <= xb + 1e-9; v += sx){ if (Math.abs(v) > 1e-9) txt(g, +v.toFixed(1), PX(v), B + 15, C.muted, 10, 'center', false, MONO); }
      for (let v = Math.ceil(ya / sy) * sy; v <= yb + 1e-9; v += sy){ if (Math.abs(v) > 1e-9) txt(g, +v.toFixed(1), L - 6, PY(v) + 4, C.muted, 10, 'right', false, MONO); }

      g.save(); g.setLineDash([5, 5]); g.strokeStyle = 'rgba(196,205,215,.35)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(PX(p.a), T); g.lineTo(PX(p.a), B); g.stroke(); g.restore();
      txt(g, `a = ${p.a}`, PX(p.a) + 5, T + 12, C.muted, 11, 'left', false, MONO);

      g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.5;
      [[xa, p.a - 0.004], [p.a + 0.004, xb]].forEach(([s0, s1]) => {
        if (s1 <= s0) return;
        g.beginPath(); let pen = false;
        for (let i = 0; i <= 200; i++){
          const vx = s0 + (s1 - s0) * i / 200, vy = p.fn(vx);
          if (!isFinite(vy) || vy < ya - 5 || vy > yb + 5){ pen = false; continue; }
          pen ? g.lineTo(PX(vx), PY(vy)) : g.moveTo(PX(vx), PY(vy)); pen = true;
        }
        g.stroke();
      });
      g.restore();

      p.holes.forEach(([hx, hy]) => {
        g.save(); if (atA){ g.shadowColor = C.red; g.shadowBlur = 12; }
        g.beginPath(); g.arc(PX(hx), PY(hy), 5.5, 0, 7);
        g.fillStyle = C.bg2; g.fill(); g.strokeStyle = atA ? C.red : C.ink; g.lineWidth = 2.2; g.stroke(); g.restore();
      });
      p.dots.forEach(([dx0, dy0]) => {
        g.fillStyle = C.ink; g.beginPath(); g.arc(PX(dx0), PY(dy0), 5.5, 0, 7); g.fill();
      });

      const fx = p.fn(x), ok = isFinite(fx);
      if (ok && fx >= ya && fx <= yb){
        g.save(); g.setLineDash([4, 4]); g.strokeStyle = 'rgba(231,119,111,.6)'; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(PX(x), PY(fx)); g.lineTo(L, PY(fx));
        g.moveTo(PX(x), PY(fx)); g.lineTo(PX(x), B); g.stroke(); g.restore();
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(x), PY(fx), 6, 0, 7); g.fill(); g.restore();
      }
      const fL = p.fn(p.a - 0.01), fR = p.fn(p.a + 0.01);
      q('.readout').innerHTML = `<div><b>x</b>${x.toFixed(2)}</div>`
        + `<div><b>f(x)</b><span style="color:${C.red}">${ok ? fx.toFixed(4) : '0/0 (undefined)'}</span></div>`
        + `<div><b>f(${(p.a - 0.01).toFixed(2)}) → left</b>${fL.toFixed(4)}</div>`
        + `<div><b>right ← f(${(p.a + 0.01).toFixed(2)})</b>${fR.toFixed(4)}</div>`
        + `<div><b>lim<sub>x→${p.a}</sub> f(x)</b>${p.L}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">WHY</span><div>${p.how}</div>`;
    }
    setP(0); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- squeeze (Calculus 1 Lecture 4): −x² ≤ x² sin(1/x) ≤ +x² pinching to 0 as x → 0 ---------- */
  Anim.squeeze = function(cv, o){
    const CAP = [
      'Start from −1 ≤ sin(1/x) ≤ 1. Multiply by x² ≥ 0: the parabolas +x² and −x² form an outer funnel',
      'g(x) = x² sin(1/x) (red) oscillates faster and faster near x = 0, yet never escapes ±x²',
      'Slide x → 0 from both sides: the ceiling +x² → 0 and the floor −x² → 0 pinch the gap shut',
      'Squeeze Theorem: trapped between two curves that both meet at 0, lim_{x→0} x² sin(1/x) = 0'
    ];
    const SEG = [
      { k: 'bounds', d: 1.4 }, { k: 'stop', d: 3.8, i: 0 },
      { k: 'osc',    d: 1.6 }, { k: 'stop', d: 4.0, i: 1 },
      { k: 'pinch',  d: 2.8 }, { k: 'stop', d: 3.8, i: 2 },
      { k: 'close',  d: 1.4 }, { k: 'stop', d: 4.4, i: 3 },
      { k: 'fade',   d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 36 : 56, R = w - (narrow ? 18 : 36), TP = 44, BT = h - 40;
      const XM = 0.82, YM = 0.72;
      const PX = x => L + (R - L) * (x + XM) / (2 * XM), PY = y => BT - (BT - TP) * (y + YM) / (2 * YM);
      const ox = PX(0), oy = PY(0);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      [-0.6, -0.3, 0.3, 0.6].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      [-0.5, -0.25, 0.25, 0.5].forEach(y => { g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, oy); g.lineTo(R, oy); g.moveTo(ox, TP); g.lineTo(ox, BT); g.stroke();
      txt(g, '−0.5', PX(-0.5), oy + 15, C.muted, 10, 'center', false, MONO);
      txt(g, '0.5',  PX(0.5),  oy + 15, C.muted, 10, 'center', false, MONO);
      txt(g, '0.5',  ox - 7,   PY(0.5) + 4, C.muted, 10, 'right', false, MONO);
      txt(g, '−0.5', ox - 7,   PY(-0.5) + 4, C.muted, 10, 'right', false, MONO);

      const bProg = idx === 0 ? ease(u) : 1, xLim = XM * bProg;
      g.save();
      g.fillStyle = 'rgba(196,205,215,.07)';
      g.beginPath();
      for (let i = 0; i <= 140; i++){ const x = -xLim + 2 * xLim * i / 140; i ? g.lineTo(PX(x), PY(x * x)) : g.moveTo(PX(x), PY(x * x)); }
      for (let i = 140; i >= 0; i--){ const x = -xLim + 2 * xLim * i / 140; g.lineTo(PX(x), PY(-x * x)); }
      g.closePath(); g.fill();
      [1, -1].forEach(sgn => {
        g.strokeStyle = C.ink; g.lineWidth = 2.2; g.beginPath();
        for (let i = 0; i <= 140; i++){ const x = -xLim + 2 * xLim * i / 140, y = sgn * x * x; i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)); }
        g.stroke();
      });
      g.restore();
      if (bProg > 0.85){
        txt(g, narrow ? '+x²' : 'h(x) = +x²', R - 6, PY(0.67) - 6, C.ink, narrow ? 11 : 12, 'right', true, MONO);
        txt(g, narrow ? '−x²' : 'f(x) = −x²', R - 6, PY(-0.67) + 14, C.ink, narrow ? 11 : 12, 'right', true, MONO);
      }

      if (idx >= 2){
        const oProg = idx === 2 ? ease(u) : 1, maxX = XM * oProg;
        g.save(); g.strokeStyle = C.red; g.lineWidth = 2.1; g.beginPath();
        const M = 900;
        for (let i = 0; i <= M; i++){
          const s = -1 + 2 * i / M;
          const x = maxX * (0.25 * s + 0.75 * s * s * s);
          const y = Math.abs(x) < 1e-5 ? 0 : x * x * Math.sin(1 / x);
          i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
        }
        g.stroke(); g.restore();
      }

      if (idx >= 4){
        const c = idx === 4 ? 0.72 - (0.72 - 0.18) * ease(u) : idx === 5 ? 0.18 : idx === 6 ? 0.18 * (1 - ease(u)) : 0;
        if (c > 0.01){
          [-c, c].forEach(cx => {
            g.save(); g.strokeStyle = 'rgba(231,119,111,.75)'; g.lineWidth = 2;
            g.beginPath(); g.moveTo(PX(cx), PY(-cx * cx)); g.lineTo(PX(cx), PY(cx * cx)); g.stroke();
            g.fillStyle = C.ink; g.beginPath(); g.arc(PX(cx), PY(cx * cx), 4, 0, 7); g.arc(PX(cx), PY(-cx * cx), 4, 0, 7); g.fill();
            g.restore();
          });
          txt(g, `gap = ±${(c * c).toFixed(2)}`, ox, TP + 16, C.red, narrow ? 11 : 12, 'center', true, MONO);
        } else {
          g.save(); g.shadowColor = C.red; g.shadowBlur = 16;
          g.fillStyle = C.red; g.beginPath(); g.arc(ox, oy, 6.5, 0, 7); g.fill();
          g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(ox, oy, 11, 0, 7); g.stroke();
          g.restore();
          txt(g, 'L = 0', ox + 16, oy - 10, C.red, 13, 'left', true, MONO);
        }
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'squeeze theorem' : 'squeeze theorem · −x² ≤ x² sin(1/x) ≤ x²', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- asymptoteCheck (Calculus 1 Lecture 4): sign check nonzero/0± = ±∞ & Hole vs Vertical Asymptote ---------- */
  Lab.asymptoteCheck = function(el, o){
    const PRESETS = [
      {
        label: '(2 − 5x)/(x − 3)', win: [-1, 7, -16, 16], x0: 2.6,
        num: x => 2 - 5 * x, den: x => x - 3, vas: [3], holes: [],
        summary: 'Denominator = 0 at x = 3, numerator = 2 − 15 = −13 ≠ 0. Left (x → 3⁻): (−13)/(0⁻) = +∞. Right (x → 3⁺): (−13)/(0⁺) = −∞ → vertical asymptote x = 3.'
      },
      {
        label: '(x²−4x+3)/(x²−1) · hole + VA', win: [-4, 4, -8, 8], x0: 0.7,
        num: x => x * x - 4 * x + 3, den: x => x * x - 1, vas: [-1], holes: [[1, -1]],
        summary: 'Slide 43: factor (x − 1)(x − 3)/[(x − 1)(x + 1)] = (x − 3)/(x + 1). The (x − 1) cancels → OPEN HOLE at (1, −1) (NOT a VA!). Only x = −1 stays in the denominator → VA at x = −1.'
      },
      {
        label: '(x − 5)/(x² − 25) · Section 4', win: [-9, 8, -1.5, 1.5], x0: -4.6,
        num: x => x - 5, den: x => x * x - 25, vas: [-5], holes: [[5, 0.1]],
        summary: 'Section 4 p. 7: factor (x − 5)/[(x − 5)(x + 5)] = 1/(x + 5) for x ≠ 5. At x = 5: hole with finite limit 1/10. At x = −5: vertical asymptote (1/0⁻ = −∞, 1/0⁺ = +∞).'
      },
      {
        label: '(x − 2)/(x − 1)³ · Section 4', win: [-2, 4, -15, 15], x0: 0.65,
        num: x => x - 2, den: x => Math.pow(x - 1, 3), vas: [1], holes: [],
        summary: 'Section 4 p. 6: odd power (x − 1)³ keeps the sign of (x − 1), while numerator → −1 at x = 1. Left (1⁻): (−1)/(0⁻) = +∞; Right (1⁺): (−1)/(0⁺) = −∞ → VA at x = 1.'
      }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="300" data-minh="240"></canvas>
      <div class="ctrls">${slider('x', 'test x', -4, 4, 0.05, 2.6)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=x]');
    function setP(i){
      pi = i; const p = PRESETS[i];
      sl.min = p.win[0]; sl.max = p.win[1]; sl.step = 0.05; sl.value = p.x0;
    }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setP(+b.dataset.p); draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const x = +sl.value; q('[data-o=x]').textContent = x.toFixed(2);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, L = narrow ? 40 : 54, R = w - 20, T = 24, B = h - 32;
      const [xa, xb, ya, yb] = p.win;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa), PY = v => B - (B - T) * (v - ya) / (yb - ya);
      const ax = xa <= 0 && xb >= 0 ? PX(0) : L, ay = ya <= 0 && yb >= 0 ? PY(0) : B;
      const sx = niceStep(xb - xa), sy = (yb - ya) <= 4 ? 0.5 : niceStep(yb - ya);
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa / sx) * sx; v <= xb + 1e-9; v += sx){ g.beginPath(); g.moveTo(PX(v), T); g.lineTo(PX(v), B); g.stroke(); }
      for (let v = Math.ceil(ya / sy) * sy; v <= yb + 1e-9; v += sy){ g.beginPath(); g.moveTo(L, PY(v)); g.lineTo(R, PY(v)); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, T); g.lineTo(ax, B); g.stroke();
      for (let v = Math.ceil(xa / sx) * sx; v <= xb + 1e-9; v += sx){ if (Math.abs(v) > 1e-9) txt(g, +v.toFixed(1), PX(v), B + 15, C.muted, 10, 'center', false, MONO); }

      p.vas.forEach(va => {
        g.save(); g.setLineDash([6, 5]); g.strokeStyle = C.red; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(PX(va), T); g.lineTo(PX(va), B); g.stroke(); g.restore();
        txt(g, `VA x = ${va}`, PX(va) + 6, T + 13, C.red, 11, 'left', true, MONO);
      });

      const evalF = vx => {
        const d = p.den(vx);
        if (Math.abs(d) < 1e-7) return NaN;
        return p.num(vx) / d;
      };
      const cuts = [xa, ...p.vas, ...p.holes.map(h0 => h0[0]), xb].sort((a, b) => a - b);
      g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.4;
      for (let k = 0; k < cuts.length - 1; k++){
        const s0 = cuts[k] + (k > 0 ? 0.008 : 0), s1 = cuts[k + 1] - (k + 1 < cuts.length - 1 ? 0.008 : 0);
        if (s1 <= s0) continue;
        g.beginPath(); let pen = false;
        for (let i = 0; i <= 220; i++){
          const vx = s0 + (s1 - s0) * i / 220, vy = evalF(vx);
          if (!isFinite(vy) || vy < ya - (yb - ya) || vy > yb + (yb - ya)){ pen = false; continue; }
          pen ? g.lineTo(PX(vx), PY(vy)) : g.moveTo(PX(vx), PY(vy)); pen = true;
        }
        g.stroke();
      }
      g.restore();

      p.holes.forEach(([hx, hy]) => {
        g.beginPath(); g.arc(PX(hx), PY(hy), 5.5, 0, 7);
        g.fillStyle = C.bg2; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2.2; g.stroke();
        txt(g, `hole (${hx}, ${hy})`, PX(hx) - 8, PY(hy) - 10, C.ink, 11, 'right', true, MONO);
      });

      const numV = p.num(x), denV = p.den(x), fx = Math.abs(denV) < 1e-6 ? NaN : numV / denV;
      if (isFinite(fx)){
        const cy = Math.max(T + 6, Math.min(B - 6, PY(fx)));
        g.save(); g.setLineDash([3, 4]); g.strokeStyle = 'rgba(231,119,111,.55)';
        g.beginPath(); g.moveTo(PX(x), B); g.lineTo(PX(x), cy); g.stroke(); g.restore();
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(x), cy, 6, 0, 7); g.fill(); g.restore();
      }
      const sgnStr = v => Math.abs(v) < 1e-6 ? '0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2);
      q('.readout').innerHTML = `<div><b>x</b>${x.toFixed(2)}</div>`
        + `<div><b>numerator</b>${sgnStr(numV)}</div>`
        + `<div><b>denominator</b>${sgnStr(denV)}</div>`
        + `<div><b>f(x) = num/den</b><span style="color:${C.red}">${isFinite(fx) ? fx.toFixed(3) : (Math.abs(numV) < 1e-6 ? '0/0 (hole)' : '±∞ (VA)')}</span></div>`
        + `<div><b>VA / hole</b>VA: x = ${p.vas.join(', ')}${p.holes.length ? ` · hole: x = ${p.holes[0][0]}` : ''}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">SIGN CHECK</span><div>${p.summary}</div>`;
    }
    setP(0); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- compositePipe (Calculus 1 Lecture 2): x → g(x) = √x → f(u) = u² − 16 (Slides 40–41 domain trap) ---------- */
  Anim.compositePipe = function(cv, o){
    const CAP = [
      'Input x = 9 passes through inner g(x) = √x → 3, then outer f(u) = u² − 16 → −7',
      'Input x = 0 is valid: g(0) = 0, then f(0) = −16',
      'Input x = −4 is BLOCKED at the inner gate g(x) = √x (negative under square root)',
      'Even though (√x)² − 16 simplifies to x − 16, x must enter g first: D_{f∘g} = [0, ∞)'
    ];
    const SEG = [
      { k: 'run9',  d: 2.8 }, { k: 'stop', d: 3.6, i: 0 },
      { k: 'run0',  d: 2.2 }, { k: 'stop', d: 3.2, i: 1 },
      { k: 'block', d: 2.2 }, { k: 'stop', d: 4.0, i: 2 },
      { k: 'stop',  d: 4.2, i: 3 },
      { k: 'fade',  d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const cy = h * 0.52, bw = Math.min(w * (narrow ? 0.31 : 0.22), 146), bh = narrow ? 64 : 74;
      const gx = w * (narrow ? 0.32 : 0.34), fx = w * (narrow ? 0.70 : 0.68), xIn = w * 0.08, xOut = w * 0.92;

      // pipes
      g.strokeStyle = C.soft; g.lineWidth = 2;
      g.beginPath(); g.moveTo(xIn, cy); g.lineTo(gx - bw / 2, cy);
      g.moveTo(gx + bw / 2, cy); g.lineTo(fx - bw / 2, cy);
      g.moveTo(fx + bw / 2, cy); g.lineTo(xOut, cy); g.stroke();

      const drawBox = (cx, title, eq, col, glow) => {
        g.save(); if (glow){ g.shadowColor = col; g.shadowBlur = 18; }
        g.fillStyle = glow ? 'rgba(231,119,111,.16)' : '#1D242D';
        g.strokeStyle = col; g.lineWidth = 2;
        g.fillRect(cx - bw / 2, cy - bh / 2, bw, bh); g.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh); g.restore();
        txt(g, title, cx, cy - bh / 2 - 10, C.muted, narrow ? 10 : 11, 'center', false, MONO);
        txt(g, eq, cx, cy + 5, C.ink, narrow ? 12 : 15, 'center', true, MONO);
      };

      const isBlock = idx === 4 || idx === 5;
      const gActive = (idx === 0 && u > 0.2 && u < 0.55) || (idx === 2 && u > 0.2 && u < 0.55) || isBlock;
      const fActive = (idx === 0 && u > 0.6 && u < 0.9) || (idx === 2 && u > 0.6 && u < 0.9);
      drawBox(gx, 'INNER g', 'g(x) = √x', isBlock ? C.red : gActive ? C.ink : '#596574', gActive);
      drawBox(fx, 'OUTER f', 'f(u) = u² − 16', fActive ? C.red : '#596574', fActive);

      const chip = (x, label, col) => {
        g.save(); g.shadowColor = col; g.shadowBlur = 12;
        g.fillStyle = col; g.beginPath(); g.arc(x, cy, 7, 0, 7); g.fill(); g.restore();
        txt(g, label, x, cy - 16, col, narrow ? 12 : 14, 'center', true, MONO);
      };

      if (idx === 0 || idx === 1){
        const p = idx === 0 ? ease(u) : 1;
        const px = xIn + (xOut - xIn) * p;
        const lab = px < gx ? 'x = 9' : px < fx ? 'g(9) = 3' : '−7';
        chip(px, lab, px > fx ? C.red : C.ink);
      } else if (idx === 2 || idx === 3){
        const p = idx === 2 ? ease(u) : 1;
        const px = xIn + (xOut - xIn) * p;
        const lab = px < gx ? 'x = 0' : px < fx ? 'g(0) = 0' : '−16';
        chip(px, lab, px > fx ? C.red : C.ink);
      } else if (idx === 4 || idx === 5){
        const p = idx === 4 ? ease(Math.min(1, u * 1.4)) : 1;
        const stopX = gx - bw / 2 - 14;
        const px = xIn + (stopX - xIn) * p;
        chip(px, 'x = −4', C.red);
        if (p > 0.85){
          txt(g, '✗ blocked (x < 0)', gx - bw / 2, cy + bh / 2 + 22, C.red, narrow ? 11 : 12, 'center', true, MONO);
        }
      } else if (idx === 6){
        txt(g, 'D_{f∘g} = [0, ∞)', w / 2, cy + bh / 2 + 28, C.red, narrow ? 14 : 16, 'center', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'composite f(g(x))' : 'composite function · f(g(x)) = (√x)² − 16', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- transformSteps (Calculus 1 Lecture 2): build y = −(x − 2)² + 3 step by step from y = x² ---------- */
  Anim.transformSteps = function(cv, o){
    const CAP = [
      'Start with the base parabola y = x²: vertex at (0, 0), opening upward',
      'Step 1 (horizontal shift): y = (x − 2)² shifts RIGHT 2 units → vertex moves to (2, 0)',
      'Step 2 (reflect across x-axis): y = −(x − 2)² flips downward, vertex stays at (2, 0)',
      'Step 3 (vertical shift): y = −(x − 2)² + 3 shifts UP 3 units → final vertex at (2, 3)'
    ];
    const SEG = [
      { k: 'stop',  d: 3.4, i: 0 },
      { k: 'shiftX', d: 1.8 }, { k: 'stop', d: 3.8, i: 1 },
      { k: 'flip',   d: 1.8 }, { k: 'stop', d: 3.8, i: 2 },
      { k: 'shiftY', d: 1.8 }, { k: 'stop', d: 4.2, i: 3 },
      { k: 'fade',   d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 36 : 52, R = w - (narrow ? 18 : 30), TP = 44, BT = h - 38;
      const xa = -3.5, xb = 6.5, ya = -4.5, yb = 5.5;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      const ax = PX(0), ay = PY(0);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let x = -3; x <= 6; x++){ g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); }
      for (let y = -4; y <= 5; y++){ g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, TP); g.lineTo(ax, BT); g.stroke();
      for (let x = -2; x <= 6; x += 2){ if (x) txt(g, String(x), PX(x), ay + 15, C.muted, 10, 'center', false, MONO); }
      for (let y = -4; y <= 4; y += 2){ if (y) txt(g, String(y), ax - 7, PY(y) + 4, C.muted, 10, 'right', false, MONO); }

      const plotP = (fn, col, wd, dash) => {
        g.save(); g.beginPath(); g.rect(L, TP, R - L, BT - TP); g.clip();
        g.strokeStyle = col; g.lineWidth = wd; if (dash) g.setLineDash(dash); g.beginPath();
        let pen = false;
        for (let i = 0; i <= 200; i++){
          const x = xa + (xb - xa) * i / 200, y = fn(x);
          if (y < ya - 4 || y > yb + 4){ pen = false; continue; }
          pen ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)); pen = true;
        }
        g.stroke(); g.restore();
      };

      // base y = x² faint dashed reference
      plotP(x => x * x, '#596574', 1.6, [5, 5]);

      const b = idx === 0 ? 0 : idx === 1 ? 2 * ease(u) : 2;
      const c = idx <= 2 ? 1 : idx === 3 ? 1 - 2 * ease(u) : -1;
      const d = idx <= 4 ? 0 : idx === 5 ? 3 * ease(u) : 3;

      plotP(x => c * (x - b) * (x - b) + d, idx === 0 ? C.ink : C.red, 2.6, null);
      // vertex dot
      g.save(); g.shadowColor = idx === 0 ? C.ink : C.red; g.shadowBlur = 12;
      g.fillStyle = idx === 0 ? C.ink : C.red;
      g.beginPath(); g.arc(PX(b), PY(d), 6, 0, 7); g.fill(); g.restore();
      const vLab = `(${b.toFixed(0)}, ${d.toFixed(0)})`;
      txt(g, vLab, PX(b) + 10, PY(d) - 8, idx === 0 ? C.ink : C.red, 12, 'left', true, MONO);

      const eqText = idx === 0 ? 'y = x²' : idx <= 2 ? 'y = (x − 2)²' : idx <= 4 ? 'y = −(x − 2)²' : 'y = −(x − 2)² + 3';
      txt(g, eqText, R - 8, TP + 16, idx === 0 ? C.ink : C.red, narrow ? 12 : 14, 'right', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'transformations' : 'graph transformations · step by step', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- inverseTrigSlice (Calculus 1 Lecture 3): Horizontal Line Test on sin x → restrict to [−π/2, π/2] → Slide 19 trap ---------- */
  Anim.inverseTrigSlice = function(cv, o){
    const CAP = [
      'Full y = sin x fails the Horizontal Line Test: y = 0.71 hits the wave multiple times (not one-to-one)',
      'Restrict the domain to [−π/2, π/2] (red): now every horizontal line hits at most once → sin⁻¹ x exists',
      'Slide 19 trap: 3π/4 is outside [−π/2, π/2], but sin(3π/4) = √2/2 = sin(π/4) on the same horizontal line',
      'Therefore sin⁻¹(sin(3π/4)) = π/4 (NOT 3π/4) — always land inside the principal range [−π/2, π/2]'
    ];
    const SEG = [
      { k: 'full', d: 1.4 }, { k: 'stop', d: 3.8, i: 0 },
      { k: 'trim', d: 1.4 }, { k: 'stop', d: 3.8, i: 1 },
      { k: 'trap', d: 1.8 }, { k: 'stop', d: 4.0, i: 2 },
      { k: 'stop', d: 4.0, i: 3 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 32 : 48, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 38;
      const PI = Math.PI, xa = -1.6 * PI, xb = 1.6 * PI, ya = -1.35, yb = 1.35;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      const ax = PX(0), ay = PY(0);

      // grid & axes
      g.strokeStyle = C.faint; g.lineWidth = 1;
      [-PI, -PI / 2, PI / 2, PI].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      [-1, 1].forEach(y => { g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, TP); g.lineTo(ax, BT); g.stroke();
      [[-PI, '−π'], [-PI / 2, '−π/2'], [PI / 2, 'π/2'], [PI, 'π']].forEach(([x, lb]) => txt(g, lb, PX(x), ay + 15, C.muted, 10, 'center', false, MONO));
      txt(g, '1', ax - 7, PY(1) + 4, C.muted, 10, 'right', false, MONO);
      txt(g, '−1', ax - 7, PY(-1) + 4, C.muted, 10, 'right', false, MONO);

      const trimP = idx < 2 ? 0 : idx === 2 ? ease(u) : 1;
      // shade principal strip [−π/2, π/2]
      if (trimP > 0){
        g.save(); g.fillStyle = `rgba(231,119,111,${0.09 * trimP})`;
        g.fillRect(PX(-PI / 2), TP, PX(PI / 2) - PX(-PI / 2), BT - TP); g.restore();
      }

      // full sin x wave (dims outside [−π/2, π/2] when trimmed)
      g.save(); g.strokeStyle = C.ink; g.globalAlpha *= (1 - 0.72 * trimP); g.lineWidth = 2.4; g.beginPath();
      for (let i = 0; i <= 240; i++){
        const x = xa + (xb - xa) * i / 240, y = Math.sin(x);
        i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
      }
      g.stroke(); g.restore();

      // highlighted principal branch [−π/2, π/2] in red
      if (trimP > 0){
        g.save(); g.strokeStyle = C.red; g.lineWidth = 3; g.globalAlpha *= trimP; g.beginPath();
        for (let i = 0; i <= 100; i++){
          const x = -PI / 2 + PI * i / 100, y = Math.sin(x);
          i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
        }
        g.stroke(); g.restore();
      }

      const yLine = Math.SQRT1_2; // √2/2 ≈ 0.707
      if (idx <= 1){
        const p = idx === 0 ? ease(u) : 1;
        g.save(); g.setLineDash([5, 5]); g.strokeStyle = C.red; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(L, PY(yLine)); g.lineTo(L + (R - L) * p, PY(yLine)); g.stroke(); g.restore();
        if (p > 0.7){
          [-5 * PI / 4, PI / 4, 3 * PI / 4].forEach(hx => {
            g.save(); g.shadowColor = C.red; g.shadowBlur = 10; g.fillStyle = C.red;
            g.beginPath(); g.arc(PX(hx), PY(yLine), 5.5, 0, 7); g.fill(); g.restore();
          });
          txt(g, '3 hits → NOT 1-to-1', R - 8, PY(yLine) - 10, C.red, narrow ? 10 : 12, 'right', true, MONO);
        }
      } else if (idx <= 3){
        g.save(); g.setLineDash([5, 5]); g.strokeStyle = 'rgba(231,119,111,.7)'; g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(L, PY(yLine)); g.lineTo(R, PY(yLine)); g.stroke(); g.restore();
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(PI / 4), PY(yLine), 6, 0, 7); g.fill(); g.restore();
        txt(g, '1 hit only ✓', PX(PI / 4) + 10, PY(yLine) - 10, C.red, narrow ? 11 : 12, 'left', true, MONO);
      } else if (seg.k !== 'fade'){
        // Slide 19 trap: arrow from x = 3π/4 back to x = π/4 at y = √2/2
        const p = idx === 4 ? ease(u) : 1;
        const xStart = 3 * PI / 4, xEnd = PI / 4, xCur = xStart + (xEnd - xStart) * p;
        g.fillStyle = C.ink; g.beginPath(); g.arc(PX(xStart), PY(yLine), 5.5, 0, 7); g.fill();
        txt(g, '3π/4', PX(xStart), PY(yLine) - 11, C.ink, 11, 'center', true, MONO);
        g.save(); g.setLineDash([4, 4]); g.strokeStyle = C.red; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(PX(xStart), PY(yLine)); g.lineTo(PX(xCur), PY(yLine)); g.stroke(); g.restore();
        g.save(); g.shadowColor = C.red; g.shadowBlur = 14; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(xCur), PY(yLine), 6.5, 0, 7); g.fill(); g.restore();
        if (p > 0.92) txt(g, 'π/4 ✓', PX(xEnd) - 8, PY(yLine) - 11, C.red, 12, 'right', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'inverse sin⁻¹ x' : 'restricting sin x to [−π/2, π/2]', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- rightTriangleTrig (Calculus 1 Lecture 3): simplify sin(tan⁻¹ x) with a right triangle (Slide 26) ---------- */
  Anim.rightTriangleTrig = function(cv, o){
    const CAP = [
      'Step 1: let θ = tan⁻¹ x, which means tan θ = x = x / 1',
      'Step 2: label opposite = x (red) and adjacent = 1 (white) on a right triangle',
      'Step 3: Pythagoras gives hypotenuse = √(1² + x²) = √(1 + x²)',
      'Step 4: read off the outer function → sin(tan⁻¹ x) = opp / hyp = x / √(1 + x²)'
    ];
    const SEG = [
      { k: 'tri',  d: 1.0 }, { k: 'stop', d: 3.4, i: 0 },
      { k: 'legs', d: 1.0 }, { k: 'stop', d: 3.6, i: 1 },
      { k: 'hyp',  d: 1.0 }, { k: 'stop', d: 3.8, i: 2 },
      { k: 'read', d: 1.0 }, { k: 'stop', d: 4.4, i: 3 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const tw = Math.min(w * (narrow ? 0.56 : 0.44), 260), th = Math.min(h * 0.46, 155);
      const xA = w * 0.5 - tw * 0.52, yA = h * 0.56 + th * 0.44;
      const xB = xA + tw, yB = yA;
      const xC = xB, yC = yA - th;

      // right-angle square at B
      const sq = 14;
      g.strokeStyle = C.soft; g.lineWidth = 1.4;
      g.strokeRect(xB - sq, yB - sq, sq, sq);

      // angle arc at A
      g.strokeStyle = C.ink; g.lineWidth = 1.6;
      g.beginPath(); g.arc(xA, yA, 32, -Math.atan2(th, tw), 0); g.stroke();
      txt(g, 'θ', xA + 42, yA - 8, C.ink, 15, 'left', true, MONO);

      const drawSeg = (x1, y1, x2, y2, col, wd, glow) => {
        g.save(); if (glow){ g.shadowColor = col; g.shadowBlur = 14; }
        g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
      };

      const oppGlow = idx === 2 || idx === 3 || idx === 6 || idx === 7;
      const hypGlow = idx >= 4 && idx <= 7;
      drawSeg(xA, yA, xB, yB, C.ink, 2.6, idx === 2 || idx === 3 ? 10 : 0);
      drawSeg(xB, yB, xC, yC, oppGlow ? C.red : C.ink, oppGlow ? 3.2 : 2.6, oppGlow ? 14 : 0);
      drawSeg(xA, yA, xC, yC, hypGlow ? (idx >= 6 ? C.red : C.ink) : '#596574', hypGlow ? 3.2 : 2.2, hypGlow ? 14 : 0);

      if (idx >= 2){
        txt(g, 'adj = 1', (xA + xB) / 2, yA + 22, C.ink, narrow ? 12 : 14, 'center', true, MONO);
        txt(g, 'opp = x', xB + 12, (yB + yC) / 2 + 4, C.red, narrow ? 12 : 14, 'left', true, MONO);
      }
      if (idx >= 4){
        txt(g, 'hyp = √(1 + x²)', (xA + xC) / 2 - 14, (yA + yC) / 2 - 12, idx >= 6 ? C.red : C.ink, narrow ? 12 : 14, 'right', true, MONO);
      }
      if (idx >= 6){
        txt(g, 'sin θ = x / √(1 + x²)', w / 2, 66, C.red, narrow ? 13 : 16, 'center', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'right-triangle trig' : 'right-triangle method · sin(tan⁻¹ x)', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- twoAsymptotes (Calculus 1 Lecture 5): two horizontal asymptotes y = ±2 for an even-root rational function ---------- */
  Anim.twoAsymptotes = function(cv, o){
    const CAP = [
      'As x → +∞, √(x²) = +x (positive), so the curve levels off at the upper horizontal asymptote y = +2',
      'As x → −∞, √(x²) = |x| = −x (negative!), so the sign flips and the curve levels off at y = −2',
      'Even roots can give TWO different horizontal asymptotes: y = +2 (right) and y = −2 (left)'
    ];
    const SEG = [
      { k: 'goR', d: 2.2 }, { k: 'stop', d: 4.0, i: 0 },
      { k: 'goL', d: 2.2 }, { k: 'stop', d: 4.2, i: 1 },
      { k: 'both', d: 0.6 }, { k: 'stop', d: 4.0, i: 2 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    const F = x => (2 * x) / Math.sqrt(x * x + 1);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 34 : 52, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 38;
      const xa = -7, xb = 7, ya = -3, yb = 3;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      const ox = PX(0), oy = PY(0);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      [-4, -2, 2, 4].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      [-2, 2].forEach(y => { g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, oy); g.lineTo(R, oy); g.moveTo(ox, TP); g.lineTo(ox, BT); g.stroke();
      txt(g, '2', ox - 7, PY(2) + 4, C.muted, 10, 'right', false, MONO);
      txt(g, '−2', ox - 7, PY(-2) + 4, C.muted, 10, 'right', false, MONO);

      // horizontal asymptotes
      const showTop = idx >= 1, showBot = idx >= 3;
      if (showTop){
        g.save(); g.setLineDash([6, 5]); g.strokeStyle = C.red; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(L, PY(2)); g.lineTo(R, PY(2)); g.stroke(); g.restore();
        txt(g, 'HA y = +2', R - 6, PY(2) - 8, C.red, narrow ? 10 : 12, 'right', true, MONO);
      }
      if (showBot){
        g.save(); g.setLineDash([6, 5]); g.strokeStyle = C.red; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(L, PY(-2)); g.lineTo(R, PY(-2)); g.stroke(); g.restore();
        txt(g, 'HA y = −2', L + 6, PY(-2) + 15, C.red, narrow ? 10 : 12, 'left', true, MONO);
      }

      // curve y = 2x / √(x² + 1)
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 200; i++){
        const x = xa + (xb - xa) * i / 200, y = F(x);
        i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
      }
      g.stroke();

      // moving dots
      if (idx <= 1){
        const xr = idx === 0 ? 0.3 + 6.1 * ease(u) : 6.4;
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(xr), PY(F(xr)), 6, 0, 7); g.fill(); g.restore();
        txt(g, 'x → +∞', PX(xr) - 8, PY(F(xr)) + 18, C.red, 11, 'right', true, MONO);
      } else if (idx <= 3){
        const xl = idx === 2 ? -0.3 - 6.1 * ease(u) : -6.4;
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(xl), PY(F(xl)), 6, 0, 7); g.fill(); g.restore();
        txt(g, 'x → −∞', PX(xl) + 8, PY(F(xl)) - 10, C.red, 11, 'left', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'horizontal asymptotes' : 'two horizontal asymptotes · even-root sign flip', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- continuityCheck (Calculus 1 Lecture 5): test the 3 continuity conditions on 4 Section 5 presets ---------- */
  Lab.continuityCheck = function(el, o){
    const PRESETS = [
      {
        label: 'Removable · Section 5 (2)', a: 1, win: [-0.8, 2.8, 0, 4.2],
        fn: x => Math.abs(x - 1) < 1e-6 ? 3 : (x * x - 1) / (x - 1),
        holes: [[1, 2]], dots: [[1, 3]], vas: [],
        c1: '✓ f(1) = 3', c2: '✓ lim = 2', c3: '✗ 2 ≠ 3',
        verdict: 'Removable discontinuity at x = 1: both f(1) = 3 and the limit (= 2) exist, but they do not match (condition 3 fails).'
      },
      {
        label: 'Continuous · Section 5 (3)', a: 2, win: [0, 4, 0.5, 5.2],
        fn: x => Math.abs(x - 2) < 1e-6 ? 3 : (x * x - x - 2) / (x - 2),
        holes: [], dots: [[2, 3]], vas: [],
        c1: '✓ f(2) = 3', c2: '✓ lim = 3', c3: '✓ 3 = 3',
        verdict: 'Continuous at x = 2! Factoring gives (x − 2)(x + 1)/(x − 2) = x + 1 → limit = 3 = f(2). All 3 conditions hold.'
      },
      {
        label: 'Jump discontinuity · a = 1', a: 1, win: [-0.6, 2.8, -0.4, 4.6],
        fn: x => x <= 1 ? -2 * x + 4 : Math.sqrt(x - 1),
        holes: [[1, 0]], dots: [[1, 2]], vas: [],
        c1: '✓ f(1) = 2', c2: '✗ 2 ≠ 0 (DNE)', c3: '✗ fails',
        verdict: 'Jump discontinuity at x = 1: left limit = 2, right limit = 0, so condition 2 fails.'
      },
      {
        label: 'Infinite · 1/(x − 1)', a: 1, win: [-1, 3, -6, 6],
        fn: x => Math.abs(x - 1) < 1e-6 ? NaN : 1 / (x - 1),
        holes: [], dots: [], vas: [1],
        c1: '✗ undefined', c2: '✗ ±∞ (DNE)', c3: '✗ fails',
        verdict: 'Infinite discontinuity at x = 1: vertical asymptote where denominator = 0 (conditions 1 and 2 fail).'
      }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="290" data-minh="230"></canvas>
      <div class="ctrls">${slider('dx', 'offset Δx = x − a', -1.2, 1.2, 0.05, -0.35)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=dx]');
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { pi = +b.dataset.p; sl.value = -0.35; draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const dx = +sl.value, x = +(p.a + dx).toFixed(4);
      q('[data-o=dx]').textContent = (dx >= 0 ? '+' : '') + dx.toFixed(2) + ` (x = ${x.toFixed(2)})`;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, L = narrow ? 38 : 52, R = w - 20, T = 20, B = h - 30;
      const [xa, xb, ya, yb] = p.win;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa), PY = v => B - (B - T) * (v - ya) / (yb - ya);
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa); v <= xb; v++){ g.beginPath(); g.moveTo(PX(v), T); g.lineTo(PX(v), B); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      if (ya <= 0 && yb >= 0){ g.beginPath(); g.moveTo(L, PY(0)); g.lineTo(R, PY(0)); g.stroke(); }
      if (xa <= 0 && xb >= 0){ g.beginPath(); g.moveTo(PX(0), T); g.lineTo(PX(0), B); g.stroke(); }
      g.save(); g.setLineDash([5, 5]); g.strokeStyle = p.vas.length ? C.red : 'rgba(196,205,215,.35)'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(PX(p.a), T); g.lineTo(PX(p.a), B); g.stroke(); g.restore();
      txt(g, `a = ${p.a}`, PX(p.a) + 6, T + 13, p.vas.length ? C.red : C.muted, 11, 'left', true, MONO);

      g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.5;
      [[xa, p.a - 0.008], [p.a + 0.008, xb]].forEach(([s0, s1]) => {
        g.beginPath(); let pen = false;
        for (let i = 0; i <= 180; i++){
          const vx = s0 + (s1 - s0) * i / 180, vy = p.fn(vx);
          if (!isFinite(vy) || vy < ya - 4 || vy > yb + 4){ pen = false; continue; }
          pen ? g.lineTo(PX(vx), PY(vy)) : g.moveTo(PX(vx), PY(vy)); pen = true;
        }
        g.stroke();
      });
      g.restore();

      p.holes.forEach(([hx, hy]) => {
        g.beginPath(); g.arc(PX(hx), PY(hy), 5.5, 0, 7);
        g.fillStyle = C.bg2; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2.2; g.stroke();
      });
      p.dots.forEach(([dx0, dy0]) => {
        g.fillStyle = C.ink; g.beginPath(); g.arc(PX(dx0), PY(dy0), 5.5, 0, 7); g.fill();
      });

      const fx = p.fn(x);
      if (isFinite(fx) && fx >= ya && fx <= yb){
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(x), PY(fx), 6, 0, 7); g.fill(); g.restore();
      }
      q('.readout').innerHTML = `<div><b>x</b>${x.toFixed(2)}</div>`
        + `<div><b>(1) f(${p.a}) defined</b>${p.c1}</div>`
        + `<div><b>(2) lim<sub>x→${p.a}</sub> exists</b>${p.c2}</div>`
        + `<div><b>(3) lim = f(${p.a})</b><span style="color:${p.c3.startsWith('✓') ? C.ink : C.red}">${p.c3}</span></div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">CHECKLIST</span><div>${p.verdict}</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- ivtCrossing (Calculus 1 Lecture 5): Intermediate Value Theorem on f(x) = 2x³ + x − 2 over [−1, 1] ---------- */
  Anim.ivtCrossing = function(cv, o){
    const CAP = [
      'Evaluate the continuous polynomial f(x) = 2x³ + x − 2 at the endpoints: f(−1) = −5 < 0 and f(1) = +1 > 0',
      'Trace the continuous curve from (−1, −5) to (1, +1) without lifting the pen',
      'Because 0 lies between −5 and +1, the curve MUST cross the x-axis at some c ∈ (−1, 1) (here c ≈ 0.84)'
    ];
    const SEG = [
      { k: 'pts',   d: 1.0 }, { k: 'stop', d: 3.8, i: 0 },
      { k: 'trace', d: 2.2 }, { k: 'stop', d: 3.4, i: 1 },
      { k: 'root',  d: 0.8 }, { k: 'stop', d: 4.4, i: 2 },
      { k: 'fade',  d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    const F = x => 2 * x * x * x + x - 2;
    const ROOT = 0.8351;
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 38 : 54, R = w - (narrow ? 18 : 30), TP = 44, BT = h - 38;
      const xa = -1.35, xb = 1.35, ya = -5.8, yb = 2.4;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      const ox = PX(0), oy = PY(0);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      [-1, 1].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      [-4, -2, 2].forEach(y => { g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(L, oy); g.lineTo(R, oy); g.moveTo(ox, TP); g.lineTo(ox, BT); g.stroke();
      txt(g, '−1', PX(-1), oy - 8, C.muted, 10, 'center', false, MONO);
      txt(g, '1',  PX(1),  oy + 15, C.muted, 10, 'center', false, MONO);
      txt(g, 'y = 0', R - 6, oy - 7, C.muted, 10, 'right', false, MONO);

      // endpoints
      g.fillStyle = C.ink;
      g.beginPath(); g.arc(PX(-1), PY(-5), 6, 0, 7); g.fill();
      g.beginPath(); g.arc(PX(1), PY(1), 6, 0, 7); g.fill();
      txt(g, 'f(−1) = −5', PX(-1) + 10, PY(-5) + 4, C.ink, narrow ? 11 : 12, 'left', true, MONO);
      txt(g, 'f(1) = +1', PX(1) - 10, PY(1) - 10, C.ink, narrow ? 11 : 12, 'right', true, MONO);

      if (idx >= 2){
        const p = idx === 2 ? ease(u) : 1, xEnd = -1 + 2 * p;
        g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
        for (let i = 0; i <= 140; i++){
          const x = -1 + (xEnd + 1) * i / 140, y = F(x);
          i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
        }
        g.stroke();
        if (idx === 2){
          g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
          g.beginPath(); g.arc(PX(xEnd), PY(F(xEnd)), 6, 0, 7); g.fill(); g.restore();
        }
      }

      if (idx >= 4){
        g.save(); g.shadowColor = C.red; g.shadowBlur = 16; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(ROOT), oy, 6.5, 0, 7); g.fill(); g.restore();
        txt(g, 'root c ≈ 0.84', PX(ROOT) - 8, oy + 18, C.red, narrow ? 11 : 12, 'right', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'IVT crossing' : 'Intermediate Value Theorem · f(x) = 2x³ + x − 2', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- secantToTangent (Calculus 1 Lecture 6): Q(1+h, f(1+h)) slides to P(1, 1) as h → 0 on f(x) = x² ---------- */
  Anim.secantToTangent = function(cv, o){
    const CAP = [
      'Pick P(1, 1) and Q(3, 9) with h = 2: secant slope = (9 − 1) / 2 = 4.0',
      'Slide Q closer (h = 1 → Q(2, 4)): secant slope = (4 − 1) / 1 = 3.0',
      'Slide Q even closer (h = 0.25): secant slope = 2.25 — approaching 2',
      'As h → 0, the secant line becomes the tangent line at P(1, 1) with exact slope f′(1) = 2'
    ];
    const SEG = [
      { k: 'stop', d: 3.4, i: 0, h: 2 },
      { k: 'mv1',  d: 1.6, from: 2, to: 1 }, { k: 'stop', d: 3.4, i: 1, h: 1 },
      { k: 'mv2',  d: 1.6, from: 1, to: 0.25 }, { k: 'stop', d: 3.2, i: 2, h: 0.25 },
      { k: 'mv3',  d: 1.4, from: 0.25, to: 0 }, { k: 'stop', d: 4.2, i: 3, h: 0 },
      { k: 'fade', d: 0.7, h: 0 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const dh = seg.from !== undefined ? seg.from + (seg.to - seg.from) * ease(u) : seg.h;
      const slope = 2 + dh; // for f(x) = x² at a = 1: ((1+h)² − 1)/h = 2 + h
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 36 : 52, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 38;
      const xa = -0.3, xb = 3.4, ya = -1.0, yb = 9.8;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      const ax = PX(0), ay = PY(0);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      [1, 2, 3].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      [2, 4, 6, 8].forEach(y => { g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, TP); g.lineTo(ax, BT); g.stroke();
      [1, 2, 3].forEach(x => txt(g, String(x), PX(x), ay + 15, C.muted, 10, 'center', false, MONO));
      [2, 4, 6, 8].forEach(y => txt(g, String(y), ax - 7, PY(y) + 4, C.muted, 10, 'right', false, MONO));

      // curve y = x²
      g.save(); g.beginPath(); g.rect(L, TP, R - L, BT - TP); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 160; i++){
        const x = xa + (xb - xa) * i / 160, y = x * x;
        i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
      }
      g.stroke();

      // secant / tangent line through (1, 1) with slope = 2 + dh
      const isTan = dh < 0.02;
      g.save(); if (isTan){ g.shadowColor = C.red; g.shadowBlur = 12; }
      g.strokeStyle = C.red; g.lineWidth = isTan ? 2.8 : 2.1;
      const yL = 1 + slope * (xa - 1), yR = 1 + slope * (xb - 1);
      g.beginPath(); g.moveTo(PX(xa), PY(yL)); g.lineTo(PX(xb), PY(yR)); g.stroke(); g.restore();
      g.restore();

      // rise/run triangle when h > 0.15
      const qx = 1 + dh, qy = qx * qx;
      if (dh > 0.15){
        g.save(); g.setLineDash([4, 4]); g.strokeStyle = 'rgba(196,205,215,.55)'; g.lineWidth = 1.3;
        g.beginPath(); g.moveTo(PX(1), PY(1)); g.lineTo(PX(qx), PY(1)); g.lineTo(PX(qx), PY(qy)); g.stroke(); g.restore();
        txt(g, `h = ${dh.toFixed(2)}`, (PX(1) + PX(qx)) / 2, PY(1) + 15, C.muted, 11, 'center', false, MONO);
      }

      // fixed point P(1, 1) and moving point Q
      g.fillStyle = C.ink; g.beginPath(); g.arc(PX(1), PY(1), 6, 0, 7); g.fill();
      txt(g, 'P(1, 1)', PX(1) - 10, PY(1) - 8, C.ink, 11, 'right', true, MONO);
      if (!isTan){
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(qx), PY(qy), 6, 0, 7); g.fill(); g.restore();
        txt(g, 'Q', PX(qx) - 10, PY(qy) - 8, C.red, 12, 'right', true, MONO);
      }
      txt(g, isTan ? 'tangent slope = 2.00' : `secant slope = ${slope.toFixed(2)}`, L + 10, TP + 16, C.red, narrow ? 11 : 13, 'left', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'secant → tangent' : 'secant line → tangent line · f(x) = x²', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- derivativeExplorer (Calculus 1 Lecture 6): interactive tangent slope & sharp-corner check ---------- */
  Lab.derivativeExplorer = function(el, o){
    const PRESETS = [
      { label: 'f(x) = 3x² − 12x + 8 (Slide 9)', win: [-0.5, 4.5, -5.5, 10], x0: 3, fn: x => 3 * x * x - 12 * x + 8, df: x => 6 * x - 12, note: 'Horizontal tangent where f′(x) = 6x − 12 = 0 → x = 2 (vertex at (2, −4)).' },
      { label: 'f(x) = x² − 5 (Section 6)', win: [-3.5, 4, -6, 10], x0: 3, fn: x => x * x - 5, df: x => 2 * x, note: 'At x = 3: f(3) = 4 and tangent slope f′(3) = 6 → tangent line y = 6x − 14.' },
      { label: 'f(x) = sin x', win: [-3.5, 3.5, -1.6, 1.6], x0: 0, fn: x => Math.sin(x), df: x => Math.cos(x), note: 'At x = 0, the slope of sin x is cos(0) = 1. At x = ±π/2, the tangent is horizontal (slope 0).' },
      { label: 'f(x) = |x| (sharp corner!)', win: [-3, 3, -0.5, 3.5], x0: 0, fn: x => Math.abs(x), df: x => Math.abs(x) < 1e-6 ? NaN : (x > 0 ? 1 : -1), note: 'Continuous at x = 0, but left slope = −1 and right slope = +1 → NOT differentiable at x = 0!' }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="290" data-minh="230"></canvas>
      <div class="ctrls">${slider('x', 'point x', -3, 4, 0.1, 3)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=x]');
    function setP(i){ pi = i; const p = PRESETS[i]; sl.min = p.win[0] + 0.2; sl.max = p.win[1] - 0.2; sl.step = 0.1; sl.value = p.x0; }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setP(+b.dataset.p); draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const x = +sl.value; q('[data-o=x]').textContent = x.toFixed(1);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, L = narrow ? 38 : 52, R = w - 20, T = 20, B = h - 30;
      const [xa, xb, ya, yb] = p.win;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa), PY = v => B - (B - T) * (v - ya) / (yb - ya);
      const ax = xa <= 0 && xb >= 0 ? PX(0) : L, ay = ya <= 0 && yb >= 0 ? PY(0) : B;
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa); v <= xb; v++){ g.beginPath(); g.moveTo(PX(v), T); g.lineTo(PX(v), B); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, T); g.lineTo(ax, B); g.stroke();
      for (let v = Math.ceil(xa); v <= xb; v++){ if (v) txt(g, String(v), PX(v), B + 14, C.muted, 10, 'center', false, MONO); }

      g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath();
      for (let i = 0; i <= 200; i++){
        const vx = xa + (xb - xa) * i / 200, vy = p.fn(vx);
        i ? g.lineTo(PX(vx), PY(vy)) : g.moveTo(PX(vx), PY(vy));
      }
      g.stroke();

      const y = p.fn(x), m = p.df(x);
      if (isFinite(m)){
        g.strokeStyle = C.red; g.lineWidth = 2.2; g.beginPath();
        g.moveTo(PX(xa), PY(y + m * (xa - x))); g.lineTo(PX(xb), PY(y + m * (xb - x))); g.stroke();
      }
      g.restore();

      g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
      g.beginPath(); g.arc(PX(x), PY(y), 6, 0, 7); g.fill(); g.restore();
      const eqStr = isFinite(m) ? `y = ${m.toFixed(2)}x ${(y - m * x) >= 0 ? '+ ' : '− '}${Math.abs(y - m * x).toFixed(2)}` : 'no unique tangent';
      q('.readout').innerHTML = `<div><b>x</b>${x.toFixed(1)}</div><div><b>f(x)</b>${y.toFixed(2)}</div>`
        + `<div><b>slope f′(x)</b><span style="color:${C.red}">${isFinite(m) ? m.toFixed(2) : 'DNE (corner)'}</span></div>`
        + `<div><b>tangent line</b>${eqStr}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">TANGENT</span><div>${p.note}</div>`;
    }
    setP(0); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- chainPeel (Calculus 1 Lecture 7): peel 3 nested layers of tan³(4x) outside-in (Slide 12) ---------- */
  Anim.chainPeel = function(cv, o){
    const CAP = [
      'Layer 1 (outermost power u³): bring down 3, drop power to 2 → 3 tan²(4x) (keep inside untouched!)',
      'Layer 2 (middle tan v): multiply by the derivative of tan → × sec²(4x)',
      'Layer 3 (innermost 4x): multiply by the derivative of 4x → × 4',
      'Combine all three factors: (tan³(4x))′ = 12 tan²(4x) sec²(4x)'
    ];
    const SEG = [
      { k: 'L1', d: 0.9 }, { k: 'stop', d: 3.8, i: 0 },
      { k: 'L2', d: 0.9 }, { k: 'stop', d: 3.6, i: 1 },
      { k: 'L3', d: 0.9 }, { k: 'stop', d: 3.6, i: 2 },
      { k: 'all', d: 0.8 }, { k: 'stop', d: 4.2, i: 3 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const cx = w / 2, cy = h * 0.44;
      const box = (bw, bh, col, glow, label, ly) => {
        g.save(); if (glow){ g.shadowColor = col; g.shadowBlur = 16; }
        g.fillStyle = glow ? 'rgba(231,119,111,.14)' : 'rgba(29,36,45,.88)';
        g.strokeStyle = col; g.lineWidth = glow ? 2.4 : 1.5;
        g.fillRect(cx - bw / 2, cy - bh / 2, bw, bh); g.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh); g.restore();
        txt(g, label, cx, ly, glow ? C.red : C.muted, narrow ? 10 : 12, 'center', glow, MONO);
      };

      const act1 = idx === 0 || idx === 1, act2 = idx === 2 || idx === 3, act3 = idx === 4 || idx === 5;
      const w1 = Math.min(w * 0.84, 420), h1 = narrow ? 136 : 154;
      const w2 = w1 * 0.70, h2 = h1 * 0.68;
      const w3 = w1 * 0.36, h3 = h1 * 0.36;
      box(w1, h1, act1 ? C.red : '#4B5766', act1, 'OUTER: ( · )³', cy - h1 / 2 + 16);
      box(w2, h2, act2 ? C.red : '#4B5766', act2, 'MIDDLE: tan( · )', cy - h2 / 2 + 16);
      box(w3, h3, act3 ? C.red : '#4B5766', act3, 'INNER', cy - h3 / 2 + 14);
      txt(g, '4x', cx, cy + 12, act3 ? C.red : C.ink, narrow ? 15 : 18, 'center', true, MONO);

      // running product bar at bottom of drawing
      const py = h - 54;
      const pieces = [];
      if (idx >= 0) pieces.push('3 tan²(4x)');
      if (idx >= 2) pieces.push('· sec²(4x)');
      if (idx >= 4) pieces.push('· 4');
      const prod = idx >= 6 ? '= 12 tan²(4x) sec²(4x)' : pieces.join(' ');
      txt(g, prod, cx, py, idx >= 6 ? C.red : C.ink, narrow ? 12 : 16, 'center', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'chain rule' : 'chain rule · peel outside-in', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- implicitCircle (Calculus 1 Lecture 7): implicit curves x² + y² = 1 & x⁴ + y⁴ = 2 (Slide 16 & Section 7) ---------- */
  Lab.implicitCircle = function(el, o){
    const PRESETS = [
      { label: 'x² + y² = 1 (Slide 16)', pwr: 2, rhs: 1, formula: 'y′ = −x / y', note: '2x + 2y y′ = 0 → y′ = −x/y. Tangent is horizontal at x = 0 (top/bottom) and vertical at y = 0 (left/right).' },
      { label: 'x⁴ + y⁴ = 2 (Section 7)', pwr: 4, rhs: 2, formula: 'y′ = −x³ / y³', note: '4x³ + 4y³ y′ = 0 → y′ = −x³/y³. At (1, −1) (θ = 315°), slope = −(1)/(−1) = +1!' }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="290" data-minh="230"></canvas>
      <div class="ctrls">${slider('deg', 'angle θ around curve', 0, 360, 5, 315)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=deg]');
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { pi = +b.dataset.p; draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const deg = +sl.value, th = deg * D2R;
      q('[data-o=deg]').textContent = deg + '°';
      const ptAt = a => {
        const c = Math.cos(a), s = Math.sin(a);
        const r = Math.pow(p.rhs / (Math.pow(Math.abs(c), p.pwr) + Math.pow(Math.abs(s), p.pwr)), 1 / p.pwr);
        return [r * c, r * s];
      };
      const [px0, py0] = ptAt(th);
      const slope = Math.abs(py0) < 0.03 ? NaN : -Math.pow(px0, p.pwr - 1) / Math.pow(py0, p.pwr - 1);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.min(w * 0.3, h * 0.34);
      const scale = R / Math.pow(p.rhs, 1 / p.pwr);
      const PX = x => cx + x * scale, PY = y => cy - y * scale;

      g.strokeStyle = C.faint; g.lineWidth = 1;
      g.beginPath(); g.moveTo(cx - R - 30, cy); g.lineTo(cx + R + 30, cy); g.moveTo(cx, cy - R - 20); g.lineTo(cx, cy + R + 20); g.stroke();
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 240; i++){
        const [x, y] = ptAt(i / 240 * 2 * Math.PI);
        i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
      }
      g.closePath(); g.stroke();

      // tangent segment at (px0, py0)
      g.strokeStyle = C.red; g.lineWidth = 2.2; g.beginPath();
      if (isFinite(slope)){
        const dx = 0.65 / Math.sqrt(1 + slope * slope), dy = slope * dx;
        g.moveTo(PX(px0 - dx), PY(py0 - dy)); g.lineTo(PX(px0 + dx), PY(py0 + dy));
      } else {
        g.moveTo(PX(px0), PY(py0 - 0.65)); g.lineTo(PX(px0), PY(py0 + 0.65));
      }
      g.stroke();
      g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
      g.beginPath(); g.arc(PX(px0), PY(py0), 6, 0, 7); g.fill(); g.restore();

      q('.readout').innerHTML = `<div><b>point (x, y)</b>(${px0.toFixed(2)}, ${py0.toFixed(2)})</div>`
        + `<div><b>formula</b>${p.formula}</div>`
        + `<div><b>slope y′</b><span style="color:${C.red}">${isFinite(slope) ? slope.toFixed(2) : 'vertical (undefined)'}</span></div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">IMPLICIT</span><div>${p.note}</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- mvtParallel (Calculus 1 Lecture 8): Mean Value Theorem on f(x) = x² over [1, 3] ---------- */
  Anim.mvtParallel = function(cv, o){
    const CAP = [
      'Connect the endpoints A(1, 1) and B(3, 9): the white secant line has slope (9 − 1)/(3 − 1) = 4',
      'Slide a parallel red line down across the curve without changing its slope (= 4)',
      'It touches tangentially at c = 2 ∈ (1, 3): f′(2) = 2(2) = 4 equals the secant slope (MVT!)'
    ];
    const SEG = [
      { k: 'sec', d: 1.2 }, { k: 'stop', d: 3.6, i: 0 },
      { k: 'slide', d: 2.0 }, { k: 'stop', d: 3.6, i: 1 },
      { k: 'land', d: 0.7 }, { k: 'stop', d: 4.2, i: 2 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 36 : 52, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 38;
      const xa = 0.2, xb = 3.5, ya = -0.8, yb = 10.2;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      [1, 2, 3].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      [2, 4, 6, 8].forEach(y => { g.beginPath(); g.moveTo(L, PY(y)); g.lineTo(R, PY(y)); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, PY(0)); g.lineTo(R, PY(0)); g.stroke();
      [1, 2, 3].forEach(x => txt(g, String(x), PX(x), PY(0) + 15, C.muted, 10, 'center', false, MONO));

      // curve y = x²
      g.save(); g.beginPath(); g.rect(L, TP, R - L, BT - TP); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 140; i++){ const x = xa + (xb - xa) * i / 140; i ? g.lineTo(PX(x), PY(x * x)) : g.moveTo(PX(x), PY(x * x)); }
      g.stroke();

      // secant line y = 4x − 3
      g.setLineDash([6, 5]); g.strokeStyle = C.ink; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(PX(1), PY(1)); g.lineTo(PX(3), PY(9)); g.stroke(); g.setLineDash([]);

      // sliding parallel line y = 4x − 3 − shift (tangent at shift = 1 → y = 4x − 4)
      if (idx >= 2){
        const shift = idx === 2 ? ease(u) : 1;
        g.save(); g.shadowColor = C.red; g.shadowBlur = idx >= 4 ? 12 : 6;
        g.strokeStyle = C.red; g.lineWidth = 2.4; g.beginPath();
        g.moveTo(PX(0.6), PY(4 * 0.6 - 3 - shift)); g.lineTo(PX(3.3), PY(4 * 3.3 - 3 - shift)); g.stroke(); g.restore();
      }
      g.restore();

      g.fillStyle = C.ink;
      g.beginPath(); g.arc(PX(1), PY(1), 5.5, 0, 7); g.arc(PX(3), PY(9), 5.5, 0, 7); g.fill();
      txt(g, 'A(1, 1)', PX(1) - 8, PY(1) - 8, C.ink, 11, 'right', true, MONO);
      txt(g, 'B(3, 9)', PX(3) - 8, PY(9) - 8, C.ink, 11, 'right', true, MONO);
      if (idx >= 4){
        g.save(); g.shadowColor = C.red; g.shadowBlur = 14; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(2), PY(4), 6.5, 0, 7); g.fill(); g.restore();
        txt(g, 'c = 2 (slope 4)', PX(2) + 10, PY(4) + 14, C.red, narrow ? 11 : 12, 'left', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'Mean Value Theorem' : 'Mean Value Theorem · tangent ∥ secant', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- concavityInflect (Calculus 1 Lecture 8): f(x) = x³/3 − x showing max, inflection, min ---------- */
  Anim.concavityInflect = function(cv, o){
    const CAP = [
      'At x = −1: horizontal tangent f′(−1) = 0 with f″(−1) = −2 < 0 (concave down ∩) → Local Maximum',
      'At x = 0: f″(0) = 0 changes sign from − to + → Inflection Point (curve flips from ∩ to ∪)',
      'At x = +1: horizontal tangent f′(1) = 0 with f″(1) = +2 > 0 (concave up ∪) → Local Minimum'
    ];
    const SEG = [
      { k: 'mv0', d: 1.2, from: -1.6, to: -1 }, { k: 'stop', d: 3.8, i: 0, x: -1 },
      { k: 'mv1', d: 1.6, from: -1, to: 0 },    { k: 'stop', d: 3.8, i: 1, x: 0 },
      { k: 'mv2', d: 1.6, from: 0, to: 1 },     { k: 'stop', d: 4.0, i: 2, x: 1 },
      { k: 'fade', d: 0.7, x: 1 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    const F = x => (x * x * x) / 3 - x, DF = x => x * x - 1;
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const xc = seg.from !== undefined ? seg.from + (seg.to - seg.from) * ease(u) : seg.x;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 34 : 50, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 38;
      const xa = -2.1, xb = 2.1, ya = -1.4, yb = 1.4;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => BT - (BT - TP) * (y - ya) / (yb - ya);
      const ox = PX(0), oy = PY(0);

      g.strokeStyle = C.faint; g.lineWidth = 1;
      [-1, 1].forEach(x => { g.beginPath(); g.moveTo(PX(x), TP); g.lineTo(PX(x), BT); g.stroke(); });
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, oy); g.lineTo(R, oy); g.moveTo(ox, TP); g.lineTo(ox, BT); g.stroke();
      txt(g, '−1', PX(-1), oy + 15, C.muted, 10, 'center', false, MONO);
      txt(g, '1',  PX(1),  oy - 8,  C.muted, 10, 'center', false, MONO);

      // left half (concave down) vs right half (concave up)
      g.save(); g.beginPath(); g.rect(L, TP, R - L, BT - TP); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 180; i++){ const x = xa + (xb - xa) * i / 180; i ? g.lineTo(PX(x), PY(F(x))) : g.moveTo(PX(x), PY(F(x))); }
      g.stroke();

      // moving tangent bar
      const yc = F(xc), m = DF(xc);
      g.strokeStyle = C.red; g.lineWidth = 2.4; g.beginPath();
      g.moveTo(PX(xc - 0.55), PY(yc - m * 0.55)); g.lineTo(PX(xc + 0.55), PY(yc + m * 0.55)); g.stroke();
      g.restore();

      g.save(); g.shadowColor = C.red; g.shadowBlur = 14; g.fillStyle = C.red;
      g.beginPath(); g.arc(PX(xc), PY(yc), 6.5, 0, 7); g.fill(); g.restore();
      txt(g, '∩ CD (f″ < 0)', L + 8, TP + 16, xc < 0 ? C.red : C.muted, narrow ? 10 : 12, 'left', xc < 0, MONO);
      txt(g, '∪ CU (f″ > 0)', R - 8, TP + 16, xc > 0 ? C.red : C.muted, narrow ? 10 : 12, 'right', xc > 0, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'max, inflection, min' : '1st & 2nd derivative tests · f(x) = x³/3 − x', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- curveSignTest (Calculus 1 Lecture 8): live f'(x) & f''(x) sign tester on Section 8 curves ---------- */
  Lab.curveSignTest = function(el, o){
    const PRESETS = [
      { label: 'x³/3 − 3x (cubic)', win: [-4.5, 4.5, -7, 7], x0: -1.7, fn: x => x * x * x / 3 - 3 * x, df: x => x * x - 3, d2: x => 2 * x, note: 'Critical points at x = ±√3 ≈ ±1.73 (max at −1.73, min at +1.73); inflection point at x = 0.' },
      { label: 'x⁴ − 2x³ + 1 (Section 8)', win: [-1.2, 2.5, -1.5, 3.5], x0: 1.5, fn: x => Math.pow(x, 4) - 2 * Math.pow(x, 3) + 1, df: x => 4 * Math.pow(x, 3) - 6 * x * x, d2: x => 12 * x * x - 12 * x, note: 'Section 8 p. 11: f″(x) = 12x(x − 1) = 0 at x = 0 and x = 1 → concave down on (0, 1), inflection points at (0, 1) and (1, 0).' },
      { label: '2x³ − 3x² + 12 (Section 8)', win: [-1.5, 2.5, 8, 16], x0: 0.5, fn: x => 2 * x * x * x - 3 * x * x + 12, df: x => 6 * x * x - 6 * x, d2: x => 12 * x - 6, note: 'Section 8 p. 12: local max at x = 0, local min at x = 1, inflection point at x = 0.5 (y = 11.5).' }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="280" data-minh="230"></canvas>
      <div class="ctrls">${slider('x', 'test x', -4, 4, 0.1, -1.7)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=x]');
    function setP(i){ pi = i; const p = PRESETS[i]; sl.min = p.win[0] + 0.2; sl.max = p.win[1] - 0.2; sl.step = 0.1; sl.value = p.x0; }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setP(+b.dataset.p); draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const x = +sl.value; q('[data-o=x]').textContent = x.toFixed(1);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, L = narrow ? 38 : 52, R = w - 20, T = 20, B = h - 30;
      const [xa, xb, ya, yb] = p.win;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa), PY = v => B - (B - T) * (v - ya) / (yb - ya);
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa); v <= xb; v++){ g.beginPath(); g.moveTo(PX(v), T); g.lineTo(PX(v), B); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      if (ya <= 0 && yb >= 0){ g.beginPath(); g.moveTo(L, PY(0)); g.lineTo(R, PY(0)); g.stroke(); }
      if (xa <= 0 && xb >= 0){ g.beginPath(); g.moveTo(PX(0), T); g.lineTo(PX(0), B); g.stroke(); }
      for (let v = Math.ceil(xa); v <= xb; v++){ txt(g, String(v), PX(v), B + 14, C.muted, 10, 'center', false, MONO); }

      g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath();
      for (let i = 0; i <= 180; i++){ const vx = xa + (xb - xa) * i / 180, vy = p.fn(vx); i ? g.lineTo(PX(vx), PY(vy)) : g.moveTo(PX(vx), PY(vy)); }
      g.stroke();
      const y = p.fn(x), m = p.df(x), c2 = p.d2(x);
      g.strokeStyle = C.red; g.lineWidth = 2.2; g.beginPath();
      g.moveTo(PX(x - 0.6), PY(y - m * 0.6)); g.lineTo(PX(x + 0.6), PY(y + m * 0.6)); g.stroke();
      g.restore();

      if (y >= ya && y <= yb){
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(x), PY(y), 6, 0, 7); g.fill(); g.restore();
      }
      const incStr = Math.abs(m) < 0.08 ? '≈ 0 (critical)' : m > 0 ? '+ increasing ↗' : '− decreasing ↘';
      const concStr = Math.abs(c2) < 0.08 ? '≈ 0 (inflection)' : c2 > 0 ? '+ concave up ∪' : '− concave down ∩';
      q('.readout').innerHTML = `<div><b>x</b>${x.toFixed(1)}</div><div><b>f′(x)</b><span style="color:${C.red}">${m.toFixed(2)} (${incStr})</span></div><div><b>f″(x)</b>${c2.toFixed(2)} (${concStr})</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">SHAPE</span><div>${p.note}</div>`;
    }
    setP(0); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- lhopitalZoom (Calculus 1 Lecture 9): zoom into (0, 0) on (3x − sin x) / x to see why f/g → f′/g′ ---------- */
  Anim.lhopitalZoom = function(cv, o){
    const CAP = [
      'Both f(x) = 3x − sin x (white) and g(x) = x (grey) cross (0, 0), giving indeterminate form 0 / 0',
      'Zoom in 4× around the origin: the curve f(x) straightens toward its red tangent line y = f′(0) x = 2x',
      'Zoom in 12×: up close, f(x) ≈ 2x and g(x) = 1x behave like straight lines through (0, 0)',
      'So the ratio f(x) / g(x) becomes the ratio of their slopes: f′(0) / g′(0) = 2 / 1 = 2 (L\'Hôpital\'s Rule!)'
    ];
    const SEG = [
      { k: 'stop', d: 3.6, i: 0, z: 1 },
      { k: 'zm1',  d: 1.8, from: 1, to: 4 }, { k: 'stop', d: 3.6, i: 1, z: 4 },
      { k: 'zm2',  d: 1.8, from: 4, to: 12 }, { k: 'stop', d: 3.6, i: 2, z: 12 },
      { k: 'stop', d: 4.0, i: 3, z: 12 },
      { k: 'fade', d: 0.7, z: 12 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const zoom = seg.from !== undefined ? seg.from + (seg.to - seg.from) * ease(u) : seg.z;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const L = narrow ? 36 : 52, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 38;
      const spanX = 3.2 / zoom, spanY = 7.2 / zoom;
      const PX = x => L + (R - L) * (x + spanX) / (2 * spanX), PY = y => BT - (BT - TP) * (y + spanY) / (2 * spanY);
      const ox = PX(0), oy = PY(0);

      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, oy); g.lineTo(R, oy); g.moveTo(ox, TP); g.lineTo(ox, BT); g.stroke();

      g.save(); g.beginPath(); g.rect(L, TP, R - L, BT - TP); g.clip();
      // g(x) = x (grey)
      g.strokeStyle = '#788492'; g.lineWidth = 2.2; g.beginPath();
      g.moveTo(PX(-spanX), PY(-spanX)); g.lineTo(PX(spanX), PY(spanX)); g.stroke();
      // tangent y = 2x (red dashed)
      if (idx >= 1){
        g.setLineDash([6, 5]); g.strokeStyle = C.red; g.lineWidth = 2; g.beginPath();
        g.moveTo(PX(-spanX), PY(-2 * spanX)); g.lineTo(PX(spanX), PY(2 * spanX)); g.stroke(); g.setLineDash([]);
      }
      // f(x) = 3x − sin x (white)
      g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 160; i++){
        const x = -spanX + 2 * spanX * i / 160, y = 3 * x - Math.sin(x);
        i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
      }
      g.stroke();
      g.restore();

      g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.bg2;
      g.beginPath(); g.arc(ox, oy, 5.5, 0, 7); g.fill(); g.strokeStyle = C.red; g.lineWidth = 2.2; g.stroke(); g.restore();

      txt(g, `zoom ${zoom.toFixed(1)}×`, L + 8, TP + 16, C.muted, 11, 'left', true, MONO);
      txt(g, 'f(x) = 3x − sin x (slope 2)', R - 8, TP + 16, C.ink, narrow ? 10 : 12, 'right', true, MONO);
      txt(g, 'g(x) = x (slope 1)', R - 8, TP + 32, '#8E99A7', narrow ? 10 : 12, 'right', false, MONO);
      if (idx >= 4){
        txt(g, 'f′(0) / g′(0) = 2 / 1 = 2', ox + 12, oy + 22, C.red, narrow ? 12 : 14, 'left', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? "L'Hôpital's Rule" : "L'Hôpital's Rule · zooming into 0 / 0", si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- slantAsymptote (Calculus 1 Lecture 9): slant & horizontal asymptotes + symmetry (Section 9) ---------- */
  Lab.slantAsymptote = function(el, o){
    const PRESETS = [
      {
        label: 'x² / (x + 1) · Slant (Section 9)', win: [-8, 8, -10, 10], x0: 4.5,
        fn: x => Math.abs(x + 1) < 1e-6 ? NaN : (x * x) / (x + 1),
        asym: x => x - 1, asymLab: 'y = x − 1', vas: [-1], sym: 'Neither',
        note: 'Section 9 [3]: long division gives x²/(x + 1) = (x − 1) + 1/(x + 1). As x → ±∞, the gap 1/(x + 1) → 0, so the curve hugs the red slant asymptote y = x − 1.'
      },
      {
        label: '2x² / (x² − 1) · Even (Section 9)', win: [-6, 6, -6, 8], x0: 3.5,
        fn: x => Math.abs(x * x - 1) < 1e-6 ? NaN : (2 * x * x) / (x * x - 1),
        asym: x => 2, asymLab: 'y = 2 (HA)', vas: [-1, 1], sym: 'Even (y-axis)',
        note: 'Section 9 [1]: f(−x) = f(x) (even symmetry), VAs at x = ±1, horizontal asymptote y = 2, and local maximum at (0, 0).'
      },
      {
        label: 'x³ / (x² − 1) · Odd + Slant', win: [-6, 6, -8, 8], x0: 3.5,
        fn: x => Math.abs(x * x - 1) < 1e-6 ? NaN : (x * x * x) / (x * x - 1),
        asym: x => x, asymLab: 'y = x (Slant)', vas: [-1, 1], sym: 'Odd (origin)',
        note: 'Slide 18–25 family: f(−x) = −f(x) (odd symmetry), VAs at x = ±1, and slant asymptote y = x (since x³/(x²−1) = x + x/(x²−1)).'
      }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="290" data-minh="230"></canvas>
      <div class="ctrls">${slider('x', 'test x', -7.5, 7.5, 0.25, 4.5)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sl = q('[data-k=x]');
    function setP(i){ pi = i; const p = PRESETS[i]; sl.min = p.win[0] + 0.5; sl.max = p.win[1] - 0.5; sl.step = 0.25; sl.value = p.x0; }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setP(+b.dataset.p); draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const x = +sl.value; q('[data-o=x]').textContent = x.toFixed(2);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, L = narrow ? 36 : 50, R = w - 20, T = 20, B = h - 30;
      const [xa, xb, ya, yb] = p.win;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa), PY = v => B - (B - T) * (v - ya) / (yb - ya);
      g.strokeStyle = C.faint; g.lineWidth = 1;
      for (let v = Math.ceil(xa / 2) * 2; v <= xb; v += 2){ g.beginPath(); g.moveTo(PX(v), T); g.lineTo(PX(v), B); g.stroke(); }
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, PY(0)); g.lineTo(R, PY(0)); g.moveTo(PX(0), T); g.lineTo(PX(0), B); g.stroke();

      g.save(); g.beginPath(); g.rect(L, T, R - L, B - T); g.clip();
      // vertical asymptotes (grey dashed)
      g.setLineDash([4, 4]); g.strokeStyle = 'rgba(196,205,215,.4)'; g.lineWidth = 1.3;
      p.vas.forEach(va => { g.beginPath(); g.moveTo(PX(va), T); g.lineTo(PX(va), B); g.stroke(); });
      // slant / horizontal asymptote (red dashed)
      g.setLineDash([6, 5]); g.strokeStyle = C.red; g.lineWidth = 1.8; g.beginPath();
      g.moveTo(PX(xa), PY(p.asym(xa))); g.lineTo(PX(xb), PY(p.asym(xb))); g.stroke(); g.setLineDash([]);

      // curve segments
      const cuts = [xa, ...p.vas, xb].sort((a, b) => a - b);
      g.strokeStyle = C.ink; g.lineWidth = 2.4;
      for (let k = 0; k < cuts.length - 1; k++){
        const s0 = cuts[k] + (k > 0 ? 0.04 : 0), s1 = cuts[k + 1] - (k + 1 < cuts.length - 1 ? 0.04 : 0);
        g.beginPath(); let pen = false;
        for (let i = 0; i <= 140; i++){
          const vx = s0 + (s1 - s0) * i / 140, vy = p.fn(vx);
          if (!isFinite(vy) || vy < ya - 5 || vy > yb + 5){ pen = false; continue; }
          pen ? g.lineTo(PX(vx), PY(vy)) : g.moveTo(PX(vx), PY(vy)); pen = true;
        }
        g.stroke();
      }
      g.restore();

      const y = p.fn(x), yaVal = p.asym(x), gap = isFinite(y) ? Math.abs(y - yaVal) : NaN;
      if (isFinite(y) && y >= ya && y <= yb){
        g.save(); g.shadowColor = C.red; g.shadowBlur = 12; g.fillStyle = C.red;
        g.beginPath(); g.arc(PX(x), PY(y), 6, 0, 7); g.fill(); g.restore();
      }
      q('.readout').innerHTML = `<div><b>x</b>${x.toFixed(2)}</div><div><b>f(x)</b>${isFinite(y) ? y.toFixed(3) : 'VA'}</div>`
        + `<div><b>asymptote (${p.asymLab})</b>${yaVal.toFixed(3)}</div>`
        + `<div><b>vertical gap</b><span style="color:${C.red}">${isFinite(gap) ? gap.toFixed(3) : '—'}</span></div>`
        + `<div><b>symmetry</b>${p.sym}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">ASYMPTOTE</span><div>${p.note}</div>`;
    }
    setP(0); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- frictionBars (Physics 1 Lecture 9): Example 5 — 6 kg block pulled 3 m with friction ΔE_int = f_k d ---------- */
  Anim.frictionBars = function(cv, o){
    const CAP = [
      'A 6.0 kg block starts from rest on a rough floor (μ_k = 0.15, so f_k = 8.82 N). Pull force F = 12 N',
      'As it slides d = 3.0 m, the pull puts in W_F = F d = 12 × 3.0 = 36 J of work',
      'Friction steals ΔE_{int} = f_k d = 8.82 × 3.0 = 26.5 J into warmth (red), leaving K_f = 9.5 J for motion (white)',
      'From ½ m v_f² = 9.54 J, the block reaches v_f = √(2 × 9.54 / 6.0) = 1.78 ≈ 1.8 m/s (Example 5)'
    ];
    const SEG = [
      { k: 'stop',  d: 3.4, i: 0, p: 0 },
      { k: 'slide', d: 2.4 }, { k: 'stop', d: 3.6, i: 1, p: 1 },
      { k: 'split', d: 1.0 }, { k: 'stop', d: 4.0, i: 2, p: 1 },
      { k: 'stop',  d: 4.0, i: 3, p: 1 },
      { k: 'fade',  d: 0.7, p: 1 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const p = seg.k === 'slide' ? ease(u) : seg.p;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const floorY = h * 0.62, x0 = narrow ? 28 : 60, x1 = narrow ? w * 0.23 : w * 0.36;
      const bx = x0 + (x1 - x0) * p, bw = narrow ? 44 : 66, bh = narrow ? 34 : 46;

      // rough floor
      g.strokeStyle = C.soft; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x0 - 18, floorY); g.lineTo(x1 + bw + (narrow ? 34 : 52), floorY); g.stroke();
      // warm red friction trail behind block
      if (p > 0.02){
        g.save(); g.strokeStyle = 'rgba(231,119,111,.65)'; g.lineWidth = 4;
        g.beginPath(); g.moveTo(x0, floorY); g.lineTo(bx, floorY); g.stroke(); g.restore();
      }
      // block
      g.fillStyle = '#1D242D'; g.strokeStyle = C.ink; g.lineWidth = 2;
      g.fillRect(bx, floorY - bh, bw, bh); g.strokeRect(bx, floorY - bh, bw, bh);
      txt(g, '6 kg', bx + bw / 2, floorY - bh / 2 + 4, C.ink, narrow ? 10 : 13, 'center', true, MONO);
      // forces
      const fLen = narrow ? 24 : 42;
      arrow(g, bx + bw, floorY - bh / 2, bx + bw + fLen, floorY - bh / 2, C.ink, 2.4);
      txt(g, narrow ? 'F' : 'F = 12 N', bx + bw + 4, floorY - bh / 2 - 10, C.ink, narrow ? 10 : 11, 'left', true, MONO);
      arrow(g, bx, floorY - 8, bx - (narrow ? 20 : 32), floorY - 8, C.red, 2.2);
      txt(g, 'f_k', bx - (narrow ? 22 : 34), floorY - 12, C.red, narrow ? 10 : 11, 'right', true, MONO);
      txt(g, `d = ${(3 * p).toFixed(1)} m`, (x0 + bx) / 2 + bw / 2, floorY + 20, C.muted, 11, 'center', false, MONO);

      // energy bars on the right
      const barBase = h - 52, maxH = h - 120, barW = narrow ? 28 : 44, gap = narrow ? 12 : 22;
      const bx0 = narrow ? w * 0.56 : w * 0.60;
      const Wf = 36 * p, Eint = 26.46 * p, Kf = 9.54 * p;
      const drawBar = (x, val, col, lab) => {
        const bh0 = (val / 40) * maxH;
        g.fillStyle = col; g.fillRect(x, barBase - bh0, barW, bh0);
        g.strokeStyle = C.soft; g.lineWidth = 1; g.strokeRect(x, barBase - maxH, barW, maxH);
        txt(g, lab, x + barW / 2, barBase + 16, col, narrow ? 10 : 12, 'center', true, MONO);
        if (val > 0.5) txt(g, `${val.toFixed(1)} J`, x + barW / 2, barBase - bh0 - 7, col, narrow ? 9 : 11, 'center', true, MONO);
      };
      drawBar(bx0, Wf, '#8E99A7', 'W_F');
      drawBar(bx0 + barW + gap, Eint, C.red, 'ΔE_{int}');
      drawBar(bx0 + 2 * (barW + gap), Kf, C.ink, 'K_f');

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'friction & energy' : 'nonisolated energy · work vs friction', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- binaryDivision (ICS Lecture 2): repeated ÷ 2 on (13)₁₀ → (1101)₂ read bottom-to-top (Slide 16) ---------- */
  Anim.binaryDivision = function(cv, o){
    const ROWS = [
      { n: 13, q: 6, r: 1, tag: 'LSB' },
      { n: 6,  q: 3, r: 0, tag: '' },
      { n: 3,  q: 1, r: 1, tag: '' },
      { n: 1,  q: 0, r: 1, tag: 'MSB' }
    ];
    const CAP = [
      'Step 1: 13 ÷ 2 = 6 with remainder 1 — this first remainder is the rightmost bit (LSB)',
      'Step 2: 6 ÷ 2 = 3 with remainder 0 (even numbers always leave remainder 0)',
      'Steps 3–4: 3 ÷ 2 = 1 R 1, then 1 ÷ 2 = 0 R 1 — stop when quotient hits 0',
      'Read remainders BOTTOM → TOP: (13)₁₀ = (1101)₂. Check with weights: 8 + 4 + 0 + 1 = 13'
    ];
    const SEG = [
      { k: 'r0', d: 0.8 }, { k: 'stop', d: 3.4, i: 0 },
      { k: 'r1', d: 0.8 }, { k: 'stop', d: 3.2, i: 1 },
      { k: 'r2', d: 1.2 }, { k: 'stop', d: 3.4, i: 2 },
      { k: 'read', d: 1.2 }, { k: 'stop', d: 4.4, i: 3 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const shown = idx <= 1 ? 1 : idx <= 3 ? 2 : 4;
      const xDiv = narrow ? 36 : w * 0.22, xRem = narrow ? w * 0.64 : w * 0.56, y0 = 76, dy = 40;
      txt(g, 'DIVISION', xDiv, 54, C.muted, 10, 'left', false, MONO);
      txt(g, 'REMAINDER', xRem, 54, C.muted, 10, 'center', false, MONO);

      for (let i = 0; i < shown; i++){
        const row = ROWS[i], y = y0 + i * dy, isCur = (i === shown - 1 && idx < 6) || idx >= 6;
        txt(g, `${String(row.n).padStart(2, ' ')} ÷ 2  =  ${row.q}`, xDiv, y + 6, isCur ? C.ink : '#8E99A7', narrow ? 13 : 16, 'left', isCur, MONO);
        g.save(); if (idx >= 6){ g.shadowColor = C.red; g.shadowBlur = 10; }
        g.fillStyle = isCur ? 'rgba(231,119,111,.18)' : '#1D242D';
        g.strokeStyle = isCur ? C.red : '#4B5766'; g.lineWidth = isCur ? 2 : 1.3;
        g.fillRect(xRem - 18, y - 14, 36, 28); g.strokeRect(xRem - 18, y - 14, 36, 28); g.restore();
        txt(g, String(row.r), xRem, y + 6, isCur ? C.red : C.ink, narrow ? 15 : 17, 'center', true, MONO);
        if (row.tag) txt(g, row.tag, xRem + 26, y + 5, C.muted, 10, 'left', false, MONO);
      }

      if (idx >= 6){
        const p = idx === 6 ? ease(u) : 1;
        const ax = xRem + (narrow ? 64 : 84), yBot = y0 + 3 * dy, yTop = y0;
        arrow(g, ax, yBot, ax, yBot - (yBot - yTop) * p, C.red, 2.6);
        txt(g, 'read ↑', ax + 8, (yBot + yTop) / 2 + 4, C.red, narrow ? 10 : 12, 'left', true, MONO);
        if (p > 0.7){
          txt(g, '(13)₁₀ = (1 1 0 1)₂', w / 2, h - 42, C.red, narrow ? 15 : 18, 'center', true, MONO);
        }
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'decimal → binary' : 'repeated division by 2 · (13)₁₀ → (1101)₂', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- permVsComb (P&S Lecture 2): why nCr = nPr / r! (5P3 = 60 vs 5C3 = 10) ---------- */
  Anim.permVsComb = function(cv, o){
    const ORDERS = ['A B C', 'A C B', 'B A C', 'B C A', 'C A B', 'C B A'];
    const CAP = [
      'Order matters (permutation): fill 3 slots from 5 letters {A, B, C, D, E} → 5 × 4 × 3 = 60 arrangements',
      'Look closely at ONE chosen team {A, B, C}: those same 3 letters appear in 3! = 6 different orders',
      'When order does NOT matter (combination), all 6 orders collapse into 1 single team → 60 / 3! = 10'
    ];
    const SEG = [
      { k: 'slots', d: 1.2 }, { k: 'stop', d: 3.6, i: 0 },
      { k: 'six',   d: 1.4 }, { k: 'stop', d: 3.8, i: 1 },
      { k: 'merge', d: 1.6 }, { k: 'stop', d: 4.2, i: 2 },
      { k: 'fade',  d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      if (idx <= 1){
        const p = idx === 0 ? ease(u) : 1;
        const bw = narrow ? 64 : 84, bh = 52, gap = narrow ? 18 : 30;
        const x0 = w / 2 - (3 * bw + 2 * gap) / 2, y = h * 0.44 - bh / 2;
        [5, 4, 3].forEach((val, i) => {
          const sx = x0 + i * (bw + gap);
          g.fillStyle = '#1D242D'; g.strokeStyle = C.ink; g.lineWidth = 2;
          g.fillRect(sx, y, bw, bh); g.strokeRect(sx, y, bw, bh);
          txt(g, `slot ${i + 1}`, sx + bw / 2, y - 10, C.muted, 10, 'center', false, MONO);
          txt(g, String(val), sx + bw / 2, y + bh * 0.65, C.ink, 22, 'center', true, MONO);
          if (i < 2) txt(g, '×', sx + bw + gap / 2, y + bh * 0.62, C.muted, 18, 'center', true, MONO);
        });
        if (p > 0.7) txt(g, '5P3 = 5 × 4 × 3 = 60', w / 2, y + bh + 38, C.red, narrow ? 15 : 18, 'center', true, MONO);
      } else {
        const mergeP = idx < 4 ? 0 : idx === 4 ? ease(u) : 1;
        const cx = w / 2, cy = h * 0.46;
        const bw = narrow ? 74 : 90, bh = 32, gx = narrow ? 90 : 112, gy = 48;
        ORDERS.forEach((ord, i) => {
          const col = i % 3 - 1, row = Math.floor(i / 3) - 0.5;
          const ox = cx + col * gx * (1 - mergeP), oy = cy + row * gy * (1 - mergeP);
          g.save(); g.globalAlpha *= (i === 0 ? 1 : 1 - 0.85 * mergeP);
          g.fillStyle = mergeP > 0.8 ? 'rgba(231,119,111,.18)' : '#1D242D';
          g.strokeStyle = mergeP > 0.8 ? C.red : C.ink; g.lineWidth = mergeP > 0.8 ? 2.4 : 1.6;
          g.fillRect(ox - bw / 2, oy - bh / 2, bw, bh); g.strokeRect(ox - bw / 2, oy - bh / 2, bw, bh);
          txt(g, mergeP > 0.8 ? '{A, B, C}' : ord, ox, oy + 5, mergeP > 0.8 ? C.red : C.ink, narrow ? 12 : 14, 'center', true, MONO);
          g.restore();
        });
        txt(g, mergeP > 0.8 ? '5C3 = 60 / 3! = 10 teams' : 'same team · 3! = 6 orders', cx, h - 42, C.red, narrow ? 14 : 16, 'center', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'nPr vs nCr' : 'why combinations divide by r!', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- additiveRule (P&S Lecture 3): Slide 31–32 job offers P(A)=0.8, P(B)=0.6, P(A∩B)=0.5 ---------- */
  Anim.additiveRule = function(cv, o){
    const CAP = [
      'Take P(A) = 0.8 (white circle) and P(B) = 0.6 (red circle) with overlap P(A ∩ B) = 0.5',
      'If you just add 0.8 + 0.6 = 1.4, the middle lens (0.5) was counted TWICE — impossible (> 1)!',
      'Subtract the overlap once: P(A ∪ B) = 0.8 + 0.6 − 0.5 = 0.9 (leaving 0.1 outside for neither)'
    ];
    const SEG = [
      { k: 'show', d: 1.0 }, { k: 'stop', d: 3.6, i: 0 },
      { k: 'dbl',  d: 1.2 }, { k: 'stop', d: 3.8, i: 1 },
      { k: 'sub',  d: 1.2 }, { k: 'stop', d: 4.2, i: 2 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const cy = h * 0.48, R = Math.min(w * 0.22, h * 0.30, 84), dx = R * 0.55;
      const ax = w / 2 - dx, bx = w / 2 + dx;
      // sample space box
      g.strokeStyle = C.soft; g.lineWidth = 1.3;
      g.strokeRect(w / 2 - R * 2.1, cy - R - 18, R * 4.2, R * 2 + 36);
      txt(g, 'S (total = 1.0)', w / 2 - R * 2.1 + 8, cy - R - 4, C.muted, 10, 'left', false, MONO);

      // fills
      g.save(); g.beginPath(); g.arc(ax, cy, R, 0, 7); g.fillStyle = 'rgba(196,205,215,.14)'; g.fill(); g.restore();
      g.save(); g.beginPath(); g.arc(bx, cy, R, 0, 7); g.fillStyle = 'rgba(231,119,111,.16)'; g.fill(); g.restore();
      // highlight overlap lens on step 2 (double counted)
      if (idx === 2 || idx === 3){
        g.save(); g.beginPath(); g.arc(ax, cy, R, 0, 7); g.clip();
        g.beginPath(); g.arc(bx, cy, R, 0, 7); g.fillStyle = 'rgba(231,119,111,.42)'; g.fill(); g.restore();
      }
      g.strokeStyle = C.ink; g.lineWidth = 2.2; g.beginPath(); g.arc(ax, cy, R, 0, 7); g.stroke();
      g.strokeStyle = C.red; g.lineWidth = 2.2; g.beginPath(); g.arc(bx, cy, R, 0, 7); g.stroke();

      txt(g, '0.3', ax - R * 0.45, cy + 5, C.ink, 14, 'center', true, MONO);
      txt(g, '0.5', w / 2, cy + 5, idx === 2 || idx === 3 ? C.red : C.ink, 15, 'center', true, MONO);
      txt(g, '0.1', bx + R * 0.45, cy + 5, C.red, 14, 'center', true, MONO);
      txt(g, 'A', ax - R * 0.65, cy - R + 12, C.ink, 13, 'center', true, MONO);
      txt(g, 'B', bx + R * 0.65, cy - R + 12, C.red, 13, 'center', true, MONO);

      const eqStr = idx <= 1 ? 'P(A) = 0.8   ·   P(B) = 0.6' : idx <= 3 ? '0.8 + 0.6 = 1.4  (0.5 counted 2×!)' : '0.8 + 0.6 − 0.5 = 0.9  (neither = 0.1)';
      txt(g, eqStr, w / 2, h - 34, idx >= 2 ? C.red : C.ink, narrow ? 11 : 14, 'center', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'additive rule' : 'additive rule · subtract the overlap once', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- condShrink (P&S Lecture 4): Slide 9 — knowing E happened shrinks S (900) down to E (600) ---------- */
  Anim.condShrink = function(cv, o){
    const CAP = [
      'Start with the full sample space S = 900 people: 600 Employed (E), 300 Unemployed (E′)',
      'Given E occurred: the 300 Unemployed fade away — our new denominator shrinks to 600!',
      'Inside those 600 Employed, 460 are Male (M ∩ E) → P(M | E) = 460 / 600 ≈ 0.767'
    ];
    const SEG = [
      { k: 'all',  d: 0.9 }, { k: 'stop', d: 3.4, i: 0 },
      { k: 'drop', d: 1.4 }, { k: 'stop', d: 3.6, i: 1 },
      { k: 'pick', d: 1.2 }, { k: 'stop', d: 4.2, i: 2 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const pad = narrow ? 22 : 46, bw = w - 2 * pad, bh = 74, by = h * 0.44 - bh / 2;
      const wE = bw * (600 / 900), wU = bw - wE, wME = bw * (460 / 900);
      const dropP = idx < 2 ? 0 : idx === 2 ? ease(u) : 1;
      const pickP = idx < 4 ? 0 : idx === 4 ? ease(u) : 1;

      // Unemployed block (fades out)
      g.save(); g.globalAlpha *= (1 - 0.85 * dropP);
      g.fillStyle = '#1D242D'; g.strokeStyle = '#596574'; g.lineWidth = 1.6;
      g.fillRect(pad + wE, by, wU, bh); g.strokeRect(pad + wE, by, wU, bh);
      txt(g, 'E′ (300)', pad + wE + wU / 2, by + bh / 2 + 5, C.muted, narrow ? 11 : 13, 'center', false, MONO);
      g.restore();

      // Employed block (new universe = 600)
      g.fillStyle = 'rgba(196,205,215,.12)'; g.strokeStyle = C.ink; g.lineWidth = 2.2;
      g.fillRect(pad, by, wE, bh); g.strokeRect(pad, by, wE, bh);
      // M ∩ E slice inside E (460)
      if (pickP > 0){
        g.save(); g.fillStyle = `rgba(231,119,111,${0.28 * pickP})`; g.strokeStyle = C.red; g.lineWidth = 2.4;
        g.fillRect(pad, by, wME, bh); g.strokeRect(pad, by, wME, bh); g.restore();
        txt(g, 'M ∩ E (460)', pad + wME / 2, by + bh / 2 + 5, C.red, narrow ? 11 : 14, 'center', true, MONO);
        txt(g, '140', pad + wME + (wE - wME) / 2, by + bh / 2 + 5, C.muted, 11, 'center', false, MONO);
      } else {
        txt(g, 'Employed E (600)', pad + wE / 2, by + bh / 2 + 5, C.ink, narrow ? 12 : 14, 'center', true, MONO);
      }

      // bottom formula
      const bot = idx <= 1 ? 'Full universe: S = 900' : idx <= 3 ? 'Shrunk universe: E = 600' : 'P(M | E) = 460 / 600 = 0.767';
      txt(g, bot, w / 2, by + bh + 38, idx >= 4 ? C.red : C.ink, narrow ? 13 : 16, 'center', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'P(M | E)' : 'conditional probability', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- pmfToCdf (P&S Lecture 5): stacking PMF bars (1/7, 4/7, 2/7) into the CDF staircase F(x) ---------- */
  Anim.pmfToCdf = function(cv, o){
    const P = [1 / 7, 4 / 7, 2 / 7], CF = [1 / 7, 5 / 7, 1];
    const CAP = [
      'Start with the discrete PMF (Slide 18): f(0) = 1/7, f(1) = 4/7, f(2) = 2/7 (total = 1)',
      'At x = 0, accumulate the first bar: F(0) = P(X ≤ 0) = 1/7',
      'At x = 1, add f(1) = 4/7 on top: F(1) = 1/7 + 4/7 = 5/7',
      'At x = 2, add f(2) = 2/7: F(2) = 5/7 + 2/7 = 1 — every CDF climbs from 0 to 1'
    ];
    const SEG = [
      { k: 'stop', d: 3.2, i: 0, s: 0 },
      { k: 's1', d: 0.9 }, { k: 'stop', d: 3.2, i: 1, s: 1 },
      { k: 's2', d: 0.9 }, { k: 'stop', d: 3.4, i: 2, s: 2 },
      { k: 's3', d: 0.9 }, { k: 'stop', d: 4.0, i: 3, s: 3 },
      { k: 'fade', d: 0.7, s: 3 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      const step = seg.k === 's1' ? 1 : seg.k === 's2' ? 2 : seg.k === 's3' ? 3 : seg.s;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const base = h - 50, maxH = h - 118, bw = narrow ? 44 : 62, gap = narrow ? 28 : 54;
      const x0 = w / 2 - (3 * bw + 2 * gap) / 2;
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x0 - 24, base); g.lineTo(x0 + 3 * bw + 2 * gap + 24, base); g.stroke();

      // 1.0 reference line
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = 'rgba(196,205,215,.3)';
      g.beginPath(); g.moveTo(x0 - 24, base - maxH); g.lineTo(x0 + 3 * bw + 2 * gap + 24, base - maxH); g.stroke(); g.restore();
      txt(g, '1.0', x0 - 28, base - maxH + 4, C.muted, 10, 'right', false, MONO);

      const labs = ['1/7', '4/7', '2/7'], cLabs = ['1/7', '5/7', '7/7 = 1'];
      for (let i = 0; i < 3; i++){
        const bx = x0 + i * (bw + gap), hP = P[i] * maxH;
        // white PMF bar
        g.fillStyle = 'rgba(196,205,215,.22)'; g.strokeStyle = C.ink; g.lineWidth = 1.8;
        g.fillRect(bx, base - hP, bw, hP); g.strokeRect(bx, base - hP, bw, hP);
        txt(g, `x = ${i}`, bx + bw / 2, base + 17, C.muted, 11, 'center', false, MONO);
        if (step <= i) txt(g, labs[i], bx + bw / 2, base - hP - 7, C.ink, 11, 'center', true, MONO);

        // red CDF step bar if reached
        if (step > i){
          const hC = CF[i] * maxH;
          g.save(); g.strokeStyle = C.red; g.lineWidth = 3;
          g.beginPath(); g.moveTo(bx - 6, base - hC); g.lineTo(bx + bw + (i < 2 ? gap : 12), base - hC); g.stroke();
          g.fillStyle = C.red; g.beginPath(); g.arc(bx, base - hC, 5, 0, 7); g.fill(); g.restore();
          txt(g, `F(${i})=${cLabs[i]}`, bx + bw / 2, base - hC - 9, C.red, narrow ? 10 : 11, 'center', true, MONO);
        }
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'PMF → CDF' : 'building the CDF staircase F(x)', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- pdfArea (P&S Lecture 5): interactive continuous PDF area ∫_a^b f(x) dx = F(b) − F(a) ---------- */
  Lab.pdfArea = function(el, o){
    const PRESETS = [
      { label: 'f(x) = x²/3 on (−1, 2) · Slide 26', dom: [-1, 2], ymax: 1.5, a0: 0, b0: 1, fn: x => x * x / 3, cdf: x => (x * x * x + 1) / 9, note: 'Slide 26–27: ∫₀¹ (x²/3) dx = [x³/9]₀¹ = 1/9 ≈ 0.1111. Total area on (−1, 2) is (8 − (−1))/9 = 1.' },
      { label: 'f(x) = 3x² on (0, 1) · Slide 34', dom: [0, 1], ymax: 3.3, a0: 0.2, b0: 0.8, fn: x => 3 * x * x, cdf: x => x * x * x, note: 'Notice f(1) = 3 > 1! A continuous PDF can exceed 1 — only its TOTAL AREA ∫₀¹ 3x² dx = 1 must equal 1.' }
    ];
    let pi = 0;
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="270" data-minh="220"></canvas>
      <div class="ctrls">${slider('a', 'lower bound a', -1, 2, 0.1, 0)}${slider('b', 'upper bound b', -1, 2, 0.1, 1)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sa = q('[data-k=a]'), sb = q('[data-k=b]');
    function setP(i){ pi = i; const p = PRESETS[i]; sa.min = sb.min = p.dom[0]; sa.max = sb.max = p.dom[1]; sa.step = sb.step = 0.05; sa.value = p.a0; sb.value = p.b0; }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { setP(+b.dataset.p); draw(); });
    function draw(){
      const p = PRESETS[pi];
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const a = Math.min(+sa.value, +sb.value), b = Math.max(+sa.value, +sb.value);
      q('[data-o=a]').textContent = (+sa.value).toFixed(2); q('[data-o=b]').textContent = (+sb.value).toFixed(2);
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const L = 42, R = w - 20, T = 20, B = h - 30, [xa, xb] = p.dom;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa), PY = y => B - (B - T) * y / p.ymax;
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, B); g.lineTo(R, B); g.moveTo(L, T); g.lineTo(L, B); g.stroke();

      // shaded area between a and b
      g.fillStyle = 'rgba(231,119,111,.32)'; g.beginPath(); g.moveTo(PX(a), B);
      for (let i = 0; i <= 100; i++){ const x = a + (b - a) * i / 100; g.lineTo(PX(x), PY(p.fn(x))); }
      g.lineTo(PX(b), B); g.closePath(); g.fill();

      // PDF curve
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath();
      for (let i = 0; i <= 140; i++){ const x = xa + (xb - xa) * i / 140; i ? g.lineTo(PX(x), PY(p.fn(x))) : g.moveTo(PX(x), PY(p.fn(x))); }
      g.stroke();

      txt(g, String(xa), PX(xa), B + 15, C.muted, 10, 'center', false, MONO);
      txt(g, String(xb), PX(xb), B + 15, C.muted, 10, 'center', false, MONO);
      const prob = p.cdf(b) - p.cdf(a);
      q('.readout').innerHTML = `<div><b>interval</b>[${a.toFixed(2)}, ${b.toFixed(2)}]</div><div><b>F(b) − F(a)</b>${p.cdf(b).toFixed(4)} − ${p.cdf(a).toFixed(4)}</div><div><b>P(a &lt; X &lt; b)</b><span style="color:${C.red}">${prob.toFixed(4)}</span></div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">AREA = PROBABILITY</span><div>${p.note}</div>`;
    }
    setP(0); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- balanceMean (P&S Lecture 6): Slides 5–7 — μ = E(X) as the balance point of a 2-coin-toss beam ---------- */
  Anim.balanceMean = function(cv, o){
    const CAP = [
      'Fair coin (p = 0.50): symmetric weights 0.25, 0.50, 0.25 balance right in the middle at μ = 1.00',
      'Biased coin (p = 0.25): heavier left mass pulls the balance fulcrum left to μ = E(X) = 0.50',
      'Biased coin (p = 0.75): heavier right mass pulls the balance fulcrum right to μ = E(X) = 1.50'
    ];
    const SEG = [
      { k: 'stop', d: 3.6, i: 0, p: 0.5 },
      { k: 'toL',  d: 1.5, from: 0.5, to: 0.25 }, { k: 'stop', d: 3.6, i: 1, p: 0.25 },
      { k: 'toR',  d: 1.8, from: 0.25, to: 0.75 }, { k: 'stop', d: 4.0, i: 2, p: 0.75 },
      { k: 'fade', d: 0.7, p: 0.75 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const p = seg.from !== undefined ? seg.from + (seg.to - seg.from) * ease(u) : seg.p;
      const probs = [(1 - p) * (1 - p), 2 * p * (1 - p), p * p], mu = 2 * p;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const L = narrow ? 54 : 96, R = w - L, beamY = h * 0.68, maxH = h * 0.42;
      const PX = x => L + (R - L) * (x / 2);

      // beam
      g.strokeStyle = C.ink; g.lineWidth = 3;
      g.beginPath(); g.moveTo(L - 18, beamY); g.lineTo(R + 18, beamY); g.stroke();

      // probability bars sitting on beam
      const bw = narrow ? 36 : 48;
      probs.forEach((pr, x) => {
        const bx = PX(x) - bw / 2, bh = pr * maxH;
        g.fillStyle = 'rgba(196,205,215,.22)'; g.strokeStyle = C.ink; g.lineWidth = 1.8;
        g.fillRect(bx, beamY - bh, bw, bh); g.strokeRect(bx, beamY - bh, bw, bh);
        txt(g, pr.toFixed(2), PX(x), beamY - bh - 7, C.ink, 11, 'center', true, MONO);
        txt(g, `x=${x}`, PX(x), beamY + 34, C.muted, 11, 'center', false, MONO);
      });

      // red balance fulcrum triangle at x = μ
      const fx = PX(mu);
      g.save(); g.shadowColor = C.red; g.shadowBlur = 14; g.fillStyle = C.red;
      g.beginPath(); g.moveTo(fx, beamY + 2); g.lineTo(fx - 12, beamY + 22); g.lineTo(fx + 12, beamY + 22); g.closePath(); g.fill(); g.restore();
      txt(g, `μ = ${mu.toFixed(2)}`, fx, beamY + 52, C.red, narrow ? 13 : 15, 'center', true, MONO);
      txt(g, `p(H) = ${p.toFixed(2)}`, R + 12, 56, C.muted, 11, 'right', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'mean μ = E(X)' : 'mean as balance point · 2 coin tosses', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- linearShiftVar (P&S Lecture 6): E(aX + b) = aE(X) + b and Var(aX + b) = a² Var(X) ---------- */
  Lab.linearShiftVar = function(el, o){
    const q = shell(el, `<canvas width="900" height="250" data-minh="210"></canvas>
      <div class="ctrls">${slider('a', 'scale a', -3, 3, 0.5, 2)}${slider('b', 'shift b', -4, 4, 0.5, 3)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sa = q('[data-k=a]'), sb = q('[data-k=b]');
    function draw(){
      const a = +sa.value, b = +sb.value;
      q('[data-o=a]').textContent = a.toFixed(1); q('[data-o=b]').textContent = b.toFixed(1);
      const xs = [0, 1, 2], ps = [0.25, 0.5, 0.25]; // E(X) = 1, Var(X) = 0.5
      const ys = xs.map(x => a * x + b), ey = a * 1 + b, vy = a * a * 0.5;
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const L = 34, R = w - 24, base = h - 38, maxH = h - 86, xa = -10, xb = 10;
      const PX = v => L + (R - L) * (v - xa) / (xb - xa);
      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, base); g.lineTo(R, base); g.stroke();
      for (let v = -10; v <= 10; v += 2){ txt(g, String(v), PX(v), base + 15, C.muted, 10, 'center', false, MONO); }

      // original X (grey bars)
      xs.forEach((x, i) => {
        const bh = ps[i] * maxH;
        g.fillStyle = 'rgba(135,147,161,.28)'; g.fillRect(PX(x) - 6, base - bh, 12, bh);
      });
      // transformed Y = aX + b (red bars)
      ys.forEach((y, i) => {
        if (y < xa || y > xb) return;
        const bh = ps[i] * maxH;
        g.fillStyle = 'rgba(231,119,111,.45)'; g.strokeStyle = C.red; g.lineWidth = 1.8;
        g.fillRect(PX(y) - 8, base - bh, 16, bh); g.strokeRect(PX(y) - 8, base - bh, 16, bh);
      });
      txt(g, 'grey = X (μ=1, σ²=0.5) · red = aX + b', L + 6, 18, C.muted, 11, 'left', false, MONO);
      q('.readout').innerHTML = `<div><b>Y = aX + b</b>${a}X ${b >= 0 ? '+ ' : '− '}${Math.abs(b)}</div>`
        + `<div><b>E(Y) = a(1) + b</b><span style="color:${C.red}">${ey.toFixed(2)}</span></div>`
        + `<div><b>Var(Y) = a²(0.5)</b><span style="color:${C.red}">${vy.toFixed(2)}</span></div>`
        + `<div><b>SD(Y) = |a| σ</b>${Math.sqrt(vy).toFixed(2)}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">LINEAR RULE</span><div>Notice: changing <b>b</b> slides the red bars left/right (changing E(Y)), while <b>Var(Y) stays ${vy.toFixed(2)}</b>! Only scaling by <b>a</b> changes variance (by a² = ${(a*a).toFixed(2)}).</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- binomialFormula (P&S Lecture 7): Slide 16 shock test n=4, p=3/4, x=2 → C(4,2) p² q² ---------- */
  Anim.binomialFormula = function(cv, o){
    const PATS = ['S S F F', 'S F S F', 'S F F S', 'F S S F', 'F S F S', 'F F S S'];
    const CAP = [
      'One pattern with 2 successes (S) and 2 failures (F): P(S S F F) = (3/4)² (1/4)² = 9 / 256',
      'There are C(4, 2) = 6 different patterns that place 2 successes among 4 trials — all equally likely!',
      'Add all 6 patterns: P(X = 2) = 6 × (9 / 256) = 27 / 128 ≈ 0.2109 (Slide 16)'
    ];
    const SEG = [
      { k: 'one', d: 1.0 }, { k: 'stop', d: 3.6, i: 0 },
      { k: 'six', d: 1.4 }, { k: 'stop', d: 3.8, i: 1 },
      { k: 'sum', d: 1.0 }, { k: 'stop', d: 4.2, i: 2 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const shown = idx <= 1 ? 1 : idx === 2 ? Math.max(1, Math.ceil(6 * ease(u))) : 6;
      const bw = narrow ? 128 : 156, bh = 30, gx = narrow ? 14 : 26, gy = 12;
      const cols = 2, startX = w / 2 - (cols * bw + gx) / 2, startY = 64;
      for (let i = 0; i < shown; i++){
        const c = i % cols, r = Math.floor(i / cols);
        const x = startX + c * (bw + gx), y = startY + r * (bh + gy);
        g.fillStyle = idx >= 4 ? 'rgba(231,119,111,.14)' : '#1D242D';
        g.strokeStyle = idx >= 4 ? C.red : (i === 0 ? C.ink : '#4B5766'); g.lineWidth = idx >= 4 || i === 0 ? 1.8 : 1.3;
        g.fillRect(x, y, bw, bh); g.strokeRect(x, y, bw, bh);
        txt(g, PATS[i], x + bw / 2, y + 19, idx >= 4 ? C.red : C.ink, narrow ? 12 : 14, 'center', true, MONO);
      }

      const eqStr = idx <= 1 ? '1 pattern = (3/4)² (1/4)² = 9/256' : idx <= 3 ? 'C(4, 2) = 6 patterns × (9/256)' : 'P(X = 2) = 6 × 9/256 = 0.2109';
      txt(g, eqStr, w / 2, h - 40, idx >= 4 ? C.red : C.ink, narrow ? 12 : 15, 'center', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'binomial PMF' : 'binomial PMF · why C(n, x) appears', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- zStandardize (P&S Lecture 8): morph X ~ N(50, 10²) into Z ~ N(0, 1) keeping shaded area = 0.8413 ---------- */
  Anim.zStandardize = function(cv, o){
    const CAP = [
      'Start with X ~ N(μ = 50, σ = 10): we want P(X < 60), the red shaded area to the left of 60',
      'Step 1 (subtract μ = 50): shift the entire bell so its center sits at 0 (60 becomes +10)',
      'Step 2 (divide by σ = 10): rescale width to σ = 1 → Z ~ N(0, 1), where z = (60 − 50)/10 = +1.00',
      'The shaded area NEVER changes: P(X < 60) = P(Z < 1.00) = 0.8413 straight from the Z-table!'
    ];
    const SEG = [
      { k: 'stop',  d: 3.4, i: 0, sh: 0, sc: 0 },
      { k: 'shift', d: 1.5 }, { k: 'stop', d: 3.4, i: 1, sh: 1, sc: 0 },
      { k: 'scale', d: 1.5 }, { k: 'stop', d: 3.6, i: 2, sh: 1, sc: 1 },
      { k: 'stop',  d: 4.0, i: 3, sh: 1, sc: 1 },
      { k: 'fade',  d: 0.7, sh: 1, sc: 1 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), narrow = w < 560;
      const sh = seg.k === 'shift' ? ease(u) : seg.sh, sc = seg.k === 'scale' ? ease(u) : seg.sc;
      // visual center shifts from +1.2 to 0, visual spread shrinks from 1.6 to 1.0
      const muV = 1.2 * (1 - sh), sigV = 1.6 - 0.6 * sc, cutV = muV + sigV;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const L = narrow ? 26 : 44, R = w - L, base = h - 44, maxH = h - 112, xa = -4.2, xb = 4.6;
      const PX = x => L + (R - L) * (x - xa) / (xb - xa);
      const pdf = x => Math.exp(-0.5 * Math.pow((x - muV) / sigV, 2)) / sigV;
      const PY = y => base - y * maxH * 0.92;

      g.strokeStyle = C.soft; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, base); g.lineTo(R, base); g.stroke();
      // shaded left tail up to cutV
      g.fillStyle = 'rgba(231,119,111,.28)'; g.beginPath(); g.moveTo(PX(xa), base);
      for (let i = 0; i <= 120; i++){ const x = xa + (cutV - xa) * i / 120; g.lineTo(PX(x), PY(pdf(x))); }
      g.lineTo(PX(cutV), base); g.closePath(); g.fill();
      // bell curve
      g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath();
      for (let i = 0; i <= 160; i++){ const x = xa + (xb - xa) * i / 160; i ? g.lineTo(PX(x), PY(pdf(x))) : g.moveTo(PX(x), PY(pdf(x))); }
      g.stroke();

      // vertical cutoff & center lines
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = 'rgba(196,205,215,.4)';
      g.beginPath(); g.moveTo(PX(muV), base); g.lineTo(PX(muV), PY(pdf(muV))); g.stroke();
      g.strokeStyle = C.red; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(PX(cutV), base); g.lineTo(PX(cutV), PY(pdf(cutV))); g.stroke(); g.restore();

      const muLab = sh < 0.5 ? 'μ = 50' : '0';
      const cutLab = sc > 0.5 ? 'z = +1.00' : sh > 0.5 ? 'x − μ = +10' : 'x = 60';
      txt(g, muLab, PX(muV), base + 17, C.muted, 11, 'center', true, MONO);
      txt(g, cutLab, PX(cutV) + 6, base + 17, C.red, 11, 'left', true, MONO);
      txt(g, 'area = 0.8413', PX(muV - sigV * 0.4), base - maxH * 0.24, C.red, narrow ? 11 : 13, 'center', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'X → Z score' : 'standardising X → Z = (X − μ) / σ', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- memorylessExp (P&S Lecture 9): Exp(λ=1) tail after s=1 rescales identically to the fresh curve ---------- */
  Anim.memorylessExp = function(cv, o){
    const CAP = [
      'Start with X ~ Exp(λ = 1): survival beyond t = 1 is P(X > 1) = e⁻¹ ≈ 0.368',
      'Suppose it already survived s = 1 without failing (fade out x < 1): only the right tail remains',
      'Rescale the remaining tail to area 1 and shift it back to 0: it matches the original curve identically!',
      'Memoryless property: P(X > 1 + 1 | X > 1) = P(X > 1) = e⁻¹ ≈ 0.368 — past waiting does not age it'
    ];
    const SEG = [
      { k: 'stop', d: 3.4, i: 0 },
      { k: 'cut',  d: 1.4 }, { k: 'stop', d: 3.6, i: 1 },
      { k: 'resc', d: 1.6 }, { k: 'stop', d: 3.6, i: 2 },
      { k: 'stop', d: 4.0, i: 3 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const L = narrow ? 34 : 50, R = w - (narrow ? 16 : 28), TP = 44, BT = h - 40, XM = 4.2, YM = 1.15;
      const PX = x => L + (R - L) * x / XM, PY = y => BT - (BT - TP) * y / YM;
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, BT); g.lineTo(R, BT); g.moveTo(L, TP); g.lineTo(L, BT); g.stroke();
      [0, 1, 2, 3, 4].forEach(x => txt(g, String(x), PX(x), BT + 15, C.muted, 10, 'center', false, MONO));

      const cutP = idx < 1 ? 0 : idx === 1 ? ease(u) : 1;
      const resP = idx < 3 ? 0 : idx === 3 ? ease(u) : 1;

      // original curve f(x) = e^{-x} (faint dashed reference once rescaling starts)
      g.save(); g.strokeStyle = C.ink; g.globalAlpha *= (resP > 0 ? 0.35 : 1);
      if (resP > 0) g.setLineDash([5, 5]);
      g.lineWidth = 2.4; g.beginPath();
      for (let i = 0; i <= 140; i++){ const x = XM * i / 140; i ? g.lineTo(PX(x), PY(Math.exp(-x))) : g.moveTo(PX(x), PY(Math.exp(-x))); }
      g.stroke(); g.restore();

      // fade out [0, 1] when cutP > 0
      if (cutP > 0 && resP < 0.9){
        g.save(); g.fillStyle = `rgba(21,25,32,${0.72 * cutP * (1 - resP)})`;
        g.fillRect(L + 1, TP, PX(1) - L - 1, BT - TP - 1); g.restore();
      }

      // active red tail morphing from [1, XM] (height e^{-x}) to [0, XM] (height e^{-x})
      const xShift = 1 - resP, yBoost = 1 + (Math.E - 1) * resP;
      g.fillStyle = 'rgba(231,119,111,.26)'; g.beginPath(); g.moveTo(PX(xShift + 1), BT);
      for (let i = 0; i <= 100; i++){
        const x = xShift + 1 + (XM - xShift - 1) * i / 100;
        const y = Math.min(YM, yBoost * Math.exp(-(x + resP)));
        g.lineTo(PX(x), PY(y));
      }
      g.lineTo(PX(XM), BT); g.closePath(); g.fill();

      g.strokeStyle = C.red; g.lineWidth = 2.6; g.beginPath();
      for (let i = 0; i <= 120; i++){
        const x = xShift + (XM - xShift) * i / 120;
        const y = Math.min(YM, yBoost * Math.exp(-(x + resP)));
        i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y));
      }
      g.stroke();

      txt(g, resP > 0.7 ? 'rescaled tail = e⁻ˣ (identical!)' : 'tail P(X > 1) = e⁻¹ ≈ 0.368', R - 6, TP + 16, C.red, narrow ? 10 : 12, 'right', true, MONO);

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'memoryless Exp' : 'exponential · memoryless tail', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- unifExpLab (P&S Lecture 9): interactive Uniform U(a, b) & Exponential Exp(λ) explorer ---------- */
  Lab.unifExpLab = function(el, o){
    let mode = 'unif';
    const q = shell(el, `<div class="choices"><button class="ghost on" type="button" data-m="unif">Uniform U(2, 8)</button><button class="ghost" type="button" data-m="exp">Exponential Exp(λ)</button></div>
      <canvas width="900" height="260" data-minh="220"></canvas>
      <div class="ctrls">${slider('p1', 'left / rate λ', 2, 8, 0.5, 3)}${slider('p2', 'right / cutoff t', 2, 8, 0.5, 5)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), s1 = q('[data-k=p1]'), s2 = q('[data-k=p2]');
    function setMode(m){
      mode = m;
      if (m === 'unif'){
        s1.min = 2; s1.max = 8; s1.step = 0.5; s1.value = 3;
        s2.min = 2; s2.max = 8; s2.step = 0.5; s2.value = 5;
      } else {
        s1.min = 0.2; s1.max = 2.0; s1.step = 0.1; s1.value = 0.5;
        s2.min = 0.2; s2.max = 6.0; s2.step = 0.2; s2.value = 2.0;
      }
    }
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { setMode(b.dataset.m); draw(); });
    function draw(){
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const L = 40, R = w - 20, T = 20, B = h - 30;
      g.strokeStyle = C.soft; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(L, B); g.lineTo(R, B); g.moveTo(L, T); g.lineTo(L, B); g.stroke();

      if (mode === 'unif'){
        const a = Math.min(+s1.value, +s2.value), b = Math.max(+s1.value, +s2.value);
        q('[data-o=p1]').textContent = `x₁ = ${(+s1.value).toFixed(1)}`; q('[data-o=p2]').textContent = `x₂ = ${(+s2.value).toFixed(1)}`;
        const PX = x => L + (R - L) * (x - 1) / 8, PY = y => B - (B - T) * y / 0.25;
        g.fillStyle = 'rgba(231,119,111,.32)'; g.fillRect(PX(a), PY(1 / 6), PX(b) - PX(a), B - PY(1 / 6));
        g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(PX(2), PY(1 / 6), PX(8) - PX(2), B - PY(1 / 6));
        [2, 4, 6, 8].forEach(x => txt(g, String(x), PX(x), B + 15, C.muted, 10, 'center', false, MONO));
        const prob = (b - a) / 6;
        q('.readout').innerHTML = `<div><b>PDF</b>f(x) = 1/6</div><div><b>P(${a.toFixed(1)} &lt; X &lt; ${b.toFixed(1)})</b><span style="color:${C.red}">${prob.toFixed(4)}</span></div><div><b>E(X), Var(X)</b>5.00, 3.00</div>`;
        q('[data-verdict]').innerHTML = `<span class="tag">UNIFORM</span><div>Slide 7–9: rectangle height = 1/(8 − 2) = 1/6, so P(x<sub>1</sub> &lt; X &lt; x<sub>2</sub>) = (x<sub>2</sub> − x<sub>1</sub>)/6 = <b>${prob.toFixed(4)}</b>.</div>`;
      } else {
        const lam = +s1.value, cut = +s2.value;
        q('[data-o=p1]').textContent = `λ = ${lam.toFixed(1)}`; q('[data-o=p2]').textContent = `t = ${cut.toFixed(1)}`;
        const XM = 6.5, YM = Math.max(1.1, lam * 1.15);
        const PX = x => L + (R - L) * x / XM, PY = y => B - (B - T) * y / YM;
        g.fillStyle = 'rgba(231,119,111,.32)'; g.beginPath(); g.moveTo(PX(cut), B);
        for (let i = 0; i <= 100; i++){ const x = cut + (XM - cut) * i / 100; g.lineTo(PX(x), PY(lam * Math.exp(-lam * x))); }
        g.lineTo(PX(XM), B); g.closePath(); g.fill();
        g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath();
        for (let i = 0; i <= 140; i++){ const x = XM * i / 140; i ? g.lineTo(PX(x), PY(lam * Math.exp(-lam * x))) : g.moveTo(PX(x), PY(lam * Math.exp(-lam * x))); }
        g.stroke();
        [0, 2, 4, 6].forEach(x => txt(g, String(x), PX(x), B + 15, C.muted, 10, 'center', false, MONO));
        const surv = Math.exp(-lam * cut);
        q('.readout').innerHTML = `<div><b>rate λ</b>${lam.toFixed(1)}</div><div><b>mean 1/λ</b>${(1 / lam).toFixed(2)}</div><div><b>P(X &gt; ${cut.toFixed(1)}) = e<sup>−λt</sup></b><span style="color:${C.red}">${surv.toFixed(4)}</span></div><div><b>P(X ≤ ${cut.toFixed(1)})</b>${(1 - surv).toFixed(4)}</div>`;
        q('[data-verdict]').innerHTML = `<span class="tag">EXPONENTIAL</span><div>Mean wait = 1/λ = <b>${(1 / lam).toFixed(2)}</b>; survival tail area P(X &gt; ${cut.toFixed(1)}) = e<sup>−${(lam * cut).toFixed(2)}</sup> = <b>${surv.toFixed(4)}</b>.</div>`;
      }
    }
    setMode('unif'); el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- marginalSum (P&S Lecture 10): Slide 8–18 pens joint table → row marginals g(x), col marginals h(y), independence ---------- */
  Anim.marginalSum = function(cv, o){
    const TAB = [['3/28', '6/28', '1/28'], ['9/28', '6/28', '0'], ['3/28', '0', '0']];
    const GX = ['10/28', '15/28', '3/28'], HY = ['15/28', '12/28', '1/28'];
    const CAP = [
      'Joint PMF table f(x, y) for 2 pens (Slide 8–10): all 9 cells sum to 28/28 = 1',
      'Sum ACROSS each row (over y) to get the marginal g(x): 10/28, 15/28, 3/28',
      'Sum DOWN each column (over x) to get the marginal h(y): 15/28, 12/28, 1/28',
      'Check independence at (2, 2): f(2, 2) = 0 ≠ g(2) h(2) = (3/28)(1/28) → X and Y are NOT independent!'
    ];
    const SEG = [
      { k: 'tab',  d: 0.9 }, { k: 'stop', d: 3.4, i: 0 },
      { k: 'rows', d: 1.0 }, { k: 'stop', d: 3.6, i: 1 },
      { k: 'cols', d: 1.0 }, { k: 'stop', d: 3.6, i: 2 },
      { k: 'ind',  d: 0.9 }, { k: 'stop', d: 4.2, i: 3 },
      { k: 'fade', d: 0.7 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const cw = narrow ? 58 : 78, ch = 34, cols = 4, rows = 4;
      const x0 = w / 2 - (cols * cw) / 2 + 12, y0 = 66;
      const showG = idx >= 2, showH = idx >= 4, checkInd = idx >= 6;

      // headers
      ['y=0', 'y=1', 'y=2'].forEach((lb, j) => txt(g, lb, x0 + j * cw + cw / 2, y0 - 10, C.muted, 10, 'center', true, MONO));
      if (showG) txt(g, 'g(x)', x0 + 3 * cw + cw / 2, y0 - 10, C.red, 11, 'center', true, MONO);
      ['x=0', 'x=1', 'x=2'].forEach((lb, i) => txt(g, lb, x0 - 10, y0 + i * ch + 21, C.muted, 10, 'right', true, MONO));
      if (showH) txt(g, 'h(y)', x0 - 10, y0 + 3 * ch + 21, C.red, 11, 'right', true, MONO);

      for (let i = 0; i < 3; i++){
        for (let j = 0; j < 3; j++){
          const x = x0 + j * cw, y = y0 + i * ch;
          const isBad = checkInd && i === 2 && j === 2;
          g.fillStyle = isBad ? 'rgba(231,119,111,.28)' : '#1D242D';
          g.strokeStyle = isBad ? C.red : '#3E4957'; g.lineWidth = isBad ? 2 : 1.2;
          g.fillRect(x, y, cw, ch); g.strokeRect(x, y, cw, ch);
          txt(g, TAB[i][j], x + cw / 2, y + 21, isBad ? C.red : C.ink, narrow ? 11 : 13, 'center', isBad, MONO);
        }
        if (showG){
          const x = x0 + 3 * cw, y = y0 + i * ch;
          g.fillStyle = 'rgba(231,119,111,.14)'; g.strokeStyle = C.red; g.lineWidth = 1.6;
          g.fillRect(x, y, cw, ch); g.strokeRect(x, y, cw, ch);
          txt(g, GX[i], x + cw / 2, y + 21, C.red, narrow ? 11 : 13, 'center', true, MONO);
        }
      }
      if (showH){
        for (let j = 0; j < 3; j++){
          const x = x0 + j * cw, y = y0 + 3 * ch;
          g.fillStyle = 'rgba(231,119,111,.14)'; g.strokeStyle = C.red; g.lineWidth = 1.6;
          g.fillRect(x, y, cw, ch); g.strokeRect(x, y, cw, ch);
          txt(g, HY[j], x + cw / 2, y + 21, C.red, narrow ? 11 : 13, 'center', true, MONO);
        }
        txt(g, '1', x0 + 3 * cw + cw / 2, y0 + 3 * ch + 21, C.ink, 13, 'center', true, MONO);
      }

      g.globalAlpha = 1;
      const stops = SEG.filter(s => s.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, narrow ? 'joint → marginals' : 'joint table → marginals g(x) & h(y)', si >= 0 ? `0${si + 1} / 0${stops.length}` : '', t / TOTAL, '');
      if (seg.k === 'stop') keyCard(g, w, CAP[seg.i]);
    };
  };

  /* ---------- jointTableLab (P&S Lecture 10): interactive 2×2 joint table — marginals, conditional f(y|x), independence ---------- */
  Lab.jointTableLab = function(el, o){
    const TABLES = [
      { label: 'Independent table', cells: [[0.12, 0.28], [0.18, 0.42]], ind: true, note: 'Every cell equals g(x) · h(y) (e.g. 0.40 × 0.30 = 0.12), so X and Y are INDEPENDENT and f(y | x) = h(y).' },
      { label: 'Dependent table',   cells: [[0.20, 0.20], [0.10, 0.50]], ind: false, note: 'Same marginals g(x) = (0.40, 0.60) and h(y) = (0.30, 0.70), yet f(0, 0) = 0.20 ≠ 0.40 × 0.30 = 0.12 → DEPENDENT!' }
    ];
    let ti = 0, sel = [0, 0];
    const q = shell(el, `<div class="choices">${TABLES.map((t, i) => `<button class="ghost" type="button" data-t="${i}">${t.label}</button>`).join('')}</div>
      <canvas width="900" height="230" data-minh="200"></canvas>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { ti = +b.dataset.t; draw(); });
    function draw(){
      const T = TABLES[ti];
      el.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', +b.dataset.t === ti));
      const gx = [T.cells[0][0] + T.cells[0][1], T.cells[1][0] + T.cells[1][1]];
      const hy = [T.cells[0][0] + T.cells[1][0], T.cells[0][1] + T.cells[1][1]];
      const [g, w, h] = fit(cv); g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const narrow = w < 560, cw = narrow ? 72 : 104, ch = 40;
      const x0 = w / 2 - (3 * cw) / 2 + 16, y0 = 56;
      txt(g, 'Click any cell (x, y) to inspect f(y | x) and g(x) h(y)', w / 2, 20, C.muted, narrow ? 10 : 11, 'center', false, MONO);
      ['y = 0', 'y = 1', 'g(x)'].forEach((lb, j) => txt(g, lb, x0 + j * cw + cw / 2, y0 - 10, j === 2 ? C.red : C.muted, 11, 'center', true, MONO));
      ['x = 0', 'x = 1', 'h(y)'].forEach((lb, i) => txt(g, lb, x0 - 10, y0 + i * ch + 24, i === 2 ? C.red : C.muted, 11, 'right', true, MONO));

      const boxes = [];
      for (let i = 0; i < 2; i++){
        for (let j = 0; j < 2; j++){
          const x = x0 + j * cw, y = y0 + i * ch, isSel = sel[0] === i && sel[1] === j;
          boxes.push({ x, y, w: cw, h: ch, i, j });
          g.fillStyle = isSel ? 'rgba(231,119,111,.24)' : '#1D242D';
          g.strokeStyle = isSel ? C.red : '#4B5766'; g.lineWidth = isSel ? 2.2 : 1.3;
          g.fillRect(x, y, cw, ch); g.strokeRect(x, y, cw, ch);
          txt(g, T.cells[i][j].toFixed(2), x + cw / 2, y + 25, isSel ? C.red : C.ink, 14, 'center', true, MONO);
        }
        g.fillStyle = 'rgba(231,119,111,.10)'; g.strokeStyle = C.soft; g.fillRect(x0 + 2 * cw, y0 + i * ch, cw, ch); g.strokeRect(x0 + 2 * cw, y0 + i * ch, cw, ch);
        txt(g, gx[i].toFixed(2), x0 + 2 * cw + cw / 2, y0 + i * ch + 25, C.red, 13, 'center', true, MONO);
      }
      for (let j = 0; j < 2; j++){
        g.fillStyle = 'rgba(231,119,111,.10)'; g.strokeStyle = C.soft; g.fillRect(x0 + j * cw, y0 + 2 * ch, cw, ch); g.strokeRect(x0 + j * cw, y0 + 2 * ch, cw, ch);
        txt(g, hy[j].toFixed(2), x0 + j * cw + cw / 2, y0 + 2 * ch + 25, C.red, 13, 'center', true, MONO);
      }
      txt(g, '1.00', x0 + 2 * cw + cw / 2, y0 + 2 * ch + 25, C.ink, 13, 'center', true, MONO);
      cv._boxes = boxes;

      const [si, sj] = sel, fxy = T.cells[si][sj], prod = gx[si] * hy[sj], cond = fxy / gx[si];
      q('.readout').innerHTML = `<div><b>cell (x, y)</b>(${si}, ${sj})</div><div><b>f(${si}, ${sj})</b>${fxy.toFixed(2)}</div>`
        + `<div><b>g(${si}) · h(${sj})</b>${gx[si].toFixed(2)} × ${hy[sj].toFixed(2)} = ${prod.toFixed(2)}</div>`
        + `<div><b>f(y=${sj} | x=${si})</b><span style="color:${C.red}">${cond.toFixed(3)}</span></div>`
        + `<div><b>independent?</b><span style="color:${T.ind ? C.ink : C.red}">${T.ind ? 'Yes ✓' : 'No ✗'}</span></div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">INDEPENDENCE</span><div>${T.note}</div>`;
    }
    cv.style.cursor = 'pointer';
    cv.addEventListener('click', e => {
      if (!cv._boxes) return;
      const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      for (const b of cv._boxes){
        if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h){ sel = [b.i, b.j]; draw(); break; }
      }
    });
    addEventListener('resize', draw); draw();
  };

  /* ---------- functionMachine: each input gets exactly one output ---------- */
  Anim.functionMachine = function(cv, o){
    const IN = {m2:{v:'−2', o:0, out:'4', oo:0}, p2:{v:'2', o:1, out:'4', oo:0}, p3:{v:'3', o:2, out:'9', oo:1}}, GI = 3;
    const SEG = [ {k:'move', d:2.8, id:'p3'},
                  {k:'stop', d:2.4, card:'Each input x gets exactly one output f(x)'},
                  {k:'move', d:2.0, id:'m2'},
                  {k:'move', d:2.0, id:'p2'},
                  {k:'stop', d:2.8, card:'Two inputs can share an output: f(−2) = f(2) = 4, still a function'},
                  {k:'ghost', d:3.0},
                  {k:'stop', d:2.8, card:'One input with two outputs is NOT a function'},
                  {k:'fade', d:.6} ];
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    return function draw(T){
      const [g,w,h] = fit(cv); const t = T % TOTAL;
      let acc = 0, seg = SEG[0], u = 0, idx = 0;
      for (let i = 0; i < SEG.length; i++){ if (t < acc + SEG[i].d){ seg = SEG[i]; idx = i; u = (t-acc)/SEG[i].d; break; } acc += SEG[i].d; }
      const alpha = seg.k === 'fade' ? 1-u : 1, narrow = w < 560;
      const cy = h*.45, ry = h*.25, rx = Math.min(w*.12, 100), dx = w*.16, rxc = w*.84, bw = Math.max(Math.min(w*.2, 150), 104), bh = Math.min(h*.28, 90);
      const bl = w/2 - bw/2, br = w/2 + bw/2;
      const inP = k => [dx, cy + ry*[-.62,-.2,.22,.64][k]], outP = k => [rxc, cy + ry*[-.5,0,.42,.78][k]];
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h); g.globalAlpha = alpha;
      // which dot is travelling, and how far
      let trav = null, p = 0; if (seg.k === 'move' || seg.k === 'ghost'){ p = ease(u); trav = seg.k === 'ghost' ? 'ghost' : seg.id; }
      const doneIds = SEG.slice(0, idx).filter(s => s.k === 'move').map(s => s.id), ghostDone = SEG.slice(0, idx).some(s => s.k === 'ghost');
      const inBox = trav && (trav === 'ghost' ? p > .12 && p < .55 : p > .33 && p < .67);
      // ovals
      g.lineWidth = 2; g.strokeStyle = C.ink; g.beginPath(); g.ellipse(dx,cy,rx,ry,0,0,7); g.stroke();
      g.strokeStyle = C.red; g.beginPath(); g.ellipse(rxc,cy,rx,ry,0,0,7); g.stroke();
      txt(g,'Domain',dx,cy-ry+18,C.ink,11,'center',false,MONO); txt(g,'Range',rxc,cy-ry+18,C.red,11,'center',false,MONO);
      // machine box
      g.save(); if (inBox){ g.shadowColor = C.red; g.shadowBlur = 22; }
      g.fillStyle = inBox ? 'rgba(147,64,74,.22)' : '#1D242D'; g.fillRect(bl,cy-bh/2,bw,bh); g.strokeStyle = inBox ? C.red : C.ink; g.lineWidth = 2; g.strokeRect(bl,cy-bh/2,bw,bh); g.restore();
      txt(g,'f(x) = x²',w/2,cy+6,C.ink,narrow ? 12 : 19,'center',true,MONO);
      // faint rails
      g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); g.moveTo(dx+rx,cy); g.lineTo(bl,cy); g.moveTo(br,cy); g.lineTo(rxc-rx,cy); g.stroke();
      // static input dots
      Object.keys(IN).forEach(id => { const q = inP(IN[id].o); g.fillStyle = C.ink; g.beginPath(); g.arc(q[0],q[1],5,0,7); g.fill(); txt(g,IN[id].v,q[0]-14,q[1]+5,C.ink,14,'right',true,MONO); });
      { const q = inP(GI); g.fillStyle = '#6D7988'; g.beginPath(); g.arc(q[0],q[1],5,0,7); g.fill(); txt(g,'x',q[0]-14,q[1]+5,'#6D7988',14,'right',true,MONO); }
      // finished arrows + landed outputs
      const landed = {}; doneIds.forEach(id => { const a = inP(IN[id].o), b = outP(IN[id].oo);
        arrow(g,a[0]+8,a[1],b[0]-8,b[1],'#3E4957',1.2); landed[IN[id].oo] = IN[id].out; });
      if (trav && trav !== 'ghost' && p >= .98) landed[IN[trav].oo] = IN[trav].out;
      Object.keys(landed).forEach(k => { const q = outP(+k); g.save(); g.shadowColor = C.red; g.shadowBlur = 8; g.fillStyle = C.red; g.beginPath(); g.arc(q[0],q[1],5,0,7); g.fill(); g.restore(); txt(g,landed[k],q[0]+14,q[1]+5,C.red,14,'left',true,MONO); });
      // ghost: one input, two outputs
      const gi = inP(GI), ga = outP(2), gb = outP(3);
      if (ghostDone || seg.k === 'ghost'){ const a = ghostDone ? 1 : (p < .55 ? 0 : (p-.55)/.45);
        if (a > 0){ [ga,gb].forEach((q,i) => { const e = ghostDone ? 1 : a;
            arrow(g,gi[0]+8,gi[1],gi[0]+8+(q[0]-8-gi[0]-8)*e,gi[1]+(q[1]-gi[1])*e,'#4B5765',1.4);
            if (e > .95){ g.fillStyle = '#818D9B'; g.beginPath(); g.arc(q[0],q[1],5,0,7); g.fill(); txt(g,i ? 'b' : 'a',q[0]+14,q[1]+5,'#818D9B',14,'left',true,MONO); } });
          if (ghostDone || u > .9){ const mx = rxc - rx*.62, my = (ga[1]+gb[1])/2, s = 13, fa = ghostDone ? 1 : Math.min(1,(u-.9)*10);
            g.save(); g.globalAlpha *= fa; g.strokeStyle = C.red; g.lineWidth = 4; g.lineCap = 'round'; g.shadowColor = C.red; g.shadowBlur = 10;
            g.beginPath(); g.moveTo(mx-s,my-s); g.lineTo(mx+s,my+s); g.moveTo(mx+s,my-s); g.lineTo(mx-s,my+s); g.stroke(); g.restore(); } } }
      // travelling dot
      if (trav){
        let a, b, pts, lab1, lab2, col = trav === 'ghost' ? '#818D9B' : C.ink;
        if (trav === 'ghost'){ a = gi; b = null; lab1 = lab2 = 'x'; } else { a = inP(IN[trav].o); b = outP(IN[trav].oo); lab1 = IN[trav].v; lab2 = IN[trav].out; }
        const bx = trav === 'ghost' ? br : br;
        const path = [a, [bl,cy], [br,cy], b || [br,cy]], lens = [0,1,2].map(i => Math.hypot(path[i+1][0]-path[i][0], path[i+1][1]-path[i][1]));
        const pp = trav === 'ghost' ? Math.min(1, p/.55) : p, tot = lens[0]+lens[1]+lens[2]; let dd = pp*tot, pos = path[3];
        for (let i = 0; i < 3; i++){ if (dd <= lens[i] || i === 2){ const f = lens[i] ? Math.min(1, dd/lens[i]) : 1; pos = [path[i][0]+(path[i+1][0]-path[i][0])*f, path[i][1]+(path[i+1][1]-path[i][1])*f]; break; } dd -= lens[i]; }
        const draws = [pos];
        if (trav === 'ghost' && p > .55){ const e = (p-.55)/.45; draws.length = 0; [ga,gb].forEach(q => draws.push([br+(q[0]-br)*e, cy+(q[1]-cy)*e])); }
        draws.forEach((q,i) => { g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 12; g.fillStyle = col; g.beginPath(); g.arc(q[0],q[1],6.5,0,7); g.fill(); g.restore();
          txt(g, trav === 'ghost' ? (p > .55 ? (i ? 'b' : 'a') : 'x') : (p < .5 ? lab1 : lab2), q[0], q[1]-14, C.ink, 14, 'center', true, MONO); });
      }
      g.globalAlpha = 1;
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'function machine', si >= 0 ? `0${si+1} / 0${stops.length}` : '', t/TOTAL, 't = ' + t.toFixed(2) + ' s');
      if (seg.k === 'stop'){ g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, h - (narrow ? 92 : 74)); g.globalAlpha = 1; }
    };
  };

  /* ================= Intro to Computer Science ================= */
  function box(g, x, y, w, h, label, on, col){ // rounded-ish node with 1–2 line label
    g.save(); if (on){ g.shadowColor = col || C.red; g.shadowBlur = 18; }
    g.fillStyle = on ? 'rgba(147,64,74,.2)' : '#1D242D'; g.fillRect(x,y,w,h);
    g.strokeStyle = on ? (col || C.red) : '#3E4957'; g.lineWidth = on ? 2 : 1.2; g.strokeRect(x,y,w,h); g.restore();
    const fs = w < 70 ? 9.5 : w < 100 ? 11 : 13, lines = String(label).split('\n');
    lines.forEach((l,i) => txt(g, l, x+w/2, y+h/2 + (i - (lines.length-1)/2)*(fs+3) + fs*.35, on ? C.ink : '#8793A1', fs, 'center', on, SANS));
  }
  function chip(g, x, y, s, col, alpha=1){ // small labelled pill, centred at x,y; returns width
    g.save(); g.globalAlpha *= alpha; g.font = '11px '+MONO; const w = g.measureText(s).width + 14;
    g.fillStyle = '#232B36'; g.fillRect(x-w/2, y-9, w, 18); g.strokeStyle = col; g.lineWidth = 1; g.strokeRect(x-w/2, y-9, w, 18);
    g.fillStyle = col; g.textAlign = 'center'; g.fillText(s, x, y+4); g.restore(); return w;
  }

  /* ---------- clickToScreen: 5 + 3 travels User → … → CPU (fetch/decode/execute/store) → … → Screen ---------- */
  Anim.clickToScreen = function(cv, o){
    const N = ['You\nclick', 'Input\ndevice', 'Operating\nsystem', 'Calculator\napp', 'RAM', 'CPU', 'RAM /\napp', 'OS /\ndisplay', 'Screen'];
    const PH = ['FETCH', 'DECODE', 'EXECUTE', 'STORE'], PHT = ['get the next instruction from RAM', 'understand what it means', 'the ALU adds 5 + 3', 'save the result back to memory'];
    const SEG = [ {k:'stop', d:1.8, at:0, card:'You click: 5 + 3 = on the calculator'},
                  {k:'move', d:1.0, from:0, to:1}, {k:'move', d:1.0, from:1, to:2},
                  {k:'stop', d:2.4, at:2, card:'Operating system: decides which app gets the input'},
                  {k:'move', d:1.0, from:2, to:3}, {k:'move', d:1.0, from:3, to:4},
                  {k:'stop', d:2.4, at:4, card:'RAM: the working area with code and data'},
                  {k:'move', d:1.0, from:4, to:5},
                  {k:'ph', d:1.3, ph:0}, {k:'ph', d:1.3, ph:1}, {k:'ph', d:1.3, ph:2},
                  {k:'stop', d:2.4, at:5, ph:2, card:'EXECUTE: the ALU adds 5 + 3 = 8'},
                  {k:'ph', d:1.3, ph:3},
                  {k:'stop', d:2.2, at:5, ph:3, card:'STORE: the result goes back to memory'},
                  {k:'move', d:1.0, from:5, to:6}, {k:'move', d:1.0, from:6, to:7}, {k:'move', d:1.0, from:7, to:8},
                  {k:'stop', d:2.6, at:8, card:'Screen shows 8: ready for the next input'},
                  {k:'fade', d:.6} ];
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    return function draw(T){
      const [g,w,h] = fit(cv); const t = T % TOTAL;
      let acc = 0, seg = SEG[0], u = 0, idx = 0;
      for (let i = 0; i < SEG.length; i++){ if (t < acc + SEG[i].d){ seg = SEG[i]; idx = i; u = (t-acc)/SEG[i].d; break; } acc += SEG[i].d; }
      const narrow = w < 560, alpha = seg.k === 'fade' ? 1-u : 1;
      // layout: row 1 = nodes 0–4 left→right, row 2 = nodes 5–8 right→left (like slide 40, folded)
      const m = 24, gap = narrow ? 8 : 16, bw = (w - 2*m - 4*gap)/5, bh = narrow ? 40 : 52, r1 = h*(narrow ? .43 : .30), r2 = h*(narrow ? .62 : .54);
      const pos = i => i <= 4 ? [m + i*(bw+gap) + bw/2, r1] : [m + (9-i)*(bw+gap) + bw/2, r2];
      // where is the token?
      let at = 0, ph = -1;
      for (let i = 0; i < idx; i++){ const S = SEG[i]; if (S.k === 'move') at = S.to; if (S.k === 'ph') ph = S.ph; }
      let tp = pos(at);
      if (seg.k === 'move'){ const a = pos(seg.from), b = pos(seg.to), e = ease(u); tp = [a[0]+(b[0]-a[0])*e, a[1]+(b[1]-a[1])*e]; }
      if (seg.k === 'ph') ph = seg.ph; if (seg.ph !== undefined) ph = seg.ph;
      const done = ph >= 2 && (seg.k !== 'ph' || seg.ph > 2 || u > .6) || at >= 6 || (seg.k === 'move' && seg.from >= 5);
      const label = at >= 3 || (seg.k === 'move' && seg.from >= 3) ? (done ? '8' : '5 + 3') : '5';
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h); g.globalAlpha = alpha;
      // links
      for (let i = 0; i < 8; i++){ const a = pos(i), b = pos(i+1);
        if (i === 4) arrow(g, a[0], a[1]+bh/2+2, b[0], b[1]-bh/2-4, '#3E4957', 1.2);
        else { const dir = i < 4 ? 1 : -1; arrow(g, a[0]+dir*(bw/2+2), a[1], b[0]-dir*(bw/2+4), b[1], '#3E4957', 1.2); } }
      // nodes
      const cur = seg.k === 'move' ? -1 : at;
      N.forEach((n,i) => { const p = pos(i); box(g, p[0]-bw/2, p[1]-bh/2, bw, bh, n, i === cur, i === 5 ? C.red : C.ink); });
      // CPU instruction cycle panel
      const py = h*(narrow ? .785 : .70), ph0 = m, pw = w - 2*m, cw = (pw - 3*gap)/4, ch = narrow ? 30 : 36;
      const cpuOn = at === 5 && seg.k !== 'move';
      txt(g, 'CPU instruction cycle', ph0, py - 8, cpuOn ? C.red : '#54606F', 10, 'left', false, MONO);
      PH.forEach((s,i) => { const x = ph0 + i*(cw+gap), on = cpuOn && ph === i;
        box(g, x, py, cw, ch, s, on, C.red); if (i < 3) arrow(g, x+cw+1, py+ch/2, x+cw+gap-1, py+ch/2, '#3E4957', 1); });
      if (cpuOn && ph >= 0 && !narrow) txt(g, PHT[ph], ph0 + ph*(cw+gap) + cw/2, py+ch+16, C.muted, 11, 'center', false, SANS);
      // token
      if (seg.k !== 'fade' || u < 1){
        const tx = tp[0], ty = tp[1] - bh/2 - 14;
        g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 14; g.fillStyle = C.ink; g.beginPath(); g.arc(tp[0], tp[1]-bh/2-2, 4, 0, 7); g.fill(); g.restore();
        txt(g, label, tx, ty, label === '8' ? C.red : C.ink, narrow ? 12 : 15, 'center', true, MONO);
      }
      g.globalAlpha = 1;
      const stops = SEG.filter(x => x.k === 'stop'), si = stops.indexOf(seg);
      frame(g, w, h, 'from click to screen', si >= 0 ? `0${si+1} / 0${stops.length}` : '', t/TOTAL, 't = ' + t.toFixed(2) + ' s');
      if (seg.k === 'stop'){ g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, 30); g.globalAlpha = 1; }
    };
  };

  /* ---------- memoryLadder: the CPU looks in cache → RAM → secondary storage; power off/on ---------- */
  Lab.memoryLadder = function(el, o){
    const ASK = o.ask || [ {label:'Read x = 5', item:'x = 5'}, {label:'Use the calculator app', item:'calc app'}, {label:'Open photo.jpg', item:'photo.jpg'} ];
    const q = shell(el, `<div class="choices">${ASK.map((a,i) => `<button class="ghost" type="button" data-a="${i}">${a.label}</button>`).join('')}
        <button class="ghost" type="button" data-pw>⏻ Power off</button><button class="ghost" type="button" data-rs>↺ Reset</button></div>
      <canvas width="900" height="400" data-minh="390"></canvas><div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas');
    const L = ['CPU', 'Cache', 'RAM', 'Secondary\n(hard disk)'], DW = [0, .35, .8, 1.8]; // dwell = how long a look takes (fastest → slowest)
    let S;
    const reset = () => { S = { on:true, lv:{1:['x = 5'], 2:['OS', 'calc app', 'x = 5'], 3:['OS', 'calc app', 'photo.jpg', 'notes.docx']},
      anim:null, card:null, found:null, log:'Pick something for the CPU to read.' }; };
    reset();
    const has = (l, it) => S.lv[l].includes(it), add = (l, it) => { if (!has(l,it)) S.lv[l].push(it); };
    function ask(i){
      if (S.anim) return; const it = ASK[i].item;
      if (!S.on){ S.card = 'Computer is off: power it on first'; draw(); return; }
      // plan the probe path: CPU → cache → RAM → disk until found
      const path = []; let f = 0; for (const l of [1,2,3]){ path.push(l); if (has(l,it)){ f = l; break; } }
      S.anim = {k:'probe', it, path, f, t0:performance.now()}; S.card = null; S.found = null; loop();
    }
    function power(){
      if (S.anim) return;
      if (S.on){ S.on = false; S.lv[1] = []; S.lv[2] = []; S.card = 'Power off: RAM + cache erased, ROM + disk kept';
        S.log = 'RAM is volatile. ROM and secondary storage are non-volatile.'; q('[data-pw]').textContent = '⏻ Power on'; draw(); }
      else { S.on = true; q('[data-pw]').textContent = '⏻ Power off'; S.anim = {k:'boot', t0:performance.now()}; S.card = null; loop(); }
    }
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => ask(+b.dataset.a));
    q('[data-pw]').onclick = power; q('[data-rs]').onclick = () => { reset(); q('[data-pw]').textContent = '⏻ Power off'; draw(); };
    function loop(){ draw(); if (S.anim) requestAnimationFrame(loop); }
    function geo(w, h){ const m = 20, gap = 14, cw = (w - 2*m - 3*gap)/4; return { m, gap, cw, top: 46, ch: Math.max(150, h*.4), x: l => m + l*(cw+gap) }; }
    function draw(){
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h); g.fillStyle = C.bg2; g.fillRect(0,0,w,h);
      const G = geo(w,h), now = performance.now(), A = S.anim;
      let probe = null, hot = -1;
      if (A && A.k === 'probe'){
        // timeline: travel .35 s between levels, dwell DW[l] at each
        let tt = (now - A.t0)/1000, x = 0, done = false;
        const seq = []; A.path.forEach(l => { seq.push({k:'go', l, d:.35}); seq.push({k:'look', l, d:DW[l]}); });
        if (A.f) seq.push({k:'back', l:A.f, d: .5 + .3*A.f});
        for (const s of seq){ if (tt < s.d){ x = {s, u: tt/s.d}; break; } tt -= s.d; }
        if (!x){ done = true; }
        if (!done){
          const s = x.s, prev = s.l - 1;
          if (s.k === 'go'){ probe = [G.x(prev) + G.cw/2 + (G.x(s.l)-G.x(prev))*ease(x.u), G.top + G.ch*.5]; }
          else if (s.k === 'look'){ probe = [G.x(s.l) + G.cw/2, G.top + G.ch*.5]; hot = s.l; }
          else { probe = [G.x(s.l) + G.cw/2 + (G.x(0)-G.x(s.l))*ease(x.u), G.top + G.ch*.5]; }
        } else {
          // finished: copy the item up into RAM and cache, report
          const f = A.f; if (f){ if (f === 3) add(2, A.it); add(1, A.it); }
          S.found = f; S.anim = null;
          S.card = !f ? 'Not found anywhere' : f === 1 ? 'Found in cache: the fastest memory'
            : f === 2 ? 'Found in RAM: the CPU reads it directly' : 'Found on the disk: first copied into RAM';
          S.log = !f ? '' : `Looked in: ${A.path.map(l => L[l].replace('\n', ' ')).join(' → ')}. Now "${A.it}" is also in RAM and cache, so next time it is found faster.`;
        }
      }
      if (A && A.k === 'boot'){
        const tt = (now - A.t0)/1000;
        if (tt < 1.2){ hot = 'rom'; S.card = 'Power on: BIOS in ROM prepares the hardware'; }
        else if (tt < 2.6){ const u = ease((tt-1.2)/1.4); probe = [G.x(3)+G.cw/2 + (G.x(2)-G.x(3))*u, G.top + G.ch*.5]; S.card = 'BIOS loads the OS: from storage into RAM'; }
        else { add(2, 'OS'); S.anim = null; S.card = 'OS is in RAM: the computer is ready'; S.log = 'Booting: ROM (BIOS) → loads OS from secondary storage → RAM.'; }
      }
      // level boxes
      for (let l = 0; l < 4; l++){
        const x = G.x(l), on = hot === l, isCpu = l === 0;
        g.save(); if (on){ g.shadowColor = C.red; g.shadowBlur = 16; }
        g.fillStyle = on ? 'rgba(147,64,74,.16)' : '#1D242D'; g.fillRect(x, G.top, G.cw, G.ch);
        g.strokeStyle = on ? C.red : isCpu ? C.ink : '#3E4957'; g.lineWidth = on ? 2 : 1.2; g.strokeRect(x, G.top, G.cw, G.ch); g.restore();
        L[l].split('\n').forEach((s,i) => txt(g, s, x + G.cw/2, G.top - 22 + i*13, l && !S.on && l < 3 ? '#54606F' : C.ink, w < 560 ? 10 : 12, 'center', !i, SANS));
        if (isCpu){ txt(g, 'registers', x + G.cw/2, G.top + 22, '#75818F', 10, 'center', false, MONO); txt(g, S.on ? '' : 'off', x + G.cw/2, G.top + G.ch/2, C.muted, 12, 'center', false, MONO); continue; }
        const items = S.lv[l]; items.forEach((it,i) => chip(g, x + G.cw/2, G.top + 22 + i*24, it, it === (A && A.it) && hot === l ? C.red : '#AAB4C1'));
        if (!items.length) txt(g, l < 3 && !S.on ? 'empty (power off)' : 'empty', x + G.cw/2, G.top + G.ch/2, '#54606F', 10, 'center', false, MONO);
      }
      // ROM under RAM/disk gap
      const rx = G.x(2), ry = G.top + G.ch + 14, rw = G.cw, rh = 30, ron = hot === 'rom';
      g.save(); if (ron){ g.shadowColor = C.red; g.shadowBlur = 16; } g.fillStyle = ron ? 'rgba(147,64,74,.16)' : '#1D242D'; g.fillRect(rx, ry, rw, rh);
      g.strokeStyle = ron ? C.red : '#3E4957'; g.strokeRect(rx, ry, rw, rh); g.restore();
      txt(g, 'ROM', rx - 6, ry + rh/2 + 4, C.ink, 11, 'right', true, SANS); chip(g, rx + rw/2, ry + rh/2, 'BIOS', '#AAB4C1');
      // speed scale (no numbers, like slide 25)
      const sy = h - 26; g.strokeStyle = '#3E4957'; g.lineWidth = 1.2; arrow(g, w/2, sy, G.m + 4, sy, '#3E4957', 1.2); arrow(g, w/2, sy, w - G.m - 4, sy, '#3E4957', 1.2);
      txt(g, 'FASTEST', G.m + 18, sy - 7, C.muted, 10, 'left', true, MONO); txt(g, 'SLOWEST', w - G.m - 18, sy - 7, C.muted, 10, 'right', true, MONO);
      // probe dot
      if (probe){ g.save(); g.shadowColor = '#D4DBE3'; g.shadowBlur = 14; g.fillStyle = C.ink; g.beginPath(); g.arc(probe[0], probe[1], 6, 0, 7); g.fill(); g.restore(); }
      if (S.card) keyCard(g, w, S.card, 12, ry + rh + 12);
      const fl = S.found; q('.readout').innerHTML = `<div><b>power</b>${S.on ? 'on' : '<span style="color:' + C.red + '">off</span>'}</div>`
        + `<div><b>found in</b>${fl ? L[fl].replace('\n', ' ') : '—'}</div><div><b>speed</b>${fl ? ['', 'fastest', 'fast', 'slowest'][fl] : '—'}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">NOTE</span><div>${S.log}</div>`;
    }
    addEventListener('resize', draw); draw();
  };

  /* ---------- sorter: put each item in the right group (presets of bins + items) ---------- */
  Lab.sorter = function(el, o){
    const P = o.presets || []; let pi = 0, order = [], k = 0, score = 0, placed = [], last = null;
    const q = shell(el, `<div class="choices" data-ps>${P.map((p,i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <div data-card style="margin:12px 0;padding:14px 16px;border:1px solid #252D38;background:#0F1318;font:600 18px Helvetica,Arial,sans-serif;text-align:center"></div>
      <div class="choices" data-bins></div><div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>
      <div data-done style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px"></div>`);
    function start(i){
      pi = i; const p = P[i]; order = p.items.map((_,j) => j); for (let j = order.length-1; j > 0; j--){ const r = Math.floor(Math.random()*(j+1)); [order[j], order[r]] = [order[r], order[j]]; }
      k = 0; score = 0; placed = []; last = null;
      q('[data-bins]').innerHTML = p.bins.map((b,j) => `<button class="ghost" type="button" data-b="${j}">${b}</button>`).join('');
      el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => pick(+b.dataset.b)); draw();
    }
    function pick(b){
      const p = P[pi]; if (k >= order.length) return; const it = p.items[order[k]], ok = it[1] === b;
      if (ok) score++; placed.push([it, b]); last = {it, ok, b}; k++; draw();
    }
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => start(+b.dataset.p));
    function draw(){
      const p = P[pi]; if (!p) return;
      el.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === pi));
      const end = k >= order.length;
      q('[data-card]').innerHTML = end ? `Done: ${score} / ${order.length} correct <button class="ghost" type="button" data-again style="margin-left:10px;font-size:13px">↻ Again</button>`
        : `${p.items[order[k]][0]}<div style="font:11px 'JetBrains Mono',Consolas,monospace;color:${C.muted};margin-top:6px">item ${k+1} / ${order.length} · where does it go?</div>`;
      const ag = q('[data-again]'); if (ag) ag.onclick = () => start(pi);
      q('.readout').innerHTML = `<div><b>score</b>${score} / ${k}</div>` + (last ? `<div><b>last</b><span style="color:${last.ok ? C.ink : C.red}">${last.ok ? '✓ ' : '✗ '}${last.it[0]} → ${p.bins[last.it[1]]}</span></div>` : '');
      q('[data-verdict]').innerHTML = last ? `<span class="tag">${last.ok ? 'CORRECT' : 'NOT QUITE'}</span><div>${last.it[2] || (last.it[0] + ' belongs to ' + p.bins[last.it[1]])}</div>` : `<span class="tag">HOW</span><div>${p.how || 'Click the group each item belongs to.'}</div>`;
      q('[data-done]').innerHTML = p.bins.map((b,j) => `<div style="border:1px solid #313B48;padding:8px 10px;font-size:13px"><b style="font-size:12px">${b}</b><div style="color:${C.muted};margin-top:4px">`
        + placed.filter(x => x[0][1] === j).map(x => x[1] === j ? x[0][0] : `<span style="color:${C.red}">${x[0][0]}</span>`).join(' · ') + `</div></div>`).join('');
    }
    start(Math.min(o.preset || 0, P.length-1));
  };

  /* ================= Math (shared by every subject) ================= */
  /* powerRule: the derivative of c·tⁿ. The power slides straight down past the t to the front and multiplies,
     and at the same time the power becomes n − 1. A constant: 6 = 6t⁰ → the 0 comes down → 0 × 6 = 0.
     opts: { v:'t' (or 'x'), examples:[[c,n],…] }  — default t³, 5t⁴, then the constant 6. */
  Anim.powerRule = function(cv, o){
    const V = o.v || 't', EX = o.examples || [[1,3],[5,4],[6,0]];
    const SUP = n => String(n).split('').map(ch => ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch]).join('');
    const term = (c,n) => n === 0 ? String(c) : (c === 1 ? '' : c) + V + (n === 1 ? '' : SUP(n));
    const SERIF = 'Georgia,"Times New Roman",serif', GREY = '#788492';
    const D = {id:'D', frac:true}, X = {id:'x', s:'×', muted:true}, EQ = {id:'q', s:'=', muted:true}, tt = {id:'t', s:V, it:true};
    const SEG = [];
    EX.forEach(([c,n]) => {
      const C0 = {id:'c', s:String(c)};
      if (n === 0){                                   // a constant
        const K0 = [D, C0], K1 = [D, C0, tt, {id:'e', s:'0', sup:true, red:true}];
        const K2 = [{id:'e', s:'0', red:true}, X, C0, {...tt, dim:true}];
        const K3 = [{id:'e', s:'0', red:true}, X, C0, EQ, {id:'r', s:'0', red:true}];
        const K4 = [D, {id:'o', s:String(c), muted:true}, EQ, {id:'r', s:'0', red:true}];
        SEG.push({k:'stop', d:2.0, L:K0, card:`A number on its own: ${c}`},
                 {k:'move', d:1.3, A:K0, B:K1},
                 {k:'stop', d:3.2, L:K1, card:`${c} is the same as ${c}${V}⁰: anything to the power 0 is 1`},
                 {k:'move', d:1.8, A:K1, B:K2, slide:true},
                 {k:'stop', d:2.8, L:K2, card:'Power rule: the 0 comes down and multiplies'},
                 {k:'move', d:1.0, A:K2, B:K3},
                 {k:'stop', d:3.0, L:K3, card:'Anything × 0 = 0: so the derivative of a number is 0'},
                 {k:'move', d:1.0, A:K3, B:K4}, {k:'stop', d:2.6, L:K4});
        return;
      }
      const m = n - 1, cc = c !== 1 ? [X, C0] : [];
      const L0 = [D, ...(c !== 1 ? [C0] : []), tt, {id:'e', s:String(n), sup:true, red:true}];
      const L1 = [{id:'e', s:String(n), red:true}, ...cc, tt, {id:'m', s:`${n}−1`, sup:true, red:true}];
      const L2 = [{id:'e', s:String(n), red:true}, ...cc, tt, {id:'m', s:String(m), sup:true, red:true}];
      const L3 = [D, ...(c !== 1 ? [{id:'oc', s:String(c), muted:true}] : []), {id:'ot', s:V, it:true, muted:true}, {id:'oe', s:String(n), sup:true, muted:true}, EQ, {id:'r', s:String(n*c), red:true},
                  ...(m ? [tt] : []), ...(m > 1 ? [{id:'m', s:String(m), sup:true, red:true}] : [])];
      SEG.push({k:'stop', d:1.6, L:L0},
               {k:'move', d:1.9, A:L0, B:L1, slide:true},
               {k:'stop', d:3.0, L:L1, card:`The ${n} comes down and multiplies: the new power is ${n} − 1`},
               {k:'move', d:.8, A:L1, B:L2},
               {k:'stop', d:2.4, L:L2, card:`Lower the power by 1: ${n} − 1 = ${m}`},
               {k:'move', d:1.1, A:L2, B:L3},
               {k:'stop', d:3.0, L:L3, card:`So the derivative of ${term(c,n)} is ${term(n*c, m)}`});
    });
    SEG.push({k:'fade', d:.6, L:SEG[SEG.length-1].L});
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    const fontOf = (tk, S) => tk.it ? `italic ${tk.sup ? S*.58 : S}px ${SERIF}` : `700 ${tk.sup ? S*.58 : S}px ${SANS}`;
    function widthOf(g, tk, S){ if (tk.frac){ g.font = `italic ${S*.6}px ${SERIF}`; return g.measureText('d' + V).width + S*.16; }
      g.font = fontOf(tk, S); return g.measureText(tk.s).width; }
    function layout(g, L, cx, by, S){ // → {P: {id: {x,y,size,tk}}}
      const P = {}; let x = 0;
      L.forEach((tk,i) => { const wd = widthOf(g, tk, S), nx = L[i+1];
        const gap = tk.frac ? S*.28 : (tk.id === 'x' || tk.id === 'q' || (nx && (nx.id === 'x' || nx.id === 'q'))) ? S*.26 : tk.sup ? S*.06 : S*.05;
        P[tk.id] = {x, y: tk.sup ? by - S*.44 : by, size: tk.sup ? S*.58 : S, tk, w: wd}; x += wd + gap; });
      const off = cx - x/2; Object.values(P).forEach(p => p.x += off); return P;
    }
    function put(g, p, alpha, S, glow=true){
      if (alpha <= .01) return; const tk = p.tk; g.save(); g.globalAlpha *= Math.min(1, alpha);
      if (tk.frac){                                   // a real fraction: d over dt
        const fs = S*.6, mid = p.y - S*.33, wd = p.w - S*.08;
        g.font = `italic ${fs}px ${SERIF}`; g.fillStyle = '#9DA8B5'; g.textAlign = 'center';
        g.fillText('d', p.x + wd/2, mid - fs*.22); g.fillText('d' + V, p.x + wd/2, mid + fs*.86);
        g.strokeStyle = '#9DA8B5'; g.lineWidth = Math.max(1.2, S*.03); g.beginPath(); g.moveTo(p.x, mid); g.lineTo(p.x + wd, mid); g.stroke();
        g.restore(); return;
      }
      g.font = tk.it ? `italic ${p.size}px ${SERIF}` : `700 ${p.size}px ${SANS}`;
      if (tk.red && glow){ g.shadowColor = C.red; g.shadowBlur = 16; }
      g.fillStyle = tk.red ? C.red : tk.muted ? GREY : C.ink; if (tk.dim) g.globalAlpha *= .3;
      g.textAlign = 'left'; g.fillText(tk.s, p.x, p.y); g.restore();
    }
    return function draw(T){
      const [g,w,h] = fit(cv); const t = T % TOTAL, narrow = w < 560;
      let acc = 0, seg = SEG[0], u = 0;
      for (const S of SEG){ if (t < acc + S.d){ seg = S; u = (t-acc)/S.d; break; } acc += S.d; }
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h);
      // faint baseline guide
      const S = Math.min(w*(narrow ? .13 : .085), h*.21, 68), cx = w*.5, by = h*(narrow ? .8 : .72);
      g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); g.moveTo(w*.12, by + S*.22); g.lineTo(w*.88, by + S*.22); g.stroke();
      g.globalAlpha = seg.k === 'fade' ? 1-u : 1;
      if (seg.k === 'move'){
        const e = ease(u), a = layout(g, seg.A, cx, by, S), b = layout(g, seg.B, cx, by, S);
        new Set([...Object.keys(a), ...Object.keys(b)]).forEach(id => {
          const p = a[id], q = b[id];
          if (p && q){
            const at = k => ({x:p.x+(q.x-p.x)*k, y:p.y+(q.y-p.y)*k, size:p.size+(q.size-p.size)*k, w:p.w+(q.w-p.w)*k});
            if (seg.slide && id === 'e'){                // the power slides in a straight line, past the t, to the front
              [.16,.1,.05].forEach((lag,i) => { if (e > lag) put(g, Object.assign(at(e-lag),{tk:q.tk}), .12+.08*i, S); });
            }
            if (p.tk.s === q.tk.s && !!p.tk.dim === !!q.tk.dim) put(g, Object.assign(at(e),{tk:q.tk}), 1, S);
            else { put(g, Object.assign(at(e),{tk:p.tk}), 1-2*e, S); put(g, Object.assign(at(e),{tk:q.tk}), 2*e-1, S); }   // old text out, then new text in (no overlap)
          }
          else if (p) put(g, p, 1-e*(seg.slide ? 3.5 : 1.6), S, false);
          else put(g, q, seg.slide ? (e-.45)*2.2 : e*1.5-.5, S);   // with a slide, the new power (n−1) appears as the old one lands
        });
      } else { const a = layout(g, seg.L, cx, by, S); Object.values(a).forEach(p => put(g, p, 1, S)); }
      g.globalAlpha = 1;
      const stops = SEG.filter(x => x.card), si = stops.indexOf(seg);
      frame(g, w, h, 'power rule', si >= 0 ? `${String(si+1).padStart(2,'0')} / ${String(stops.length).padStart(2,'0')}` : '', t/TOTAL, '');
      if (seg.card){ g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, narrow ? 18 : 28, narrow ? 44 : 48); g.globalAlpha = 1; }
    };
  };

  /* ---------- twosCompFlip (ICS Lecture 3): Slide 11 fast 2's complement rule on +6 = 0110 → −6 = 1010 ---------- */
  Anim.twosCompFlip = function(cv){
    const IN = ['0','1','1','0'], OUT = ['1','0','1','0'], W = ['−8','4','2','1'];
    const CAP = [
      'Start with +6 in 4-bit binary: (0110)₂',
      'Scan right to left: keep bits up to and including the first 1 (bits 10 stay unchanged)',
      'Flip every bit to the left of the first 1: 1 → 0 and 0 → 1',
      'Result: (1010)₂ = −8 + 2 = (−6)₁₀ — check with 2\'s complement weights!'
    ];
    const SEG = [
      { k:'s0', d:2.8, i:0 }, { k:'s1', d:3.8, i:1 }, { k:'s2', d:3.8, i:2 }, { k:'s3', d:4.2, i:3 }, { k:'fade', d:0.6 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;
      const bw = Math.min(narrow ? 56 : 74, (w - 80) / 4.8), gap = narrow ? 10 : 16;
      const totW = 4 * bw + 3 * gap, x0 = (w - totW) / 2, topY = h * 0.27, botY = h * 0.62, bh = narrow ? 48 : 56;
      const cxOf = i => x0 + i * (bw + gap) + bw / 2;

      txt(g, '+6  (input)', x0 - (narrow ? 0 : 12), topY - 12, C.muted, narrow ? 10 : 11, narrow ? 'left' : 'right', false, MONO);
      for (let i = 0; i < 4; i++){
        const bx = x0 + i * (bw + gap);
        const isKeep = i >= 2, isFlip = i < 2;
        const hlKeep = idx >= 1 && isKeep, hlFlip = idx >= 2 && isFlip;
        g.fillStyle = hlFlip ? 'rgba(231,119,111,.15)' : hlKeep ? 'rgba(196,205,215,.12)' : '#1D242D';
        g.strokeStyle = hlFlip ? C.red : hlKeep ? C.ink : '#455060'; g.lineWidth = hlFlip || hlKeep ? 2 : 1.4;
        g.fillRect(bx, topY, bw, bh); g.strokeRect(bx, topY, bw, bh);
        txt(g, IN[i], cxOf(i), topY + bh * 0.66, hlFlip ? C.red : C.ink, narrow ? 20 : 24, 'center', true, MONO);
      }

      if (idx >= 1){
        const scanDone = idx > 1 ? 1 : ease(Math.min(1, u * 1.4));
        const sx1 = cxOf(3) + bw * 0.35, sx2 = cxOf(2) - bw * 0.35;
        const sx = sx1 + (sx2 - sx1) * scanDone;
        g.strokeStyle = C.ink; g.lineWidth = 2;
        g.beginPath(); g.moveTo(sx1, topY - 10); g.lineTo(sx, topY - 10); g.stroke();
        txt(g, 'keep up to first 1', (cxOf(2) + cxOf(3)) / 2, topY + bh + 16, C.ink, narrow ? 10 : 11, 'center', true, MONO);
      }
      if (idx >= 2){
        txt(g, 'flip 0 ↔ 1', (cxOf(0) + cxOf(1)) / 2, topY + bh + 16, C.red, narrow ? 10 : 11, 'center', true, MONO);
      }

      if (idx >= 1){
        const showFlip = idx >= 2 ? (idx > 2 ? 1 : ease(Math.min(1, u * 1.5))) : 0;
        const showKeep = idx > 1 ? 1 : ease(Math.min(1, u * 1.5));
        txt(g, '−6  (2\'s comp)', x0 - (narrow ? 0 : 12), botY - 12, C.red, narrow ? 10 : 11, narrow ? 'left' : 'right', false, MONO);
        for (let i = 0; i < 4; i++){
          const al = i >= 2 ? showKeep : showFlip;
          if (al <= 0.02) continue;
          const bx = x0 + i * (bw + gap), flipped = i < 2;
          g.save(); g.globalAlpha *= al;
          g.fillStyle = flipped ? 'rgba(231,119,111,.18)' : '#1D242D';
          g.strokeStyle = flipped ? C.red : C.ink; g.lineWidth = 2;
          g.fillRect(bx, botY, bw, bh); g.strokeRect(bx, botY, bw, bh);
          txt(g, OUT[i], cxOf(i), botY + bh * 0.66, flipped ? C.red : C.ink, narrow ? 20 : 24, 'center', true, MONO);
          if (idx >= 3) txt(g, W[i], cxOf(i), botY + bh + 18, i === 0 ? C.red : C.muted, narrow ? 11 : 12, 'center', i === 0, MONO);
          g.restore();
        }
      }
      if (idx >= 3){
        txt(g, '−8(1) + 4(0) + 2(1) + 1(0) = −6', w / 2, h - 18, C.ink, narrow ? 12 : 14, 'center', true, MONO);
      }
      g.globalAlpha = 1;
      frame(g, w, h, '2s complement', seg.i != null ? `0${seg.i + 1} / 04` : '', t / TOTAL, '');
      if (seg.i != null) keyCard(g, w, CAP[seg.i], 20, 44);
    };
  };

  /* ---------- twosCompSub (ICS Lecture 3): 5-bit A − B via A + 2's comp(B) ---------- */
  Lab.twosCompSub = function(el){
    const PRESETS = [
      { label: '5 − 3 (Slide 16)', a: 5, b: 3 },
      { label: '11 − 5 (Slide 17)', a: 11, b: 5 },
      { label: '5 − 9 (Slide 18)', a: 5, b: 9 },
      { label: '12 − 5 (Sheet 1)', a: 12, b: 5 }
    ];
    const q = shell(el, `<div class="choices">${PRESETS.map((p, i) => `<button class="ghost" type="button" data-p="${i}">${p.label}</button>`).join('')}</div>
      <canvas width="900" height="270" data-minh="230"></canvas>
      <div class="ctrls">${slider('a', 'A (decimal)', 0, 15, 1, 11)}${slider('b', 'B (decimal)', 0, 15, 1, 5)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sa = q('[data-k=a]'), sb = q('[data-k=b]');
    const toBin5 = n => (n & 31).toString(2).padStart(5, '0');
    el.querySelectorAll('[data-p]').forEach(btn => btn.onclick = () => {
      const p = PRESETS[+btn.dataset.p]; sa.value = p.a; sb.value = p.b; draw();
    });
    function draw(){
      const A = +sa.value, B = +sb.value;
      q('[data-o=a]').textContent = A; q('[data-o=b]').textContent = B;
      el.querySelectorAll('[data-p]').forEach(btn => {
        const p = PRESETS[+btn.dataset.p]; btn.classList.toggle('on', p.a === A && p.b === B);
      });
      const bA = toBin5(A), bB = toBin5(B), tcB = toBin5((32 - B) & 31);
      const sum = A + ((32 - B) & 31);
      const hasCarry = B === 0 ? true : sum >= 32;
      const res5 = toBin5(sum & 31);
      const diff = A - B;

      const [g, w, h] = fit(cv), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const step = narrow ? Math.min(28, (w - 130) / 5) : 44;
      const rightX = narrow ? w * 0.72 : w * 0.56;
      const xBit = col => rightX - col * step; // col 0 = LSB, col 5 = extra carry
      const y1 = 58, y2 = 104, yBar = 122, y3 = 160, yW = 192;

      txt(g, narrow ? 'A' : 'A =', xBit(5) - (narrow ? 16 : 24), y1, C.muted, narrow ? 11 : 14, 'right', false, MONO);
      txt(g, narrow ? '+2\'s' : '+ 2\'s(B) =', xBit(5) - (narrow ? 16 : 24), y2, C.muted, narrow ? 11 : 14, 'right', false, MONO);
      for (let i = 0; i < 5; i++){
        const col = 4 - i;
        txt(g, bA[i], xBit(col), y1, C.ink, narrow ? 18 : 24, 'center', true, MONO);
        txt(g, tcB[i], xBit(col), y2, C.ink, narrow ? 18 : 24, 'center', true, MONO);
      }
      g.strokeStyle = C.soft; g.lineWidth = 2;
      g.beginPath(); g.moveTo(xBit(5) - 14, yBar); g.lineTo(xBit(0) + 18, yBar); g.stroke();

      if (hasCarry && B !== 0){
        const cx = xBit(5);
        g.strokeStyle = C.red; g.lineWidth = 1.6;
        g.strokeRect(cx - 12, y3 - 20, 24, 26);
        txt(g, '1', cx, y3, C.red, narrow ? 18 : 24, 'center', true, MONO);
        g.beginPath(); g.moveTo(cx - 10, y3 + 5); g.lineTo(cx + 10, y3 - 18); g.stroke();
        txt(g, 'drop', cx, yW, C.red, 10, 'center', true, MONO);
      }
      const W = ['−16','8','4','2','1'];
      for (let i = 0; i < 5; i++){
        const col = 4 - i;
        txt(g, res5[i], xBit(col), y3, diff < 0 ? C.red : C.ink, narrow ? 18 : 24, 'center', true, MONO);
        txt(g, W[i], xBit(col), yW, i === 0 && diff < 0 ? C.red : C.muted, narrow ? 10 : 11, 'center', i === 0 && diff < 0, MONO);
      }
      const rx = rightX + (narrow ? 18 : 42);
      txt(g, `(${A})`, rx, y1, C.muted, narrow ? 10 : 13, 'left', false, MONO);
      txt(g, `(−${B})`, rx, y2, C.muted, narrow ? 10 : 13, 'left', false, MONO);
      txt(g, `=${diff}`, rx, y3, diff < 0 ? C.red : C.ink, narrow ? 12 : 16, 'left', true, MONO);
      txt(g, diff >= 0 ? 'extra carry → +ve' : 'no extra carry → −ve', w / 2, h - 18, diff < 0 ? C.red : C.ink, narrow ? 11 : 13, 'center', true, MONO);

      q('.readout').innerHTML = `<div><b>A (5-bit)</b>(${bA})<sub>2</sub> = ${A}</div>`
        + `<div><b>B (5-bit)</b>(${bB})<sub>2</sub> = ${B}</div>`
        + `<div><b>2's comp(B)</b>(${tcB})<sub>2</sub></div>`
        + `<div><b>extra carry?</b><span style="color:${diff < 0 ? C.red : C.ink}">${B === 0 ? 'B = 0 (trivial)' : hasCarry ? 'YES → discard 1' : 'NO → negative'}</span></div>`
        + `<div><b>result</b>(${res5})<sub>2</sub> = ${diff}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">${diff >= 0 ? 'POSITIVE RESULT' : 'NEGATIVE RESULT'}</span><div>${
        diff >= 0
          ? `Sum has an extra 6th carry bit: discard it and read (${res5})<sub>2</sub> = (${diff})<sub>10</sub>.`
          : `No extra carry bit (still 5 bits), so the answer is negative in 2's complement: (${res5})<sub>2</sub> = ${diff} using weights −16, 8, 4, 2, 1.`
      }</div>`;
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- flowchartTrace (ICS Lecture 4): Slide 35 temperature IF-ELSE IF ladder trace for temp = 20 ---------- */
  Anim.flowchartTrace = function(cv){
    const ROWS = [
      { cond: 'IF temp <= 0',   act: 'WRITE "Frozen"',  res: '20 <= 0  →  FALSE' },
      { cond: 'ELSE IF temp <= 12', act: 'WRITE "Cold"', res: '20 <= 12  →  FALSE' },
      { cond: 'ELSE IF temp <= 25', act: 'WRITE "Warm"', res: '20 <= 25  →  TRUE!' },
      { cond: 'ELSE IF temp <= 75', act: 'WRITE "Hot"',  res: 'SKIPPED (bypassed)' },
      { cond: 'ELSE',            act: 'WRITE "Burning"', res: 'SKIPPED (bypassed)' }
    ];
    const CAP = [
      'Input temp = 20 enters the top of the IF – ELSE IF ladder',
      'Check 1: temp <= 0 → 20 <= 0 is FALSE — fall down to the next branch',
      'Check 2: temp <= 12 → 20 <= 12 is FALSE — fall down to the next branch',
      'Check 3: temp <= 25 → 20 <= 25 is TRUE! Execute WRITE "Warm" and SKIP the rest of the ladder'
    ];
    const SEG = [
      { k:'s0', d:2.6, i:0 }, { k:'s1', d:3.4, i:1 }, { k:'s2', d:3.4, i:2 }, { k:'s3', d:4.6, i:3 }, { k:'fade', d:0.6 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const x0 = narrow ? 16 : 36, bw = narrow ? w * 0.50 : w * 0.36;
      const ax = x0 + bw + (narrow ? 14 : 28), aw = w - ax - (narrow ? 14 : 30);
      const topY = 58, rowH = (h - topY - 26) / 5;

      // Input pill
      txt(g, 'temp = 20', x0, 44, C.red, narrow ? 12 : 14, 'left', true, MONO);

      for (let i = 0; i < 5; i++){
        const ry = topY + i * rowH, bh = rowH - 8, cy = ry + bh / 2;
        const checked = (idx === 1 && i === 0) || (idx === 2 && i <= 1) || (idx >= 3 && i <= 2);
        const active = (idx === 1 && i === 0) || (idx === 2 && i === 1) || (idx >= 3 && i === 2);
        const matched = idx >= 3 && i === 2;
        const skipped = idx >= 3 && i > 2;

        g.save();
        if (skipped) g.globalAlpha *= 0.35;
        g.fillStyle = matched ? 'rgba(231,119,111,.18)' : active ? 'rgba(196,205,215,.10)' : '#1D242D';
        g.strokeStyle = matched ? C.red : active ? C.ink : '#455060';
        g.lineWidth = matched || active ? 2 : 1.2;
        g.fillRect(x0, ry, bw, bh); g.strokeRect(x0, ry, bw, bh);
        txt(g, ROWS[i].cond, x0 + 10, cy + 4, matched ? C.red : C.ink, narrow ? 10 : 12, 'left', matched || active, MONO);

        // Action box on the right
        g.fillStyle = matched ? 'rgba(231,119,111,.16)' : '#192028';
        g.strokeStyle = matched ? C.red : '#37414F';
        g.fillRect(ax, ry, aw, bh); g.strokeRect(ax, ry, aw, bh);
        const label = matched ? `${ROWS[i].act}  ✓` : skipped ? 'SKIP' : (checked ? 'FALSE ↓' : ROWS[i].act);
        txt(g, label, ax + aw / 2, cy + 4, matched ? C.red : (checked ? C.muted : '#788492'), narrow ? 10 : 12, 'center', matched, MONO);
        g.restore();

        // Down arrow when false
        if (i < 4 && ((idx === 1 && i === 0) || (idx === 2 && i <= 1) || (idx >= 3 && i < 2))){
          g.strokeStyle = C.ink; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(x0 + bw / 2, ry + bh); g.lineTo(x0 + bw / 2, ry + rowH); g.stroke();
        }
      }
      g.globalAlpha = 1;
      frame(g, w, h, 'if-else ladder', seg.i != null ? `0${seg.i + 1} / 04` : '', t / TOTAL, '');
      if (seg.i != null) keyCard(g, w, CAP[seg.i], 20, 44);
    };
  };

  /* ---------- loopTrace (ICS Lecture 5): Notes Slide 9 WHILE loop trace (sum 1..3) ---------- */
  Anim.loopTrace = function(cv){
    const ROWS = [
      ['Init', '1', '—', '0'],
      ['1st',  '1 → 2', '1 <= 3  ✓', '0 + 1 = 1'],
      ['2nd',  '2 → 3', '2 <= 3  ✓', '1 + 2 = 3'],
      ['3rd',  '3 → 4', '3 <= 3  ✓', '3 + 3 = 6'],
      ['Exit', '4',     '4 <= 3  ✗', 'PRINT 6']
    ];
    const CAP = [
      'Initialize before the loop: x = 1 and sum = 0 (runs only ONCE)',
      '1st iteration: 1 <= 3 is TRUE → sum = 0 + 1 = 1, then increment x to 2',
      '2nd iteration: 2 <= 3 is TRUE → sum = 1 + 2 = 3, then increment x to 3',
      '3rd iteration: 3 <= 3 is TRUE → sum = 3 + 3 = 6, then increment x to 4',
      '4th check: 4 <= 3 is FALSE → loop terminates and prints sum = 6'
    ];
    const SEG = [
      { k:'s0', d:2.8, i:0 }, { k:'s1', d:3.2, i:1 }, { k:'s2', d:3.2, i:2 }, { k:'s3', d:3.2, i:3 }, { k:'s4', d:4.0, i:4 }, { k:'fade', d:0.6 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const pad = narrow ? 14 : 32, topY = 58, rowH = (h - topY - 24) / 6;
      const cols = narrow ? [pad, pad + 50, pad + 115, pad + 215] : [pad, pad + 90, pad + 210, pad + 380];
      const hdrs = ['Step', 'x', 'x <= 3?', 'sum'];

      // Header row
      g.fillStyle = '#1D242D'; g.fillRect(pad - 4, topY, w - 2 * pad + 8, rowH - 4);
      hdrs.forEach((hd, j) => txt(g, hd, cols[j] + 4, topY + rowH * 0.62, C.muted, narrow ? 11 : 13, 'left', true, MONO));

      const maxRow = Math.min(idx, 4);
      for (let r = 0; r <= maxRow; r++){
        const ry = topY + (r + 1) * rowH, isCur = r === maxRow, isExit = r === 4;
        g.fillStyle = isExit ? 'rgba(231,119,111,.16)' : isCur ? 'rgba(196,205,215,.10)' : '#192028';
        g.strokeStyle = isExit ? C.red : isCur ? C.ink : '#2E3743';
        g.lineWidth = isCur ? 1.8 : 1;
        g.fillRect(pad - 4, ry, w - 2 * pad + 8, rowH - 5);
        g.strokeRect(pad - 4, ry, w - 2 * pad + 8, rowH - 5);
        ROWS[r].forEach((cell, j) => {
          const col = isExit && j >= 2 ? C.red : isCur ? C.ink : '#A4B0BE';
          txt(g, cell, cols[j] + 4, ry + rowH * 0.62, col, narrow ? 10 : 13, 'left', isCur || (isExit && j >= 2), MONO);
        });
      }
      g.globalAlpha = 1;
      frame(g, w, h, 'while trace', seg.i != null ? `0${seg.i + 1} / 05` : '', t / TOTAL, '');
      if (seg.i != null) keyCard(g, w, CAP[seg.i], 20, 44);
    };
  };

  /* ---------- loopStepper (ICS Lecture 5): Interactive trace of WHILE, Odd Product, and WHILE vs DO-WHILE ---------- */
  Lab.loopStepper = function(el){
    const MODES = [
      { id: 'sum', label: 'Sum 1..N (WHILE)' },
      { id: 'odd', label: 'Odd product 1..N (Sheet 2 Q7)' },
      { id: 'dowhile', label: 'WHILE vs DO-WHILE (x = 0)' }
    ];
    let mode = 0;
    const q = shell(el, `<div class="choices">${MODES.map((m, i) => `<button class="ghost" type="button" data-m="${i}">${m.label}</button>`).join('')}</div>
      <canvas width="900" height="250" data-minh="220"></canvas>
      <div class="ctrls">${slider('n', 'N (upper limit)', 1, 9, 1, 4)}</div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    const cv = q('canvas'), sn = q('[data-k=n]');
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
      mode = +b.dataset.m;
      if (mode === 1){ sn.min = 1; sn.max = 11; sn.step = 2; sn.value = 7; }
      else if (mode === 0){ sn.min = 1; sn.max = 8; sn.step = 1; sn.value = 4; }
      else { sn.min = 0; sn.max = 3; sn.step = 1; sn.value = 0; }
      draw();
    });
    function draw(){
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', +b.dataset.m === mode));
      const N = +sn.value; q('[data-o=n]').textContent = mode === 2 ? `x = ${N}` : N;
      const [g, w, h] = fit(cv), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);

      if (mode === 0){
        const items = []; let s = 0;
        for (let i = 1; i <= N; i++){ s += i; items.push([i, s]); }
        const bw = Math.min(narrow ? 38 : 74, (w - 40) / Math.max(N, 1) - 8);
        const startX = (w - (N * (bw + 8) - 8)) / 2;
        txt(g, `WHILE x <= ${N}:  sum = sum + x;  x = x + 1`, w / 2, 30, C.muted, narrow ? 11 : 13, 'center', false, MONO);
        items.forEach(([x, sum], i) => {
          const bx = startX + i * (bw + 8);
          g.fillStyle = i === N - 1 ? 'rgba(231,119,111,.16)' : '#1D242D';
          g.strokeStyle = i === N - 1 ? C.red : '#455060'; g.lineWidth = 1.6;
          g.fillRect(bx, 62, bw, 96); g.strokeRect(bx, 62, bw, 96);
          txt(g, `x=${x}`, bx + bw / 2, 92, C.muted, narrow ? 10 : 12, 'center', false, MONO);
          txt(g, `${sum}`, bx + bw / 2, 134, i === N - 1 ? C.red : C.ink, narrow ? 15 : 19, 'center', true, MONO);
        });
        txt(g, `Exit when x = ${N + 1} (${N + 1} <= ${N} is FALSE) → PRINT ${s}`, w / 2, h - 22, C.ink, narrow ? 11 : 13, 'center', true, MONO);
        q('.readout').innerHTML = `<div><b>iterations</b>${N}</div><div><b>condition checks</b>${N + 1} (${N} true, 1 false)</div><div><b>final x</b>${N + 1}</div><div><b>final sum</b><span style="color:${C.red}">${s}</span></div>`;
        q('[data-verdict]').innerHTML = `<span class="tag">COUNTER-CONTROLLED</span><div>A counter-controlled WHILE loop runs <b>${N}</b> iterations and checks its condition <b>${N + 1}</b> times (the last check is FALSE and exits).</div>`;
      } else if (mode === 1){
        const items = []; let prod = 1;
        for (let c = 1; c <= N; c += 2){ prod *= c; items.push([c, prod]); }
        const k = items.length, bw = Math.min(narrow ? 48 : 88, (w - 40) / k - 8);
        const startX = (w - (k * (bw + 8) - 8)) / 2;
        txt(g, narrow ? `prod = 1;  odd c = 1..${N} (+2)` : `product = 1;  WHILE counter <= ${N}:  product *= counter;  counter += 2`, w / 2, 30, C.muted, narrow ? 10 : 13, 'center', false, MONO);
        items.forEach(([c, pr], i) => {
          const bx = startX + i * (bw + 8);
          g.fillStyle = i === k - 1 ? 'rgba(231,119,111,.16)' : '#1D242D';
          g.strokeStyle = i === k - 1 ? C.red : '#455060'; g.lineWidth = 1.6;
          g.fillRect(bx, 62, bw, 96); g.strokeRect(bx, 62, bw, 96);
          txt(g, `c=${c}`, bx + bw / 2, 92, C.muted, narrow ? 10 : 12, 'center', false, MONO);
          txt(g, `${pr}`, bx + bw / 2, 134, i === k - 1 ? C.red : C.ink, narrow ? 12 : 16, 'center', true, MONO);
        });
        txt(g, `Stops when counter = ${N + 2} → PRINT ${prod}`, w / 2, h - 22, C.ink, narrow ? 11 : 13, 'center', true, MONO);
        q('.readout').innerHTML = `<div><b>odd numbers</b>${items.map(x => x[0]).join(' × ')}</div><div><b>iterations</b>${k}</div><div><b>final product</b><span style="color:${C.red}">${prod}</span></div>`;
        q('[data-verdict]').innerHTML = `<span class="tag">ACCUMULATOR = 1</span><div>For multiplication (Sheet 2 Q7), always initialize <code>product = 1</code> (never 0, or the product stays 0 forever!).</div>`;
      } else {
        const wRuns = N > 0 ? N : 0, dRuns = N > 0 ? N : 1;
        const bw = (w - (narrow ? 32 : 60)) / 2, padX = narrow ? 10 : 20, gapX = narrow ? 12 : 20;
        // Left: WHILE
        g.fillStyle = '#1D242D'; g.strokeStyle = '#455060'; g.lineWidth = 1.6;
        g.fillRect(padX, 52, bw, 130); g.strokeRect(padX, 52, bw, 130);
        txt(g, 'WHILE (x > 0)', padX + bw / 2, 80, C.ink, narrow ? 11 : 15, 'center', true, MONO);
        txt(g, narrow ? 'Test first' : 'Test FIRST, then body', padX + bw / 2, 108, C.muted, narrow ? 10 : 12, 'center', false, MONO);
        txt(g, `${narrow ? 'Runs' : 'Body runs'}: ${wRuns}`, padX + bw / 2, 150, wRuns === 0 ? C.red : C.ink, narrow ? 12 : 16, 'center', true, MONO);
        // Right: DO-WHILE
        const rx = padX + bw + gapX;
        g.fillStyle = 'rgba(231,119,111,.12)'; g.strokeStyle = C.red; g.lineWidth = 1.8;
        g.fillRect(rx, 52, bw, 130); g.strokeRect(rx, 52, bw, 130);
        txt(g, narrow ? 'DO-WHILE (x>0)' : 'DO ... WHILE (x > 0)', rx + bw / 2, 80, C.red, narrow ? 11 : 15, 'center', true, MONO);
        txt(g, narrow ? 'Body first' : 'Body FIRST, then test', rx + bw / 2, 108, C.muted, narrow ? 10 : 12, 'center', false, MONO);
        txt(g, `${narrow ? 'Runs' : 'Body runs'}: ${dRuns}`, rx + bw / 2, 150, C.red, narrow ? 12 : 16, 'center', true, MONO);
        q('.readout').innerHTML = `<div><b>initial x</b>${N}</div><div><b>WHILE runs</b>${wRuns}</div><div><b>DO-WHILE runs</b><span style="color:${C.red}">${dRuns}</span></div>`;
        q('[data-verdict]').innerHTML = `<span class="tag">PRE-TEST VS POST-TEST</span><div>${
          N === 0
            ? 'When <code>x = 0</code> (condition immediately FALSE), <b>WHILE runs 0 times</b>, while <b>DO-WHILE still runs ONCE</b>!'
            : `When <code>x = ${N} &gt; 0</code>, both loops execute ${N} times (decrementing x each pass). Set the slider to 0 to see the key difference!`
        }</div>`;
      }
    }
    el.addEventListener('input', draw); addEventListener('resize', draw); draw();
  };

  /* ---------- cppBuild (ICS Lecture 6): Slides 6–7 C++ build pipeline (.cpp → .obj → .exe → RAM/CPU) ---------- */
  Anim.cppBuild = function(cv){
    const BOXES = [
      { top: '1. Edit', sub: 'main.cpp', note: 'Source code' },
      { top: '2. Compile', sub: 'main.obj', note: 'Object code' },
      { top: '3. Link', sub: 'app.exe', note: '+ Libraries' },
      { top: '4. Run', sub: 'RAM → CPU', note: 'main() runs' }
    ];
    const CAP = [
      '1. Edit: programmer writes high-level source code (.cpp); comments are ignored',
      '2. Preprocess & Compile: #include loads headers, compiler checks syntax and produces machine-code (.obj)',
      '3. Link: linker combines your (.obj) with pre-existing library code (iostream) to create an executable (.exe)',
      '4. Load & Execute: loader copies (.exe) into RAM and the CPU runs instructions starting at main()'
    ];
    const SEG = [
      { k:'s0', d:3.2, i:0 }, { k:'s1', d:3.6, i:1 }, { k:'s2', d:3.6, i:2 }, { k:'s3', d:4.0, i:3 }, { k:'fade', d:0.6 }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg, u] = findSeg(SEG, t), idx = SEG.indexOf(seg), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      g.globalAlpha = seg.k === 'fade' ? 1 - u : 1;

      const cur = Math.min(idx, 3);
      if (narrow){
        // 2x2 grid on narrow phones so text never clips
        const bw = (w - 42) / 2, bh = 74, gx = 14, gy = 22, x0 = 14, y0 = 64;
        BOXES.forEach((b, i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const bx = x0 + col * (bw + gx), by = y0 + row * (bh + gy);
          const on = i <= cur, act = i === cur;
          g.fillStyle = act ? 'rgba(231,119,111,.16)' : on ? '#1D242D' : '#181E26';
          g.strokeStyle = act ? C.red : on ? C.ink : '#37414F';
          g.lineWidth = act ? 2 : 1.2;
          g.fillRect(bx, by, bw, bh); g.strokeRect(bx, by, bw, bh);
          txt(g, b.top, bx + bw / 2, by + 22, act ? C.red : C.muted, 11, 'center', true, MONO);
          txt(g, b.sub, bx + bw / 2, by + 44, act ? C.red : C.ink, 13, 'center', true, MONO);
          txt(g, b.note, bx + bw / 2, by + 62, C.muted, 10, 'center', false, MONO);
        });
      } else {
        const gap = 28, pad = 34, bw = (w - 2 * pad - 3 * gap) / 4, bh = 104, by = h * 0.36;
        BOXES.forEach((b, i) => {
          const bx = pad + i * (bw + gap), on = i <= cur, act = i === cur;
          if (i > 0){
            g.strokeStyle = on ? C.ink : '#37414F'; g.lineWidth = 2;
            g.beginPath(); g.moveTo(bx - gap + 4, by + bh / 2); g.lineTo(bx - 6, by + bh / 2); g.stroke();
            g.fillStyle = on ? C.ink : '#37414F';
            g.beginPath(); g.moveTo(bx - 4, by + bh / 2); g.lineTo(bx - 12, by + bh / 2 - 5); g.lineTo(bx - 12, by + bh / 2 + 5); g.closePath(); g.fill();
          }
          g.fillStyle = act ? 'rgba(231,119,111,.16)' : on ? '#1D242D' : '#181E26';
          g.strokeStyle = act ? C.red : on ? C.ink : '#37414F';
          g.lineWidth = act ? 2.2 : 1.3;
          g.fillRect(bx, by, bw, bh); g.strokeRect(bx, by, bw, bh);
          txt(g, b.top, bx + bw / 2, by + 26, act ? C.red : C.muted, 12, 'center', true, MONO);
          txt(g, b.sub, bx + bw / 2, by + 58, act ? C.red : C.ink, 16, 'center', true, MONO);
          txt(g, b.note, bx + bw / 2, by + 84, C.muted, 11, 'center', false, MONO);
        });
      }
      g.globalAlpha = 1;
      frame(g, w, h, 'c++ build flow', seg.i != null ? `0${seg.i + 1} / 04` : '', t / TOTAL, '');
      if (seg.i != null) keyCard(g, w, CAP[seg.i], 20, 44);
    };
  };

  /* ---------- switchFall (ICS Lecture 7): the same switch with and without break (slide 42) ---------- */
  Anim.switchFall = function(cv){
    const ROWS = [ ["case 'A':", 'Excellent'], ["case 'B':", 'Very Good'], ["case 'C':", 'Good'], ['default:', 'Invalid Grade'] ];
    const SEG = [
      { d:2.6, row:-1, br:true,  out:0, cap:"grade is 'B'. switch looks for the matching case." },
      { d:2.8, row:1,  br:true,  out:1, cap:"case 'B' matches: print Very Good." },
      { d:3.2, row:1,  br:true,  out:1, stop:true, cap:'break: leave the switch. Only one message.' },
      { d:2.8, row:-1, br:false, out:0, cap:'Now remove break from case A and case B. Same input.' },
      { d:2.6, row:1,  br:false, out:1, cap:"case 'B' matches: print Very Good." },
      { d:3.2, row:2,  br:false, out:2, cap:'No break, so it falls into case C without checking it: print Good.' },
      { d:3.4, row:2,  br:false, out:2, stop:true, cap:'This break ends it. Two messages from one input.' }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg] = findSeg(SEG, t), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const pad = narrow ? 14 : 32, lw = narrow ? w - 2*pad : w * 0.62, topY = 40, rowH = narrow ? 42 : (h - topY - 30) / 4;
      ROWS.forEach((r, i) => {
        const y = topY + i*rowH, bh = rowH - 8, cy = y + bh/2 + 4, act = i === seg.row;
        const hasBreak = i === 2 || (i < 2 && seg.br);
        g.fillStyle = act ? 'rgba(231,119,111,.16)' : '#1D242D'; g.strokeStyle = act ? C.red : '#455060'; g.lineWidth = act ? 2 : 1.2;
        g.fillRect(pad, y, lw, bh); g.strokeRect(pad, y, lw, bh);
        txt(g, r[0], pad + 8, cy, act ? C.red : C.ink, narrow ? 11 : 13, 'left', act, MONO);
        txt(g, 'print ' + r[1], pad + (narrow ? 82 : 116), cy, act ? C.ink : C.muted, narrow ? 10 : 12, 'left', false, MONO);
        if (i < 3){
          const bx = pad + lw - 8;
          txt(g, hasBreak ? 'break;' : 'removed', bx, cy, hasBreak ? (act && seg.stop ? C.red : C.ink) : C.muted, narrow ? 10 : 12, 'right', hasBreak && act, MONO);
        }
      });
      // output panel
      const ox = narrow ? pad : pad + lw + 18, oy = narrow ? topY + 4*rowH + 6 : topY, ow = narrow ? w - 2*pad : w - ox - pad, oh = narrow ? 66 : 4*rowH - 8;
      g.fillStyle = '#192028'; g.strokeStyle = '#37414F'; g.lineWidth = 1.2; g.fillRect(ox, oy, ow, oh); g.strokeRect(ox, oy, ow, oh);
      txt(g, 'output', ox + 10, oy + 18, C.muted, 11, 'left', true, MONO);
      const lines = ['Very Good', 'Good'].slice(0, seg.out);
      lines.forEach((l, k) => txt(g, l, ox + 10, oy + (narrow ? 36 : 46) + k*(narrow ? 18 : 24), C.ink, narrow ? 12 : 14, 'left', true, MONO));
      frame(g, w, h, seg.br ? 'with break' : 'without break', '', t / TOTAL, '');
      keyCard(g, w, seg.cap, 20, 44);
    };
  };

  /* ---------- ifLadder (ICS Lecture 7): BMI as an else-if ladder vs separate ifs (slide 34 notes) ---------- */
  Lab.ifLadder = function(el){
    const N = ['Underweight', 'Normal', 'Overweight', 'Seriously Overweight'];
    const MODES = [
      { label:'else if ladder', code:['if (bmi < 18.5)', 'else if (bmi < 25)', 'else if (bmi < 30)', 'else'], test:[v => v < 18.5, v => v < 25, v => v < 30, () => true], ladder:true },
      { label:'separate ifs, short conditions', code:['if (bmi < 18.5)', 'if (bmi < 25)', 'if (bmi < 30)', 'if (bmi >= 30)'], test:[v => v < 18.5, v => v < 25, v => v < 30, v => v >= 30] },
      { label:'separate ifs, full ranges', code:['if (bmi < 18.5)', 'if (bmi >= 18.5 && bmi < 25)', 'if (bmi >= 25 && bmi < 30)', 'if (bmi >= 30)'], test:[v => v < 18.5, v => v >= 18.5 && v < 25, v => v >= 25 && v < 30, v => v >= 30] }
    ];
    let mode = 0;
    const q = shell(el, `<div class="choices">${MODES.map((m,i) => `<button class="ghost" type="button" data-m="${i}">${m.label}</button>`).join('')}</div>
      <div class="ctrls">${slider('bmi', 'bmi', 14, 36, 0.5, 17)}</div>
      <div data-rows style="display:grid;gap:6px;margin-top:10px;font-family:var(--mono);font-size:13px"></div>
      <div class="readout"></div><div class="anim-cap on lab-cap" data-verdict></div>`);
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = +b.dataset.m; draw(); });
    function draw(){
      const M = MODES[mode], v = +q('[data-k=bmi]').value; q('[data-o=bmi]').textContent = v;
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', +b.dataset.m === mode));
      let done = false; const out = [];
      q('[data-rows]').innerHTML = M.code.map((c, i) => {
        const skip = M.ladder && done, ok = !skip && M.test[i](v);
        if (ok){ out.push(N[i]); done = true; }
        const st = skip ? 'skipped' : ok ? 'true: prints' : 'false';
        return `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:7px 10px;border:1px solid ${ok ? 'var(--red)' : 'var(--rule)'};opacity:${skip ? .45 : 1}"><span>${c.replace(/</g,'&lt;')} "${N[i]}"</span><span style="color:${ok ? 'var(--red)' : 'var(--muted)'}">${st}</span></div>`;
      }).join('');
      q('.readout').innerHTML = `<div><b>printed</b>${out.join(', ')}</div><div><b>messages</b>${out.length}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">${out.length === 1 ? 'ONE ANSWER' : 'TOO MANY'}</span><div>${
        out.length > 1 ? 'Every if is checked on its own, so a short condition lets several messages print.'
        : M.ladder ? 'The first true line wins; everything under it is skipped.'
        : mode === 2 ? 'Full ranges: only one condition can be true.'
        : 'Only one is true for this value. Try a BMI below 30.'}</div>`;
    }
    el.addEventListener('input', draw); draw();
  };

  /* ---------- prePost (ICS Lecture 8): A = ++B against A = B++ (slide 4) ---------- */
  Anim.prePost = function(cv){
    const SEG = [
      { d:2.4, p:0, a:null, b:3, cap:"Start: B = 3. First line: A = ++B;" },
      { d:2.4, p:0, a:null, b:4, hot:"b", cap:"++B: add 1 first. B is now 4." },
      { d:3.0, p:0, a:4, b:4, hot:"a", cap:"Then copy B into A. A = 4, B = 4." },
      { d:2.4, p:1, a:null, b:3, cap:"Start again: B = 3. Now: A = B++;" },
      { d:2.6, p:1, a:3, b:3, hot:"a", cap:"B++: copy the old value first. A gets 3." },
      { d:3.4, p:1, a:3, b:4, hot:"b", cap:"Then add 1 to B. A = 3, B = 4." }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg] = findSeg(SEG, t), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const pad = narrow ? 14 : 32, top = 36, gap = 14;
      const pw = narrow ? w - 2*pad : (w - 2*pad - gap) / 2, ph = narrow ? (h - top - 16 - gap) / 2 : h - top - 20;
      [['A = ++B;', 'add, then copy'], ['A = B++;', 'copy, then add']].forEach((r, i) => {
        const x = narrow ? pad : pad + i*(pw + gap), y = narrow ? top + i*(ph + gap) : top, act = seg.p === i;
        const done = seg.p > i, a = act ? seg.a : done ? 4 : null, b = act ? seg.b : done ? 4 : 3;
        g.globalAlpha = act ? 1 : .45;
        g.fillStyle = '#192028'; g.fillRect(x, y, pw, ph); g.strokeStyle = act ? '#5A6778' : '#37414F'; g.lineWidth = 1.2; g.strokeRect(x, y, pw, ph);
        txt(g, r[0], x + pw/2, y + 24, C.ink, narrow ? 16 : 20, 'center', true, MONO);
        txt(g, r[1], x + pw/2, y + 42, C.muted, 12, 'center', false, SANS);
        const bw = Math.min(96, pw*.3), bh = Math.max(34, Math.min(96, ph - 82)), by = y + 50 + (ph - 50 - bh - 22)/2;
        [['B', b, x + pw*.28, 'b'], ['A', a, x + pw*.72, 'a']].forEach(([nm, v, cx, id]) => {
          const hot = act && seg.hot === id;
          box(g, cx - bw/2, by, bw, bh, '', hot, C.red);
          txt(g, v == null ? '?' : String(v), cx, by + bh/2 + 9, hot ? C.red : C.ink, narrow ? 24 : 32, 'center', true, MONO);
          txt(g, nm, cx, by + bh + 17, C.muted, 13, 'center', true, MONO);
        });
        g.globalAlpha = 1;
      });
      frame(g, w, h, 'prefix or suffix', '', t / TOTAL, '');
      keyCard(g, w, seg.cap, 20, 44);
    };
  };

  /* ---------- leapYear (ICS Lecture 8): each part of the leap-year condition (slide 14) ---------- */
  Lab.leapYear = function(el){
    const q = shell(el, `<div class="choices">${[2024, 2023, 1900, 2000].map(y => `<button class="ghost" type="button" data-y="${y}">${y}</button>`).join('')}</div>
      <div class="ctrls">${slider('yr', 'year', 1890, 2030, 1, 2024)}</div>
      <div data-rows style="display:grid;gap:6px;margin-top:10px;font-family:var(--mono);font-size:13px"></div>
      <div class="anim-cap on lab-cap" data-verdict></div>`);
    el.querySelectorAll('[data-y]').forEach(b => b.onclick = () => { q('[data-k=yr]').value = b.dataset.y; draw(); });
    function draw(){
      const y = +q('[data-k=yr]').value; q('[data-o=yr]').textContent = y;
      el.querySelectorAll('[data-y]').forEach(b => b.classList.toggle('on', +b.dataset.y === y));
      const a = y % 4 === 0, b = y % 100 !== 0, c = y % 400 === 0, leap = (a && b) || c;
      q('[data-rows]').innerHTML = [['year%4 == 0', a], ['year%100 != 0', b], ['both (&amp;&amp;)', a && b], ['year%400 == 0', c], ['whole condition (||)', leap]].map(([s, v]) =>
        `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:7px 10px;border:1px solid ${v ? 'var(--red)' : 'var(--rule)'}"><span>${s}</span><span style="color:${v ? 'var(--red)' : 'var(--muted)'}">${v}</span></div>`).join('');
      q('[data-verdict]').innerHTML = `<span class="tag">${leap ? 'LEAP YEAR' : 'NOT LEAP'}</span><div>${
        c ? y + ' divides by 400, so || makes the condition true.'
        : leap ? y + ' divides by 4 and not by 100.'
        : a ? y + ' divides by 100 but not by 400.'
        : y + ' does not divide by 4.'}</div>`;
    }
    el.addEventListener('input', draw); draw();
  };

  /* ---------- forCycle (ICS Lecture 9): init → test → body → update in a for loop (slide 22) ---------- */
  Anim.forCycle = function(cv){
    const SEG = [
      { d:3.0, at:0, i:3, out:'', cap:'Initialization runs only once: i = 3.' },
      { d:2.4, at:1, i:3, out:'', cap:'Test: 3 > 0 is true, so the body runs.' },
      { d:2.2, at:2, i:3, out:'3', cap:'Body: print 3.' },
      { d:2.4, at:3, i:2, out:'3', cap:'Update: i-- makes i = 2. Then test again.' },
      { d:2.0, at:1, i:2, out:'3', cap:'Test: 2 > 0 is true.' },
      { d:2.0, at:2, i:2, out:'3  2', cap:'Body: print 2.' },
      { d:2.0, at:3, i:1, out:'3  2', cap:'Update: i = 1.' },
      { d:1.8, at:1, i:1, out:'3  2', cap:'Test: 1 > 0 is true.' },
      { d:1.8, at:2, i:1, out:'3  2  1', cap:'Body: print 1.' },
      { d:2.0, at:3, i:0, out:'3  2  1', cap:'Update: i = 0.' },
      { d:3.4, at:1, i:0, out:'3  2  1', no:true, cap:'Test: 0 > 0 is false. The loop stops here.' },
      { d:3.4, at:4, i:0, out:'3  2  1  FIRE!!', cap:'After the loop, FIRE!! prints once.' }
    ];
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg] = findSeg(SEG, t), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const pad = narrow ? 18 : 60, gx = narrow ? 34 : 90, gy = 34, top = 40, outH = 56;
      const bw = (w - 2*pad - gx) / 2, bh = Math.max(48, (h - top - outH - gy - 34) / 2);
      const P = [[pad, top], [pad + bw + gx, top], [pad + bw + gx, top + bh + gy], [pad, top + bh + gy]];
      const L = [['1 · initialization', 'int i = 3'], ['2 · condition', 'i > 0 ?'], ['3 · body', 'cout << i'], ['4 · update', 'i--']];
      const line = (a, b, c, d, on) => arrow(g, a, b, c, d, on ? C.red : '#455060', on ? 2.4 : 1.6);
      line(P[0][0] + bw + 4, top + bh/2, P[1][0] - 4, top + bh/2, seg.at === 1 && seg.i === 3);
      line(P[1][0] + bw/2, top + bh + 3, P[1][0] + bw/2, P[2][1] - 3, seg.at === 2);
      line(P[2][0] - 4, P[2][1] + bh/2, P[3][0] + bw + 4, P[2][1] + bh/2, seg.at === 3);
      line(P[3][0] + bw*.8, P[3][1] - 3, P[1][0] + 6, top + bh + 3, seg.at === 1 && seg.i < 3);
      L.forEach((l, k) => {
        const [x, y] = P[k], on = seg.at === k;
        box(g, x, y, bw, bh, '', on, C.red);
        txt(g, l[0], x + bw/2, y + 17, C.muted, narrow ? 10 : 11, 'center', false, MONO);
        txt(g, l[1], x + bw/2, y + bh/2 + 12, on ? C.red : C.ink, narrow ? 14 : 18, 'center', true, MONO);
      });
      const oy = P[2][1] + bh + 12;
      g.fillStyle = '#192028'; g.fillRect(pad, oy, w - 2*pad, outH - 8); g.strokeStyle = seg.at === 4 ? C.red : '#37414F'; g.lineWidth = 1.2; g.strokeRect(pad, oy, w - 2*pad, outH - 8);
      txt(g, 'i = ' + seg.i, w - pad - 10, oy + 30, seg.no ? C.red : C.ink, narrow ? 14 : 17, 'right', true, MONO);
      txt(g, 'output', pad + 10, oy + 15, C.muted, 10, 'left', true, MONO);
      txt(g, seg.out, pad + 10, oy + 37, C.ink, narrow ? 13 : 16, 'left', true, MONO);
      frame(g, w, h, 'for loop', '', t / TOTAL, '');
      keyCard(g, w, seg.cap, 20, 44);
    };
  };

  /* ---------- loopCompare (ICS Lecture 9): step through while and do-while with any start value (slides 4–5, 14–15) ---------- */
  Lab.loopCompare = function(el){
    const q = shell(el, `<div class="choices"><button class="ghost" type="button" data-m="while">while</button><button class="ghost" type="button" data-m="do">do … while</button></div>
      <div class="ctrls">${slider('s', 'start value of number', 1, 12, 1, 3)}</div>
      <div class="choices"><button class="ghost" type="button" data-step>Step ▸</button><button class="ghost" type="button" data-all>Run to end</button><button class="ghost" type="button" data-reset>Restart</button></div>
      <pre style="margin:8px 0;overflow-x:auto" data-code></pre>
      <div class="readout"></div>
      <div class="anim-cap on lab-cap" data-verdict></div>`);
    let mode = 'while', k = 0, states = [];
    function build(){
      const s = +q('[data-k=s]').value; let n = s; const out = []; let runs = 0; states = [];
      const push = (line, note) => states.push({ line, n, out: out.slice(), runs, note });
      push(0, `number starts at ${s}.`);
      const test = line => { const ok = n <= 5; push(line, `Test: ${n} <= 5 is ${ok}.`); return ok; };
      const body = () => { runs++; out.push(n); push(2, `Body: print ${n}.`); n++; push(3, `++number makes it ${n}.`); };
      if (mode === 'while'){ while (test(1)) body(); }
      else { do { push(1, 'do: go into the body without testing.'); body(); } while (test(4)); }
      out.push('Done'); push(5, `Loop over. Print Done. The body ran ${runs} time${runs === 1 ? '' : 's'}.`);
    }
    function show(){
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const s = +q('[data-k=s]').value, st = states[k]; q('[data-o=s]').textContent = s;
      const code = mode === 'while'
        ? [`int number = ${s};`, 'while (number <= 5) {', '   cout << number << endl;', '   ++number;', '}', 'cout << "Done \\n";']
        : [`int number = ${s};`, 'do {', '   cout << number << endl;', '   ++number;', '} while (number <= 5);', 'cout << "Done \\n";'];
      q('[data-code]').innerHTML = code.map((c, i) => `<span style="display:block;padding:0 6px;${i === st.line ? 'background:var(--redfill);color:var(--ink)' : ''}">${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join('');
      q('.readout').innerHTML = `<div><b>number</b>${st.n}</div><div><b>body runs</b>${st.runs}</div><div><b>output</b>${st.out.join(' ') || '—'}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">STEP ${k + 1} / ${states.length}</span><div>${st.note.replace(/<=/g, '&lt;=')}</div>`;
      q('[data-step]').disabled = k === states.length - 1;
    }
    const restart = () => { k = 0; build(); show(); };
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; restart(); });
    q('[data-step]').onclick = () => { if (k < states.length - 1) k++; show(); };
    q('[data-all]').onclick = () => { k = states.length - 1; show(); };
    q('[data-reset]').onclick = restart;
    q('[data-k=s]').addEventListener('input', restart);
    restart();
  };

  /* ---------- nestedLoop (ICS Lecture 10): outer i, inner j — the loops of slide 28 ---------- */
  Anim.nestedLoop = function(cv){
    const SEG = [{ d:2.6, i:0, j:-1, n:0, cap:'The outer loop starts: i = 0.' }];
    let n = 0;
    for (let i = 0; i < 3; i++){
      for (let j = 0; j < 2; j++){ n++; SEG.push({ d:1.6, i, j, n, cap:'i stays ' + i + ', j = ' + j + ': print Hello.' }); }
      SEG.push({ d:2.6, i, j:2, n, no:true, cap:'j < 2 is false. The inner loop ends, so i goes up.' });
    }
    SEG.push({ d:3.4, i:3, j:-1, n, no:true, cap:'i < 3 is false. Done: 3 × 2 = 6 lines.' });
    const TOTAL = SEG.reduce((s, x) => s + x.d, 0);
    return function draw(T){
      const [g, w, h] = fit(cv), t = T % TOTAL, [seg] = findSeg(SEG, t), narrow = w < 560;
      g.fillStyle = C.bg2; g.fillRect(0, 0, w, h);
      const left = narrow ? 70 : 150, right = narrow ? 18 : 90, top = 74, foot = 66, gap = 10;
      const cw = (w - left - right - gap) / 2, ch = (h - top - foot - 2*gap) / 3;
      ['j = 0', 'j = 1'].forEach((l, j) => txt(g, l, left + j*(cw + gap) + cw/2, top - 10, seg.j === j ? C.red : C.muted, 13, 'center', seg.j === j, MONO));
      for (let i = 0; i < 3; i++){
        const y = top + i*(ch + gap);
        txt(g, 'i = ' + i, left - 14, y + ch/2 + 5, seg.i === i ? C.red : C.muted, narrow ? 13 : 15, 'right', seg.i === i, MONO);
        for (let j = 0; j < 2; j++){
          const x = left + j*(cw + gap), done = i*2 + j < seg.n, on = seg.i === i && seg.j === j;
          box(g, x, y, cw, ch, '', on, C.red);
          txt(g, done ? 'Hello' : '·', x + cw/2, y + ch/2 + 5, on ? C.ink : done ? '#C5CED8' : C.muted, narrow ? 14 : 16, 'center', on, MONO);
        }
      }
      const y = h - foot + 26;
      txt(g, 'lines printed: ' + seg.n, left, y, C.ink, narrow ? 13 : 15, 'left', true, MONO);
      if (seg.no) txt(g, seg.i > 2 ? 'i = 3' : 'j = 2', w - right, y, C.red, narrow ? 13 : 15, 'right', true, MONO);
      frame(g, w, h, 'nested for', '', t / TOTAL, '');
      keyCard(g, w, seg.cap, 20, 44);
    };
  };

  /* ---------- jumpCompare (ICS Lecture 10): step a for loop with break or with continue (slides 7, 11) ---------- */
  Lab.jumpCompare = function(el){
    const q = shell(el, `<div class="choices"><button class="ghost" type="button" data-m="break">break</button><button class="ghost" type="button" data-m="continue">continue</button></div>
      <div class="ctrls">${slider('k', 'jump when counter ==', 2, 7, 1, 5)}</div>
      <div class="choices"><button class="ghost" type="button" data-step>Step ▸</button><button class="ghost" type="button" data-all>Run to end</button><button class="ghost" type="button" data-reset>Restart</button></div>
      <pre style="margin:8px 0;overflow-x:auto" data-code></pre>
      <div class="readout"></div>
      <div class="anim-cap on lab-cap" data-verdict></div>`);
    let mode = 'break', p = 0, states = [];
    function build(){
      const k = +q('[data-k=k]').value, out = []; let c = 1; states = [];
      const push = (line, note) => states.push({ line, c, out: out.slice(), note });
      push(0, 'Initialization: counter = 1.');
      for (;;){
        const ok = c <= 8; push(0, `Test: ${c} <= 8 is ${ok}.`); if (!ok) break;
        const hit = c === k; push(2, `${c} == ${k} is ${hit}.`);
        if (hit){
          push(2, mode === 'break' ? 'break: leave the loop now.' : 'continue: skip the print, go to counter++.');
          if (mode === 'break') break;
        } else { out.push(c); push(3, `Print ${c}.`); }
        c++; push(0, `Update: counter = ${c}.`);
      }
      push(5, 'The loop is over.');
    }
    function show(){
      el.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const k = +q('[data-k=k]').value, st = states[p]; q('[data-o=k]').textContent = k;
      const code = ['for (int counter = 1; counter <= 8; counter++)', '{', `   if (counter == ${k}) ${mode};`, '   cout << counter << endl;', '}', '// after the loop'];
      q('[data-code]').innerHTML = code.map((c, i) => `<span style="display:block;padding:0 6px;white-space:pre-wrap;${i === st.line ? 'background:var(--redfill);color:var(--ink)' : ''}">${c.replace(/</g, '&lt;')}</span>`).join('');
      q('.readout').innerHTML = `<div><b>counter</b>${st.c}</div><div><b>output</b>${st.out.join(' ') || '—'}</div>`;
      q('[data-verdict]').innerHTML = `<span class="tag">STEP ${p + 1} / ${states.length}</span><div>${st.note.replace(/</g, '&lt;')}</div>`;
      q('[data-step]').disabled = p === states.length - 1;
    }
    const restart = () => { p = 0; build(); show(); };
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; restart(); });
    q('[data-step]').onclick = () => { if (p < states.length - 1) p++; show(); };
    q('[data-all]').onclick = () => { p = states.length - 1; show(); };
    q('[data-reset]').onclick = restart;
    q('[data-k=k]').addEventListener('input', restart);
    restart();
  };

  const MINH = { nestedLoop:330, forCycle:340, projectile:390, quadrantAngle:310, headToTail:270, dotAngle:320, powerRule:260, constantAcceleration:470, treeDiagram:320, vennOps:290, permVsComb:290, additiveRule:290, condShrink:270, pmfToCdf:290, balanceMean:280, binomialFormula:280, zStandardize:290, memorylessExp:290, marginalSum:280, functionMachine:300, compositePipe:290, transformSteps:320, inverseTrigSlice:320, rightTriangleTrig:300, limitApproach:340, squeeze:330, twoAsymptotes:310, ivtCrossing:310, secantToTangent:320, chainPeel:310, mvtParallel:310, concavityInflect:310, lhopitalZoom:310, frictionBars:310, binaryDivision:290, twosCompFlip:290, flowchartTrace:310, loopTrace:300, cppBuild:290, switchFall:320, prePost:330, clickToScreen:340, freeBody:400, elevator:360, pulley:360, circular:380, tangentRadial:400, whoPulls:400, verticalCircle:420, workAngle:360, workKE:360, energySwap:360 };
  Anim.mount = function(box, name, opts, extra){
    const hd = document.createElement('div'); hd.className = 'anim-head';
    hd.innerHTML = (box.dataset.title ? '<b>' + box.dataset.title + '</b>' : '') + (box.dataset.what ? '<span>' + box.dataset.what + '</span>' : '');
    if (box.dataset.title || box.dataset.what) box.appendChild(hd);
    const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 620; cv.dataset.minh = MINH[name] || 230; box.appendChild(cv);
    const cap = document.createElement('div'); cap.className = 'anim-cap'; cap.innerHTML = '<span></span>'; box.appendChild(cap); cv._capOn = true;
    const hint = document.createElement('div'); hint.className = 'hint'; box.appendChild(hint);
    const draw = Anim[name](cv, opts||{}); let T = 0, last = performance.now(), playing = true, visible = true, alive = true;
    if (!(extra && extra.big)){
      const b = document.createElement('button'); b.className = 'ghost'; b.textContent = '⤢ Enlarge'; b.type = 'button';
      b.style.cssText = 'position:absolute;top:8px;right:8px;padding:2px 8px;font-size:12px;background:rgba(21,25,32,.85)';
      b.onclick = e => { e.stopPropagation(); window.FSH && FSH.lightboxAnim(name, opts); }; box.appendChild(b);
    }
    cv.style.cursor = 'pointer';
    cv.addEventListener('click', e => { e.stopPropagation(); playing = !playing; hint.textContent = playing ? '' : '❚❚ paused · click to play'; });
    if ('IntersectionObserver' in window){ new IntersectionObserver(es => es.forEach(en => visible = en.isIntersecting)).observe(box); }
    (function loop(now){ if (!alive) return; const dt = Math.min(.25,(now-last)/1000); last = now; if (playing && visible) T += dt; cv._capNext = ''; draw(T); if (cv._capNext !== cv._capCur){ cv._capCur = cv._capNext; if (cv._capNext) cap.firstChild.innerHTML = sub(cv._capNext.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')); cap.classList.toggle('on', !!cv._capNext); } requestAnimationFrame(loop); })(last);
    return () => { alive = false; };
  };

  /* ---------- auto-mount ---------- */
  window.Lab = Lab; window.Anim = Anim;
  document.querySelectorAll('[data-lab]').forEach(el => Lab[el.dataset.lab] && Lab[el.dataset.lab](el, JSON.parse(el.dataset.opts || '{}')));
  document.querySelectorAll('[data-anim]').forEach(el => { el.classList.add('anim'); Anim.mount(el, el.dataset.anim, JSON.parse(el.dataset.opts || '{}')); });
})();
