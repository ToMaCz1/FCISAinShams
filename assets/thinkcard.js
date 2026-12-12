/* FCIS Study Hub — "Solve it with me": 6-step think-aloud cards inside tutorial questions.
   Needs window.TUTORIAL.cards (see learning-support spec). Does nothing if missing. */
(function(){
  const T = window.TUTORIAL;
  if (!T || !Array.isArray(T.cards) || !T.cards.length) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const K = s => '$' + s + '$';                                   // KaTeX inline
  const fin = el => { window.renderMath && window.renderMath(el); window.Glossary && window.Glossary.wrap(el); };
  const STEPS = ['Key words → symbols', 'What do I know? What do I want?', 'Draw it', 'Pick the equation', 'Substitute and solve', 'Check sign and units'];

  // find the .tq whose number matches
  const tqFor = n => [...document.querySelectorAll('.tq')].find(tq => { const e = tq.querySelector('.tq-n'); return e && e.textContent.trim() === String(n); });

  // copy of the question text with each phrase wrapped in <mark> (never inside rendered math)
  function markedQuestion(p, phrases){
    const box = document.createElement('div');
    if (!p) return box;
    box.innerHTML = p.innerHTML;
    box.querySelectorAll('.gl').forEach(g => g.replaceWith(g.textContent));
    box.normalize();
    const list = phrases.filter(Boolean).sort((a, b) => b.length - a.length);
    if (!list.length) return box;
    const re = new RegExp('(' + list.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('|') + ')', 'gi');
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.katex') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      if (!re.test(n.nodeValue)) { re.lastIndex = 0; return; }
      re.lastIndex = 0;
      const sp = document.createElement('span'); sp.innerHTML = esc(n.nodeValue).replace(re, '<mark>$1</mark>');
      n.replaceWith(...sp.childNodes);
    });
    return box;
  }

  function stepBody(c, i, qText){
    switch (i) {
      case 0: return `<p class="tc-q">${qText}</p><ul class="tc-kw">` + (c.keywords || []).map(([ph, sy]) => `<li>“${esc(ph)}” → ${K(sy)}</li>`).join('') + '</ul>';
      case 1: return '<table class="tc-giv"><tr><th>Symbol</th><th>Value</th><th>Unit</th><th>What</th></tr>' + (c.givens || []).map(([s, v, u, w]) =>
          `<tr class="${v === '?' ? 'unk' : ''}"><td>${K(s)}</td><td>${v === '?' ? '<b>?</b>' : K(v)}</td><td>${esc(u)}</td><td>${esc(w)}</td></tr>`).join('') + '</table>';
      case 2: { // the "Up = +" caption only fits a physics drawing
        if (!c.diagram) return '<p>No picture is needed for this one.</p>';
        const cap = /^phy/i.test(T.key || '') ? '<figcaption>Up = + · origin marked</figcaption>' : '';
        return `<figure class="tc-fig">${c.diagram}${cap}</figure>`;
      }
      case 3: {
        const ch = c.choose || {}, opts = ch.options || T.equations || [];
        return `<p>${ch.prompt || 'Which equation connects what you know with what you want?'}</p><div class="tc-opts">` + opts.map(o =>
          `<button type="button" class="tc-opt" data-o="${esc(o[0])}"><span class="tc-on">${esc(o[0])}</span> ${K(o[1])}` + (o[2] ? `<small>no ${K(o[2])}</small>` : '') + '</button>').join('') + '</div><div class="tc-fb"></div>';
      }
      case 4: return '<ol class="tc-lines">' + (c.solve || []).map(l => `<li hidden>${l}</li>`).join('') + '</ol>';
      default: return '<ul class="tc-chk">' + (c.check || []).map(l => `<li>${l}</li>`).join('') + '</ul><p class="tc-end">Now open the Solution to compare, or try ✎ Your turn.</p>';
    }
  }

  T.cards.forEach(c => {
    const tq = tqFor(c.attach), col = tq && tq.querySelector('.tq-h > div');
    if (!col) return;
    const qText = markedQuestion(col.querySelector('p'), (c.keywords || []).map(k => k[0])).innerHTML;
    const d = document.createElement('details');
    d.className = 'tc'; d.id = 'tc-' + c.type;
    d.innerHTML = `<summary>🧠 Solve it with me <span>· ${esc(c.title)} · 6 steps</span></summary><div class="tc-b">`
      + '<div class="tc-top"><span class="tc-count"></span><a href="#" class="tc-reset">Start over</a></div>'
      + STEPS.map((s, i) => `<section class="tc-step" data-i="${i}" hidden><h4><span>${i + 1}</span>${s}</h4>${stepBody(c, i, qText)}</section>`).join('')
      + '<button type="button" class="tbtn tc-next">Next step ▸</button></div>';
    const sol = col.querySelector('details.sol');
    sol ? col.insertBefore(d, sol) : col.appendChild(d);
    fin(d);

    const steps = [...d.querySelectorAll('.tc-step')], next = d.querySelector('.tc-next'), count = d.querySelector('.tc-count');
    const lines = [...d.querySelectorAll('.tc-lines li')], picked = d.querySelector('.tc-opts') ? { v: false } : { v: true };
    let cur = 0, shown = 0;
    function ui(){
      count.textContent = `Step ${cur + 1} of ${steps.length}`;
      const lineMode = cur === 4 && shown < lines.length;
      next.textContent = lineMode ? 'Next line ▸' : 'Next step ▸';
      next.hidden = cur === steps.length - 1;
      next.disabled = cur === 3 && !picked.v;
    }
    function reset(){
      cur = 0; shown = 0; picked.v = !d.querySelector('.tc-opts');
      steps.forEach((s, i) => s.hidden = i !== 0);
      lines.forEach(l => l.hidden = true);
      d.querySelectorAll('.tc-opt').forEach(b => b.className = 'tc-opt');
      const fb = d.querySelector('.tc-fb'); if (fb) fb.innerHTML = '';
      if (!lines.length) shown = 0;
      ui();
    }
    next.onclick = () => {
      if (cur === 4 && shown < lines.length) { lines[shown++].hidden = false; ui(); return; }
      if (cur < steps.length - 1) { steps[++cur].hidden = false; if (cur === 4 && !lines.length) shown = 0; ui(); steps[cur].scrollIntoView({ block:'nearest', behavior:'smooth' }); }
    };
    d.querySelector('.tc-reset').onclick = e => { e.preventDefault(); reset(); };
    d.addEventListener('click', e => {
      const b = e.target.closest('.tc-opt'); if (!b || picked.v) return;
      const ch = c.choose || {}, ok = b.dataset.o === String(ch.correct), fb = d.querySelector('.tc-fb');
      d.querySelectorAll('.tc-opt').forEach(o => { if (o.dataset.o === String(ch.correct)) o.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      fb.innerHTML = (ok ? '<b>✓ Yes — </b>' : '<b>Not this one — </b>') + (ch.why || '');
      picked.v = true; fin(fb); ui();
    });
    reset();
  });
})();
