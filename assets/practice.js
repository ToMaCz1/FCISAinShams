/* FCIS Study Hub — "✎ Your turn": same question with new random numbers, Check, 3 hints, saved progress.
   Needs window.TUTORIAL.q[n].practice (see learning-support spec). Does nothing if missing.
   Exposes window.Practice = { parse, close, R } (pure helpers, also used for testing). */
(function(){
  /* ---------- pure helpers ---------- */
  const SUP = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+' };
  // Student text → number (NaN if it is not a plain number). Accepts −, commas, ×10^n, x10^n, *10^n, e, superscripts.
  function parse(s){
    s = String(s == null ? '' : s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, c => SUP[c]).replace(/[−–—]/g, '-')
      .replace(/[\s, ]/g, '').replace(/[×x*]10\^?\(?([+-]?\d+)\)?/i, 'e$1');
    return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) ? parseFloat(s) : NaN;
  }
  const close = (x, ans, abs) => isFinite(x) && Math.abs(x - ans) <= Math.max(0.02 * Math.abs(ans), abs || 0);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const R = {
    int: (a, b) => Math.floor(rnd(a, b + 1)),
    pick: arr => arr[Math.floor(Math.random() * arr.length)],
    step: (a, b, s) => { const k = Math.floor(rnd(Math.ceil(a / s - 1e-9), Math.floor(b / s + 1e-9) + 1)); return +(k * s).toFixed(10); },
    real: (a, b, dp) => +rnd(a, b).toFixed(dp == null ? 1 : dp)
  };
  window.Practice = { parse, close, R };

  const T = window.TUTORIAL;
  if (!T || !T.q || typeof document === 'undefined') return;
  const entries = Object.keys(T.q).filter(k => T.q[k] && T.q[k].practice);
  if (!entries.length) return;

  const store = { get:(k,d)=>{ try{ const v = localStorage.getItem('fsh.'+k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
                  set:(k,v)=>{ try{ localStorage.setItem('fsh.'+k, JSON.stringify(v)); }catch(e){} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fin = el => { window.renderMath && window.renderMath(el); window.Glossary && window.Glossary.wrap(el); };
  const pkey = 'practice.' + (T.key || 'default');
  const solved = () => store.get(pkey, []).map(String);
  const total = entries.filter(k => !T.q[k].practice.none).length;

  /* ---------- progress line ---------- */
  let slot = document.getElementById('learnProgress');
  if (!slot) {
    const first = document.querySelector('.tq');
    if (first) { slot = document.createElement('div'); slot.id = 'learnProgress'; slot.className = 'learn-progress'; first.parentNode.insertBefore(slot, first); }
  }
  function progress(){
    const done = solved().filter(n => entries.includes(n) && !T.q[n].practice.none).length;
    if (slot) {
      slot.innerHTML = `✎ You solved <b>${done}</b> of <b>${total}</b> on your own <small>(saved on this device)</small> <a href="#" class="learn-reset">reset</a>`;
      slot.querySelector('.learn-reset').onclick = e => { e.preventDefault(); if (confirm('Clear your saved progress on this device?')) { store.set(pkey, []); progress(); document.querySelectorAll('.yt-done').forEach(x => x.remove()); } };
    }
  }
  function markSolved(n, sum){
    const s = solved(); if (!s.includes(String(n))) { s.push(String(n)); store.set(pkey, s); }
    if (!sum.querySelector('.yt-done')) sum.insertAdjacentHTML('beforeend', ' <span class="yt-done">✓</span>');
    progress();
  }

  /* ---------- one question ---------- */
  function build(n, col){
    const P = T.q[n].practice;
    if (P.none) { const d = document.createElement('div'); d.className = 'yt-none'; d.innerHTML = `✎ <span>No new-numbers version:</span> ${P.none}`; col.appendChild(d); return; }
    const box = document.createElement('details'); box.className = 'yt';
    box.innerHTML = '<summary><span lang="ar">✎ دورك</span> · Your turn: try it alone <small>new numbers</small></summary><div class="yt-b"></div>';
    const sum = box.querySelector('summary'), body = box.querySelector('.yt-b');
    col.appendChild(box);
    if (solved().includes(String(n))) sum.insertAdjacentHTML('beforeend', ' <span class="yt-done">✓</span>');

    const safe = (f, v) => { try { return f(v); } catch (e) { return ''; } };
    function makeValues(){ if (!P.gen) return {}; for (let i = 0; i < 300; i++) { const v = P.gen(R); if (v) return v; } return null; }

    function renderMcq(){
      const m = P.mcq;
      body.innerHTML = `<div class="yt-q">${m.text}</div><div class="yt-opts">` + m.options.map((o, i) => `<button type="button" class="tc-opt yt-opt" data-i="${i}">${o}</button>`).join('') + '</div><div class="yt-msg" aria-live="polite"></div>';
      body.querySelector('.yt-opts').onclick = e => {
        const b = e.target.closest('.yt-opt'); if (!b || b.disabled) return;
        const msg = body.querySelector('.yt-msg');
        if (+b.dataset.i === m.correct) {
          body.querySelectorAll('.yt-opt').forEach(x => x.disabled = true); b.classList.add('right');
          msg.innerHTML = '<b>✓ Solved on your own!</b> ' + (m.why || ''); fin(msg); markSolved(n, sum);
        } else { b.classList.add('wrong'); msg.textContent = 'Not this one — try again.'; }
      };
      fin(body);
    }

    function render(){
      if (P.mcq) return renderMcq();
      const v = makeValues(), parts = P.parts || [];
      if (!v) { body.textContent = 'Could not make new numbers. Reload the page.'; return; }
      const hints = (P.hints || []).slice(0, 3); let cheat = false;
      body.innerHTML = `<div class="yt-q">${safe(P.text, v)}</div>`
        + parts.map((p, i) => `<div class="yt-row"><label>${esc(p.label)}</label><span class="yt-in"><input inputmode="${p.check ? 'text' : 'decimal'}" autocomplete="off" data-i="${i}" aria-label="${esc(p.label)}"> <span class="yt-u">${esc(p.unit || '')}</span></span><span class="yt-mk"></span></div>`).join('')
        + '<div class="yt-btns"><button type="button" class="tbtn yt-chk">Check</button> <button type="button" class="tbtn yt-new">🔄 New numbers</button></div><div class="yt-msg" aria-live="polite"></div>'
        + (hints.length ? '<div class="yt-hints">' + ['Hint 1 · key words', 'Hint 2 · which equation', 'Hint 3 · full solution'].slice(0, hints.length).map((t, i) => `<button type="button" class="tbtn yt-h" data-h="${i}"${i ? ' disabled' : ''}>${t}</button>`).join('') + '</div>'
          + hints.map(() => '<div class="yt-hb" hidden></div>').join('') : '');
      const msg = body.querySelector('.yt-msg'), inputs = [...body.querySelectorAll('input')];
      const check = () => {
        let all = true;
        parts.forEach((p, i) => {
          const ok = p.check ? !!p.check(inputs[i].value, v) : close(parse(inputs[i].value), safe(p.ans, v), p.abs), mk = inputs[i].closest('.yt-row').querySelector('.yt-mk');
          mk.className = 'yt-mk ' + (ok ? 'ok' : 'no'); mk.textContent = ok ? '✓' : (inputs[i].value.trim() ? '✗ not yet' : ''); all = all && ok;
        });
        msg.textContent = all ? (cheat ? '✓ Correct — try 🔄 New numbers without the full solution to count it.' : '✓ Solved on your own!') : 'Not yet — check the ✗ and try again.';
        if (all && !cheat) markSolved(n, sum);
      };
      body.querySelector('.yt-chk').onclick = check;
      body.querySelector('.yt-new').onclick = render;
      inputs.forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') check(); }));
      body.querySelectorAll('.yt-h').forEach(b => b.onclick = () => {
        const k = +b.dataset.h, hb = body.querySelectorAll('.yt-hb')[k];
        if (hb.hidden && !hb.innerHTML) { hb.innerHTML = safe(hints[k], v); fin(hb); }
        hb.hidden = !hb.hidden; if (k === 2 && !hb.hidden) cheat = true;
        const nb = body.querySelectorAll('.yt-h')[k + 1]; if (nb) nb.disabled = false;
      });
      fin(body);
    }
    let built = false;
    box.addEventListener('toggle', () => { if (box.open && !built) { built = true; render(); } });
  }

  document.querySelectorAll('.tq').forEach(tq => {
    const e = tq.querySelector('.tq-n'), col = tq.querySelector('.tq-h > div'), n = e && e.textContent.trim();
    if (col && n && T.q[n] && T.q[n].practice) build(n, col);
  });
  progress();
})();
