/* FCIS Study Hub — course layout (DEMO).
   Needs window.COURSE (e.g. physics/course.js) and the page's lecture number in <body data-lecture="1">.
   Builds: course sidebar (lectures → grouped topics → tutorial PDFs; past exams; test banks) and the central viewer. */
(function(){
  const C = window.COURSE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const cur = +document.body.dataset.lecture, root = document.body.dataset.root || '../../';
  const store = { get:(k,d)=>{ try{ const v = localStorage.getItem('fsh.'+k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
                  set:(k,v)=>{ try{ localStorage.setItem('fsh.'+k, JSON.stringify(v)); }catch(e){} } };
  const preview = id => `https://drive.google.com/file/d/${id}/preview`, openUrl = id => `https://drive.google.com/file/d/${id}/view`;
  const KIND = { video:['▶','video'], video2:['▶','video'], slides:['▤','pdf'], slides2:['▤','pdf'], tutorial:['✎','pdf'], answers:['✓','pdf'], tutorial2:['✎','pdf'], answers2:['✓','pdf'], bank:['☰','pdf'], bankAns:['✓','pdf'] };
  const ORDER = ['video','video2','slides','slides2','tutorial','answers','tutorial2','answers2','bank','bankAns'];

  /* ---------- top bar tools ---------- */
  $('.ctools').innerHTML =
    `<button class="tbtn side-btn" id="btnSideM">☰ Course</button>
     <button class="tbtn math" id="btnMath" title="Show beginner math explanations">Math help</button>
     <button class="tbtn" id="btnSide" title="Show/hide the course list">◧ Course list</button>
     <button class="tbtn rev-btn" id="btnReview" title="Show notes for people checking this page">🔍 Review</button>`;
  const applyMath = () => { const on = store.get('mathhelp', false); document.body.classList.toggle('mathhelp', on); $('#btnMath').classList.toggle('on', on); };
  $('#btnMath').onclick = () => { store.set('mathhelp', !store.get('mathhelp', false)); applyMath(); }; applyMath();
  const applySide = () => { const hide = store.get('hideSide', false); document.body.classList.toggle('hide-side', hide); $('#btnSide').classList.toggle('on', !hide); dispatchEvent(new Event('resize')); };
  $('#btnSide').onclick = () => { store.set('hideSide', !store.get('hideSide', false)); applySide(); }; applySide();
  $('#btnSideM').onclick = () => document.body.classList.toggle('side-open');
  document.addEventListener('click', e => { if (document.body.classList.contains('side-open') && !e.target.closest('.cside') && !e.target.closest('#btnSideM')) document.body.classList.remove('side-open'); });

  /* ---------- sidebar ---------- */
  const resBtn = (lec, key) => { const [id, label] = lec.files[key]; return `<li><button class="res" data-l="${lec.n}" data-k="${key}"><span class="ic">${KIND[key][0]}</span>${label}</button></li>`; };
  let html = `<div class="subj"><small>${C.code} · YEAR ${C.year}</small><b>${C.title}</b></div>`;
  C.lectures.forEach(L => {
    const keys = ORDER.filter(k => L.files[k]), isCur = L.n === cur, empty = !keys.length && !L.topics;
    let items = '';
    if (isCur && L.topics) items += L.topics.map(([id, t]) => `<li><a href="#${id}"><span class="ic">§</span>${t}</a></li>`).join('') + (keys.length ? '<li class="sep"></li>' : '');
    items += keys.map(k => resBtn(L, k)).join('');
    if (!isCur && L.page) items = `<li><a href="${root}${L.page}"><span class="ic">→</span>Open lecture notes</a></li>` + items;
    if (!items) items = `<li class="none">Nothing in the Drive yet</li>`;
    html += `<div class="lec ${isCur ? 'current open' : ''} ${empty ? 'empty' : ''}"><button><span class="ln">L${L.n}</span><span class="lt">${L.title}</span><span class="chev">▸</span></button><ul>${items}</ul></div>`;
  });
  html += `<div class="sgroup"><h4>Past year exams</h4><div class="lec open"><ul>` +
    (C.pastExams.length ? C.pastExams.map(([id, label]) => `<li><button class="res" data-id="${id}" data-label="${label}"><span class="ic">▤</span>${label}</button></li>`).join('')
                        : `<li class="none" style="padding-left:18px">None in the course Drive yet</li>`) + `</ul></div></div>`;
  if (C.extras && C.extras.length) html += `<div class="sgroup"><h4>${C.extrasTitle || 'Test banks (book MCQs)'}</h4><div class="lec open"><ul>` +
    C.extras.map(([id, label]) => `<li><button class="res" data-id="${id}" data-label="${label}" style="padding-left:18px"><span class="ic">▤</span>${label}</button></li>`).join('') + `</ul></div></div>`;
  $('.cside').innerHTML = html;
  $$('.lec>button').forEach(b => b.onclick = () => b.parentElement.classList.toggle('open'));

  /* ---------- central viewer ---------- */
  const stage = $('#stage'), L0 = C.lectures.find(l => l.n === cur), tabsKeys = ORDER.filter(k => L0.files[k]);
  stage.innerHTML = `<div class="stage-tabs">${tabsKeys.map(k => `<button data-k="${k}">${KIND[k][0]} ${L0.files[k][1]}</button>`).join('')}<span class="sp"></span>
      <button class="act" id="stExpand">⤢ Expand</button></div>
    <div class="stage-view"><iframe allow="autoplay; fullscreen" allowfullscreen title="Lecture viewer"></iframe></div>
    <div class="stage-cap"><span id="stLabel"></span><button id="stBright"></button><a id="stOpen" target="_blank" rel="noopener">Open in Google Drive ↗</a></div>`;
  function show(id, kind, label, key){
    const v = stage.querySelector('.stage-view'); v.className = 'stage-view ' + kind;
    $('#stBright').style.display = kind === 'pdf' ? '' : 'none';
    const f = v.querySelector('iframe'); if (f.dataset.id !== id){ f.src = preview(id); f.dataset.id = id; }
    $('#stLabel').textContent = label; $('#stOpen').href = openUrl(id);
    stage.querySelectorAll('.stage-tabs [data-k]').forEach(b => b.classList.toggle('on', !!key && b.dataset.k === key && label.startsWith('Lecture ' + cur)));
    $$('.cside button.res').forEach(b => b.classList.toggle('playing', (b.dataset.id || (C.lectures.find(l => l.n === +b.dataset.l).files[b.dataset.k] || [])[0]) === id));
  }
  const showKey = (lec, key) => { const [id, label] = lec.files[key]; show(id, KIND[key][1], `Lecture ${lec.n} · ${label}`, key); };
  stage.querySelectorAll('.stage-tabs [data-k]').forEach(b => b.onclick = () => showKey(L0, b.dataset.k));
  $$('.cside button.res').forEach(b => b.onclick = () => {
    if (b.dataset.id) show(b.dataset.id, 'pdf', b.dataset.label, null);
    else showKey(C.lectures.find(l => l.n === +b.dataset.l), b.dataset.k);
    document.body.classList.remove('side-open'); stage.scrollIntoView({behavior:'smooth', block:'start'});
  });
  /* slides are dimmed by default; the choice is remembered on this device */
  const br = $('#stBright');
  const setBright = on => { stage.classList.toggle('bright', on); br.textContent = on ? '◐ Dim slides' : '☀ Full brightness'; };
  setBright(localStorage.getItem('slidesBright') === '1');
  br.onclick = () => { const on = !stage.classList.contains('bright'); localStorage.setItem('slidesBright', on ? '1' : '0'); setBright(on); };
  const ex = $('#stExpand');
  ex.onclick = () => { const on = stage.classList.toggle('full'); ex.textContent = on ? '✕ Close' : '⤢ Expand'; };
  addEventListener('keydown', e => { if (e.key === 'Escape' && stage.classList.contains('full')) ex.click(); });
  if (tabsKeys.length) showKey(L0, tabsKeys[0]);

  /* ---------- active topic while scrolling ---------- */
  const links = $$('.lec.current a[href^="#"]'), topics = links.map(a => $(a.getAttribute('href')));
  addEventListener('scroll', () => { const y = scrollY + 140; let k = -1; topics.forEach((t,i) => { if (t && t.offsetTop <= y) k = i; }); links.forEach((a,i) => a.classList.toggle('on', i === k)); }, {passive:true});
  links.forEach(a => a.addEventListener('click', () => document.body.classList.remove('side-open')));

  /* ---------- correction notes (always shown) + review notes (Review mode only) ----------
     <div class="note fix" data-kind="Possible error in source" data-where="Q5">…</div>
     <div class="note rev" data-kind="Answer missing steps" data-where="Q3">…</div> */
  const REPO = 'https://github.com/fcis-ultimate/fcis-ultimate.github.io';
  const notes = $$('.note.fix, .note.rev');
  notes.forEach((n, i) => {
    const fix = n.classList.contains('fix'), kind = n.dataset.kind || (fix ? 'Possible error in source' : 'Review'), where = n.dataset.where || '';
    n.id = n.id || 'note-' + (i + 1);
    const title = `[${C.code} L${cur}] ${fix ? 'Correction' : 'Review'} · ${where} · ${kind}`;
    const body = `Page: ${location.origin}${location.pathname}#${n.id}\n\nNote on the page:\n> ${n.innerText.trim().replace(/\n/g, '\n> ')}\n\nMy feedback:\n`;
    const head = document.createElement('div'); head.className = 'note-h';
    head.innerHTML = `<span class="note-tag">${fix ? '⚑ CORRECTION' : '🔍 REVIEW NOTE'}</span><span class="note-kind">${kind}${where ? ' · ' + where : ''}</span>`
      + `<a class="note-gh" target="_blank" rel="noopener" href="${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}">Reply on GitHub ↗</a>`;
    n.prepend(head);
  });
  const revs = notes.filter(n => n.classList.contains('rev'));
  const main = $('.cmain'), lhead = $('.lhead');
  if (main && notes.length) {
    const box = document.createElement('div'); box.className = 'note-list';
    box.innerHTML = `<b>Review mode</b> · ${revs.length} review note${revs.length === 1 ? '' : 's'} and ${notes.length - revs.length} correction${notes.length - revs.length === 1 ? '' : 's'} on this page. Checking this page? Use "Reply on GitHub" on any note.`
      + `<ol>${notes.map(n => `<li><a href="#${n.id}">${n.classList.contains('fix') ? '⚑' : '🔍'} ${n.querySelector('.note-kind').textContent}</a></li>`).join('')}</ol>`;
    lhead ? lhead.after(box) : main.prepend(box);
  }
  const rb = $('#btnReview');
  rb.innerHTML = '🔍<span class="rev-lbl"> Review</span>' + (revs.length ? ' (' + revs.length + ')' : '');
  const reviewOn = () => new URLSearchParams(location.search).has('review') || store.get('review', false);
  const applyReview = () => { const on = reviewOn(); document.body.classList.toggle('review', on); rb.classList.toggle('on', on); };
  rb.onclick = () => { const p = new URLSearchParams(location.search); if (p.has('review')) { p.delete('review'); history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash); store.set('review', false); } else store.set('review', !store.get('review', false)); applyReview(); };
  applyReview();
})();
