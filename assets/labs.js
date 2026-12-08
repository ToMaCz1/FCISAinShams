/* FCIS Study Hub — reusable labs + live animations.
   Labs:  <div class="lab" data-lab="freeFall" data-num="4" data-title="…" data-predict="…" data-reveal="…" data-opts='{"v":15,"h":40}'></div>
   Anims: <div class="anim" data-anim="distanceDisplacement" data-opts='{}'></div>
   Text in canvases understands subscripts: "x_D", "v_i", "t_{AB}". */
(function(){
  const C = {bg:'#0B0B0B', bg2:'#07080A', ink:'#F2F2F2', muted:'#8A8A8A', soft:'#2E2E2E', faint:'#1c1f24', red:'#FF3B30', amber:'#F5A623'};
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
  function keyCard(g, w, s, x=12, y=12){
    const narrow = w < 560, fs = narrow ? 13 : 15;
    let lines = [s]; if (measure(g,s,fs) + 110 > w - 24){ const i = s.search(/: |, /); if (i > 0) lines = [s.slice(0,i+1), s.slice(i+2)]; }
    const lw = Math.max(...lines.map(l => measure(g,l,fs)));
    const tw = Math.min(w-24, lw + (narrow ? 24 : 112)), hh = narrow ? 24 + lines.length*18 : 12 + lines.length*20 + 4;
    g.fillStyle = 'rgba(11,11,11,.94)'; g.fillRect(x,y,tw,hh); g.strokeStyle = C.red; g.lineWidth = 1.5; g.strokeRect(x,y,tw,hh);
    if (narrow){ txt(g,'KEY POINT',x+10,y+15,C.red,10,'left',true); lines.forEach((l,k) => txt(g,l,x+10,y+33+k*18,C.ink,fs)); }
    else { txt(g,'KEY POINT',x+12,y+22,C.red,11,'left',true); lines.forEach((l,k) => txt(g,l,x+98,y+22+k*20,C.ink,fs)); }
  }
  function shell(el, inner){
    el.classList.add('lab');
    el.innerHTML = `<button type="button" class="lab-h" aria-expanded="false"><span class="tag">PRACTICAL ${el.dataset.num||''}</span><h3>${el.dataset.title||''}</h3><span class="lab-toggle">Try it ▾</span></button><div class="lab-b" hidden>`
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
      + names.map((n,i) => slider('x'+i, `<b style="color:#F2F2F2">${n}</b>${i==0?' start':i==3?' end':''}`, 0, max, 1, pts[i])).join('')
      + `</div><div class="readout"></div><div class="key" data-verdict style="margin-bottom:0"></div>`);
    const cv = q('canvas');
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { presets[b.dataset.p][1].forEach((v,i) => q(`[data-k=x${i}]`).value = v); draw(); });
    function draw(){
      const xs = names.map((n,i) => +q(`[data-k=x${i}]`).value); xs.forEach((v,i) => q(`[data-o=x${i}]`).textContent = 'x = ' + v + ' m');
      const [g,w,h] = fit(cv); g.clearRect(0,0,w,h);
      const L = 30, R = w-30, X = v => L + (R-L)*v/max, base = h-92, rowH = 30;
      // number line
      g.strokeStyle = C.soft; g.lineWidth = 2; g.beginPath(); g.moveTo(L,base); g.lineTo(R,base); g.stroke();
      for (let v = 0; v <= max; v += 2){ g.beginPath(); g.moveTo(X(v),base-4); g.lineTo(X(v),base+4); g.stroke(); txt(g,v,X(v),base+18,'#5b5b5b',11,'center'); }
      // the path: one red arrow per leg, each on its own row
      const legs = []; let dist = 0;
      for (let i = 1; i < 4; i++){
        const d = Math.abs(xs[i]-xs[i-1]); dist += d; legs.push(d);
        const y = base - 22 - (3-i)*rowH;
        g.setLineDash([2,4]); g.strokeStyle = '#3a3a3a'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(X(xs[i-1]),base); g.lineTo(X(xs[i-1]),y); g.stroke(); g.setLineDash([]);
        if (d > 0) arrow(g, X(xs[i-1]), y, X(xs[i]), y, C.red, 3);
        else { g.fillStyle = C.red; g.beginPath(); g.arc(X(xs[i]),y,3,0,7); g.fill(); }
        const right = xs[i] >= xs[i-1];
        txt(g, d + ' m', X(xs[i]) + (right ? 8 : -8), y + 4, C.red, 12, right ? 'left' : 'right', true);
      }
      // points + letters (stagger letters that are too close)
      const used = [];
      names.forEach((n,i) => { const x = X(xs[i]), end = i==0||i==3;
        g.fillStyle = end ? C.ink : '#9a9a9a'; g.beginPath(); g.arc(x,base,end?6:4.5,0,7); g.fill();
        let ly = base + 36; while (used.some(u => Math.abs(u[0]-x) < 16 && u[1] === ly)) ly += 15; used.push([x,ly]);
        txt(g, n, x, ly, end ? C.ink : '#9a9a9a', 13, 'center', true); });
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
      for (let s = Math.ceil(t0); s <= t1; s++) txt(g,s+' s',PX(s),B+18,'#5b5b5b',11,'center');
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
    const m = 14, k = 14; g.strokeStyle = '#3a3d44'; g.lineWidth = 1;
    [[m,m,1,1],[w-m,m,-1,1],[m,h-m,1,-1],[w-m,h-m,-1,-1]].forEach(([x,y,sx,sy]) => { g.beginPath(); g.moveTo(x,y+sy*k); g.lineTo(x,y); g.lineTo(x+sx*k,y); g.stroke(); });
    g.save(); g.font = '10px '+MONO; g.fillStyle = '#8b8f98'; g.textAlign = 'left'; g.fillText(title.toUpperCase().split('').join(' '), m+12, m+16);
    g.textAlign = 'right'; g.fillText(stage, w-m-12, m+16); g.fillStyle = '#5c6068'; g.fillText(clock, w-m-12, h-m-14); g.restore();
    const tx0 = m+12, tx1 = w-m-12, ty = h-m-4; g.strokeStyle = '#23262c'; g.beginPath(); g.moveTo(tx0,ty); g.lineTo(tx1,ty); g.stroke();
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
      trail.forEach(([px,py],i) => { g.fillStyle = `rgba(242,242,242,${(i/trail.length)*.25})`; g.beginPath(); g.arc(px,py,2+i/trail.length*3,0,7); g.fill(); });
      g.save(); g.shadowColor = '#fff'; g.shadowBlur = 14; g.fillStyle = C.ink; g.beginPath(); g.arc(x,ty,6,0,7); g.fill(); g.restore();
      txt(g,'x_i',X0,ty+24,'#7b7f88',13,'center',false,MONO); if (seg !== SEG[0] && s >= 2) txt(g,'x_f',x,ty+24,C.ink,13,'center',false,MONO);
      // bars
      const bx = w*.14, bw = (XT-X0)*.6/((XT-X0)+(XT-XE)), by1 = h*.68, by2 = h*.78;
      txt(g,'distance',bx-10,by1+4,C.red,11,'right',false,MONO); txt(g,'|Δx|',bx-10,by2+4,C.ink,11,'right',false,MONO);
      g.save(); g.shadowColor = C.red; g.shadowBlur = 8; g.fillStyle = C.red; g.fillRect(bx,by1-4,walked*bw*1.0,8); g.restore();
      g.fillStyle = C.ink; g.fillRect(bx,by2-4,Math.abs(disp)*bw,8);
      // quiet formula
      txt(g,'Δx = x_f − x_i',w-26,h*.73,'#6e727b',15,'right',false,MONO);
      txt(g,'distance = sum of |every piece|',w-26,h*.73+22,'#55595f',11,'right',false,MONO);
      g.globalAlpha = 1;
      const stageIdx = SEG.filter(x => x.k === 'stop').indexOf(seg);
      frame(g, w, h, 'distance vs displacement', stageIdx >= 0 ? `0${stageIdx+1} / 03` : '', t/TOTAL, 't = ' + t.toFixed(2) + ' s');
      if (seg.k === 'stop') { g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, 34); g.globalAlpha = 1; }
    };
  };

  /* constant acceleration: a cart slows down, stops, comes back; x–t, v–t, a–t draw themselves */
  Anim.constantAcceleration = function(cv, o){
    const V0 = 10, A = -5, TT = 2*(-V0/A), TURN = TT/2, XMAX = V0*TURN + .5*A*TURN*TURN;
    const SEG = [ {k:'stop', d:1.5, at:0,    card:'At the start: x = 0, v > 0'},
                  {k:'move', d:2.4, from:0, to:TURN},
                  {k:'stop', d:2.0, at:TURN, card:'It turns around when v = 0, and there x = max'},
                  {k:'move', d:2.4, from:TURN, to:TT},
                  {k:'stop', d:2.2, at:TT,   card:'Back at the start: x = 0, v < 0'},
                  {k:'fade', d:.6, at:TT} ];
    const TOTAL = SEG.reduce((a,s) => a+s.d, 0);
    const X = t => V0*t + .5*A*t*t, V = t => V0 + A*t;
    return function draw(T){
      const [g,w,h] = fit(cv); const t0 = T % TOTAL;
      let acc = 0, seg = SEG[0], u = 0;
      for (const S of SEG){ if (t0 < acc + S.d){ seg = S; u = (t0-acc)/S.d; break; } acc += S.d; }
      const t = seg.k === 'move' ? seg.from + (seg.to-seg.from)*u : seg.at;
      const alpha = seg.k === 'fade' ? 1-u : 1;
      g.fillStyle = C.bg2; g.fillRect(0,0,w,h);
      // track + cart
      const L = w*.12, R = w*.88, ty = Math.max(h*.27, 78), cx = L + (R-L)*X(t)/XMAX;
      g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); g.moveTo(w*.08,ty+12); g.lineTo(w*.92,ty+12); g.stroke();
      for (let k = 0; k <= 10; k++){ const gx = L+(R-L)*k/10; g.beginPath(); g.moveTo(gx,ty+8); g.lineTo(gx,ty+16); g.stroke(); }
      txt(g,'x = 0',L,ty+32,'#6e727b',11,'center',false,MONO);
      g.globalAlpha = alpha;
      g.strokeStyle = 'rgba(242,242,242,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(L,ty+12); g.lineTo(cx,ty+12); g.stroke();
      g.save(); g.shadowColor = '#fff'; g.shadowBlur = 12; g.fillStyle = C.ink; g.fillRect(cx-16,ty-6,32,16); g.restore();
      const v = V(t), vk = (R-L)*.012;
      if (Math.abs(v) > .2){ arrow(g,cx,ty-18,cx+v*vk,ty-18,C.red,3); txt(g,'v',cx+v*vk+(v>0?8:-8),ty-14,C.red,13,v>0?'left':'right',true,MONO); }
      const al = Math.max(24, w*.05); arrow(g,cx+al/2,ty-38,cx-al/2,ty-38,C.amber,2.5); txt(g,'a',cx,ty-44,C.amber,13,'center',true,MONO);
      // three graphs
      const gy0 = h*.46, gh = h*.30, gw = w*.25, gap = (w*.86 - 3*gw)/2, gx0 = w*.07;
      const panels = [ {lab:'x', f:X, lo:0, hi:XMAX*1.1, col:C.ink, cap:'slope = v'},
                       {lab:'v', f:V, lo:-V0*1.15, hi:V0*1.15, col:C.red, cap:'slope = a'},
                       {lab:'a', f:() => A, lo:A*1.6, hi:-A*1.6, col:C.amber, cap:'never changes'} ];
      panels.forEach((p,i) => {
        const x0 = gx0 + i*(gw+gap), PX = s => x0 + gw*s/TT, PY = val => gy0 + gh - gh*(val-p.lo)/(p.hi-p.lo);
        g.strokeStyle = '#2a2d33'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0,gy0); g.lineTo(x0,gy0+gh); g.lineTo(x0+gw,gy0+gh); g.stroke();
        if (p.lo < 0){ g.setLineDash([3,4]); g.beginPath(); g.moveTo(x0,PY(0)); g.lineTo(x0+gw,PY(0)); g.stroke(); g.setLineDash([]); }
        txt(g,p.lab,x0+6,gy0+12,'#8b8f98',13,'left',true,MONO); txt(g,'t',x0+gw-4,gy0+gh-6,'#5c6068',11,'right',false,MONO);
        txt(g,p.cap,x0+gw/2,gy0+gh+22,'#6e727b',11,'center',false,MONO);
        if (t > 0.01){
          g.save(); g.shadowColor = p.col; g.shadowBlur = 8; g.strokeStyle = p.col; g.lineWidth = 2; g.beginPath();
          for (let s = 0; s <= t+1e-9; s += TT/160){ const c = [PX(s),PY(p.f(s))]; s ? g.lineTo(...c) : g.moveTo(...c); } g.stroke(); g.restore();
        }
        g.save(); g.shadowColor = p.col; g.shadowBlur = 10; g.fillStyle = p.col; g.beginPath(); g.arc(PX(t),PY(p.f(t)),4,0,7); g.fill(); g.restore();
        if (i === 0){ g.save(); g.beginPath(); g.rect(x0,gy0,gw,gh); g.clip(); // tangent on x–t: its slope is v
          const dx = gw*.12, sl = (PY(X(t)+V(t)*0.01) - PY(X(t)))/(PX(0.01)-PX(0));
          g.strokeStyle = C.red; g.lineWidth = 1.5; g.beginPath(); g.moveTo(PX(t)-dx, PY(X(t))-sl*dx); g.lineTo(PX(t)+dx, PY(X(t))+sl*dx); g.stroke(); g.restore();
        }
      });
      g.globalAlpha = 1;
      const stopIdx = SEG.filter(x => x.k === 'stop').indexOf(seg);
      frame(g, w, h, 'constant acceleration', stopIdx >= 0 ? `0${stopIdx+1} / 03` : '', t0/TOTAL, 't = ' + t0.toFixed(2) + ' s');
      if (seg.k === 'stop'){ g.globalAlpha = Math.min(1, u*6); keyCard(g, w, seg.card, 24, ty+24); g.globalAlpha = 1; }
    };
  };

  Anim.mount = function(box, name, opts, extra){
    const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 620; cv.dataset.minh = name === 'constantAcceleration' ? 330 : 230; box.appendChild(cv);
    const hint = document.createElement('div'); hint.className = 'hint'; box.appendChild(hint);
    const draw = Anim[name](cv, opts||{}); let T = 0, last = performance.now(), playing = true, visible = true, alive = true;
    if (!(extra && extra.big)){
      const b = document.createElement('button'); b.className = 'ghost'; b.textContent = '⤢ Enlarge'; b.type = 'button';
      b.style.cssText = 'position:absolute;top:8px;right:8px;padding:2px 8px;font-size:12px;background:rgba(7,8,10,.85)';
      b.onclick = e => { e.stopPropagation(); window.FSH && FSH.lightboxAnim(name, opts); }; box.appendChild(b);
    }
    cv.style.cursor = 'pointer';
    cv.addEventListener('click', e => { e.stopPropagation(); playing = !playing; hint.textContent = playing ? '' : '❚❚ paused · click to play'; });
    if ('IntersectionObserver' in window){ new IntersectionObserver(es => es.forEach(en => visible = en.isIntersecting)).observe(box); }
    (function loop(now){ if (!alive) return; const dt = Math.min(.25,(now-last)/1000); last = now; if (playing && visible) T += dt; draw(T); requestAnimationFrame(loop); })(last);
    return () => { alive = false; };
  };

  /* ---------- auto-mount ---------- */
  window.Lab = Lab; window.Anim = Anim;
  document.querySelectorAll('[data-lab]').forEach(el => Lab[el.dataset.lab] && Lab[el.dataset.lab](el, JSON.parse(el.dataset.opts || '{}')));
  document.querySelectorAll('[data-anim]').forEach(el => { el.classList.add('anim'); Anim.mount(el, el.dataset.anim, JSON.parse(el.dataset.opts || '{}')); });
})();
