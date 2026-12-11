/* FCIS Study Hub — Arabic help: "عربي" switch, glossary underline + popover, question translations.
   Needs window.GLOSSARY ({terms:[{en:[..],ar,sym,also,note}]}); window.TUTORIAL.q[n].ar is optional.
   Exposes window.Glossary = { wrap(el) } — call it on new content AFTER renderMath. */
(function(){
  const G = window.GLOSSARY, T = window.TUTORIAL;
  const terms = G && Array.isArray(G.terms) ? G.terms : [];
  const hasAr = !!(T && T.q && Object.keys(T.q).some(k => T.q[k] && T.q[k].ar));
  if (!terms.length && !hasAr) return;

  const store = { get:(k,d)=>{ try{ const v = localStorage.getItem('fsh.'+k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
                  set:(k,v)=>{ try{ localStorage.setItem('fsh.'+k, JSON.stringify(v)); }catch(e){} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // headings are skipped: an underline splits a flex heading (section.topic h2) into pieces that can't wrap on phones
  const SKIP = '.katex, script, style, button, input, textarea, svg, canvas, h1, h2, .gl, .gl-pop, .dif, .ar-tr, .learn-bar';

  /* ---------- one regex for every English variant (longest first) ---------- */
  const lookup = {}, variants = [];
  terms.forEach((t, i) => (t.en || []).forEach(v => { const k = String(v).toLowerCase().trim(); if (k && !(k in lookup)) { lookup[k] = i; variants.push(k); } }));
  variants.sort((a, b) => b.length - a.length);
  const re = variants.length
    ? new RegExp('\\b(' + variants.map(v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('|') + ')\\b', 'gi') : null;

  /* each glossary term is underlined only the FIRST time it appears on the page */
  const seen = new Set();
  function wrap(el){
    if (!re || !el) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      n.parentElement && !n.parentElement.closest(SKIP) && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const s = n.nodeValue; re.lastIndex = 0;
      if (!re.test(s)) return;
      re.lastIndex = 0;
      const f = document.createDocumentFragment(); let last = 0, m;
      while ((m = re.exec(s))) {
        const idx = lookup[m[0].toLowerCase().replace(/\s+/g, ' ')];
        if (idx === undefined || seen.has(idx)) continue;
        seen.add(idx);
        f.appendChild(document.createTextNode(s.slice(last, m.index)));
        const sp = document.createElement('span'); sp.className = 'gl'; sp.dataset.g = idx; sp.textContent = m[0];
        f.appendChild(sp); last = m.index + m[0].length;
      }
      f.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(f, n);
    });
  }
  window.Glossary = { wrap };

  /* ---------- question translations (shown only with body.arhelp via CSS) ---------- */
  if (T && T.q) document.querySelectorAll('.tq').forEach(tq => {
    const n = tq.querySelector('.tq-n'), c = tq.querySelector('.tq-h > div'), d = n && T.q[n.textContent.trim()];
    if (!d || !d.ar || !c) return;
    const p = c.querySelector('p'), box = document.createElement('details');
    box.className = 'ai ar-tr';
    box.innerHTML = '<summary><span class="ar-l"><span lang="ar">ترجمة السؤال</span> · Question in Arabic</span><em>AI · check the English</em></summary>'
      + `<div class="body" dir="rtl" lang="ar">${d.ar}</div>`;
    p ? p.after(box) : c.prepend(box);
    window.renderMath && window.renderMath(box);
  });

  /* ---------- the switch ---------- */
  const tools = document.querySelector('.ctools');
  let wrapped = false;
  const main = () => document.querySelector('main') || document.querySelector('.cmain') || document.body;
  function apply(){
    const on = store.get('arhelp', false);
    document.body.classList.toggle('arhelp', on);
    const b = document.getElementById('btnAr'); b && b.classList.toggle('on', on);
    if (on && !wrapped) { wrapped = true; wrap(main()); }
    if (!on) closePop();
  }
  if (tools) {
    const b = document.createElement('button');
    b.className = 'tbtn ar-btn'; b.id = 'btnAr'; b.lang = 'ar'; b.textContent = 'عربي';
    b.title = 'Arabic help: tap underlined words';
    const math = document.getElementById('btnMath');
    math && math.parentNode === tools ? tools.insertBefore(b, math) : tools.appendChild(b);
    b.onclick = () => { store.set('arhelp', !store.get('arhelp', false)); apply(); };
  }

  /* ---------- popover ---------- */
  let pop = null, popFor = null;
  function closePop(){ if (pop) { pop.remove(); pop = null; popFor = null; } }
  function openPop(span){
    const t = terms[+span.dataset.g]; if (!t) return;
    closePop(); popFor = span;
    pop = document.createElement('div'); pop.className = 'gl-pop'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<div class="gl-en">${esc(span.textContent)}</div><div class="gl-ar" dir="rtl" lang="ar">${esc(t.ar)}</div>`
      + (t.also ? `<div class="gl-also">also: <span dir="rtl" lang="ar">${esc(t.also)}</span></div>` : '')
      + (t.sym ? '<div class="gl-sym"></div>' : '') + (t.note ? `<div class="gl-note">${esc(t.note)}</div>` : '');
    document.body.appendChild(pop);
    const sym = pop.querySelector('.gl-sym');
    if (sym) { try { window.katex ? window.katex.render(t.sym, sym, { throwOnError:false }) : (sym.textContent = t.sym); } catch(e){ sym.textContent = t.sym; } }
    if (innerWidth > 600) { // under the word, clamped to the viewport (≤600px is a CSS bottom sheet)
      const r = span.getBoundingClientRect(), pw = pop.offsetWidth;
      pop.style.left = Math.max(8, Math.min(r.left + scrollX, scrollX + innerWidth - pw - 8)) + 'px';
      pop.style.top = (r.bottom + scrollY + 6) + 'px';
    }
  }
  document.addEventListener('click', e => {
    const g = e.target.closest && e.target.closest('.gl');
    if (g && document.body.classList.contains('arhelp')) { e.preventDefault(); popFor === g ? closePop() : openPop(g); return; }
    if (!(e.target.closest && e.target.closest('.gl-pop'))) closePop();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });

  apply();
})();
