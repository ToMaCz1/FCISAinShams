/* FCIS Study Hub — difficulty badges + filter bar for tutorial questions.
   Needs window.TUTORIAL (see learning-support spec). Does nothing if it is missing.
   Adds: .dif badge on each .tq, a filter bar before the first .tq, and a #learnProgress slot. */
(function(){
  const T = window.TUTORIAL;
  if (!T || !T.q) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // every tutorial section (a page can hold two sheets, e.g. #t-tutorial6 and #t-tutorial); else the whole page
  const roots = [...document.querySelectorAll('section[id^="t-tutorial"]')];
  const tqs = roots.length ? roots.flatMap(r => [...r.querySelectorAll('.tq')]) : [...document.querySelectorAll('.tq')];
  const levels = T.levels || {}, types = T.types || {}, cards = T.cards || [];
  const num = tq => { const n = tq.querySelector('.tq-n'); return n ? n.textContent.trim() : ''; };
  const col = tq => tq.querySelector('.tq-h > div');

  // 1. badge on each question that has data
  const counts = {}; let known = 0;
  tqs.forEach(tq => {
    const d = T.q[num(tq)], c = col(tq);
    if (!d || !c) return;
    known++;
    const lv = levels[d.level] || [String(d.level || ''), ''];
    counts[d.level] = (counts[d.level] || 0) + 1;
    tq.dataset.level = d.level || '';
    let chip = '';
    if (d.type && types[d.type]) {
      const card = cards.find(k => k.type === d.type);
      const label = esc(types[d.type]);
      chip = card && String(card.attach) !== num(tq)
        ? ` <a class="dif-type" href="#tc-${esc(d.type)}">${label}</a>` : ` <span class="dif-type">${label}</span>`;
    }
    const el = document.createElement('div');
    el.className = 'dif'; el.dataset.level = d.level || '';
    el.innerHTML = `<span class="dif-bar">${esc(lv[1])}</span> <b>${esc(lv[0])}</b>` + (d.why ? ` · ${esc(d.why)}` : '')
      + (d.long ? ' <span class="dif-long">⏱ Long</span>' : '') + chip;
    c.insertBefore(el, c.firstChild);
  });
  if (!known) return;

  // 2. filter bar + progress slot + Arabic hint
  const bar = document.createElement('div');
  bar.className = 'learn-bar';
  const lvKeys = Object.keys(levels).filter(k => counts[k]).sort();
  bar.innerHTML = '<div class="learn-filter"><span class="learn-lbl">Show:</span>'
    + `<button type="button" class="tbtn on" data-f="all">All ${known}</button>`
    + lvKeys.map(k => `<button type="button" class="tbtn" data-f="${esc(k)}"><span class="dif-bar">${esc(levels[k][1])}</span> ${esc(levels[k][0])} ${counts[k]}</button>`).join('')
    + '</div><div class="learn-progress" id="learnProgress"></div>'
    + (window.GLOSSARY ? '<p class="learn-hint">Stuck on English words? Turn on <b lang="ar">عربي</b> in the top bar.</p>' : '');
  const first = tqs[0];
  first.parentNode.insertBefore(bar, first);
  bar.addEventListener('click', e => {
    const b = e.target.closest('button[data-f]'); if (!b) return;
    bar.querySelectorAll('button[data-f]').forEach(x => x.classList.toggle('on', x === b));
    tqs.forEach(tq => { tq.hidden = b.dataset.f !== 'all' && tq.dataset.level !== b.dataset.f; });
  });
})();
