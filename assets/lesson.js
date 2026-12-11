/* FCIS Study Hub — shared lesson behaviour.
   A lesson page sets window.LESSON = {course, lecture, drive:{slides, tutorial, answers}, slideMap:[[page,label]], extras:[{title,sub,url}]}
   and marks sections with <section class="s" id=".." data-title=".." data-group="..">. Everything else is built here. */
(function(){
  const L = window.LESSON || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const store = { get:(k,d)=>{ try{ const v=localStorage.getItem('fsh.'+k); return v===null?d:JSON.parse(v);}catch(e){return d;} },
                  set:(k,v)=>{ try{ localStorage.setItem('fsh.'+k,JSON.stringify(v)); }catch(e){} } };
  const driveView = id => `https://drive.google.com/file/d/${id}/preview`;
  const driveOpen = id => `https://drive.google.com/file/d/${id}/view`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function resolveMedia(raw){
    if (typeof raw !== 'string') return null;
    const s = raw.trim(); if (!s) return null;
    if (/^[\w-]{15,}$/.test(s)) return { provider:'drive', embedUrl:driveView(s), openUrl:driveOpen(s) };
    if (!/^https?:\/\//i.test(s)) return null;
    const gdoc = s.match(/docs\.google\.com\/(presentation|document|spreadsheets)\/d\/([\w-]+)/i);
    if (gdoc) { const kind = gdoc[1].toLowerCase(), id = gdoc[2]; return { provider:'drive', embedUrl:`https://docs.google.com/${kind}/d/${id}/preview`, openUrl:`https://docs.google.com/${kind}/d/${id}/edit` }; }
    const gfold = s.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([\w-]+)/i);
    if (gfold) return { provider:'drive', embedUrl:`https://drive.google.com/embeddedfolderview?id=${gfold[1]}#list`, openUrl:`https://drive.google.com/drive/folders/${gfold[1]}` };
    const dm = s.match(/\/file\/d\/([\w-]+)/) || ((/drive\.google\.com|docs\.google\.com/i.test(s)) && s.match(/[?&]id=([\w-]+)/));
    if (dm) return { provider:'drive', embedUrl:driveView(dm[1]), openUrl:driveOpen(dm[1]) };
    const ym = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/))([\w-]{6,})/i);
    if (ym) return { provider:'youtube', embedUrl:`https://www.youtube.com/embed/${ym[1]}`, openUrl:`https://www.youtube.com/watch?v=${ym[1]}` };
    return { provider:'external', embedUrl:s, openUrl:s };
  }

  function normalizeSources(lesson){
    const out = [];
    if (Array.isArray(lesson?.sources) && lesson.sources.length) {
      lesson.sources.forEach((item, idx) => {
        if (!item) return;
        const r = resolveMedia(item.url ?? item.id); if (!r) return;
        const inferredVid = !item.type && /^(video|rec)/i.test(String(item.key || ''));
        const type = (item.type === 'video' || r.provider === 'youtube' || inferredVid) ? 'video' : 'pdf';
        const key = String(item.key || (type === 'video' ? 'video' : 'doc-' + idx));
        const label = String(item.label || (type === 'video' ? 'Recording' : (key === 'slides' ? 'Slides' : 'PDF')));
        const badge = type === 'video' ? 'VIDEO' : (key === 'slides' ? 'SLIDES' : 'PDF');
        out.push({ key, type, label, badge, ...r });
      });
      if (out.length) return out;
    }
    if (lesson?.drive) {
      [['video','video','Recording','VIDEO'],['slides','pdf','Slides','SLIDES'],['tutorial','pdf','Tutorial','PDF'],['answers','pdf','Answers','PDF']].forEach(([key, defType, label, defBadge]) => {
        const r = resolveMedia(lesson.drive[key]); if (!r) return;
        const type = (defType === 'video' || r.provider === 'youtube') ? 'video' : 'pdf';
        const badge = type === 'video' ? 'VIDEO' : defBadge;
        out.push({ key, type, label, badge, ...r });
      });
    }
    return out;
  }

  /* ----- top bar tools ----- */
  const tools = $('.tools');
  if (tools) tools.innerHTML =
    `<button class="tbtn math" id="btnMath" title="Show beginner math explanations">Math help</button>
     <button class="tbtn" id="btnToc" title="Show/hide the section list">◧ Sections</button>
     <button class="tbtn" id="btnRail" title="Show/hide the slides panel">Slides ◨</button>
     <button class="tbtn" id="btnFocus" title="Hide both side panels (F)">Focus</button>
     <div class="prog"><span id="progTxt">0%</span><div class="bar"><i id="progBar"></i></div></div>`;

  /* ----- table of contents ----- */
  const toc = $('#toc'), secs = $$('section.s[data-title]');
  if (toc) {
    let html = `<div class="collapse"><span>Sections</span><button data-hide="toc" title="Hide">⟨</button></div><ol>`, grp = null;
    secs.forEach(s => { const g = s.dataset.group; if (g && g !== grp) { html += `<li class="grp">${g}</li>`; grp = g; }
      html += `<li class="item"><a href="#${s.id}">${s.dataset.title}</a></li>`; });
    toc.innerHTML = html + '</ol>';
  }
  // section numbers
  secs.forEach((s,i) => { const n = s.querySelector('.s-num'); if (n) n.textContent = String(i+1).padStart(2,'0'); });

  /* ----- rail: lecture media switcher (video + PDFs) + optional links ----- */
  const rail = $('#rail'), sources = normalizeSources(L);
  const extrasHtml = (L.extras||[]).filter(e => e && /^https?:\/\//i.test(e.url||'')).map(e => `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}<span>${esc(e.sub||'')}</span></a>`).join('');
  if (rail && (sources.length || extrasHtml)) {
    const map = (L.slideMap||[]).map(([p,l]) => `<span>${esc(p)} · ${esc(l)}</span>`).join('');
    const openLabel = p => p === 'youtube' ? 'Open on YouTube ↗' : (p === 'drive' ? 'Open in Google Drive ↗' : 'Open source ↗');
    const first = sources[0];
    const tabsHtml = sources.map((s, i) =>
      `<button type="button" class="m-tab${i===0?' on':''}" data-idx="${i}" role="tab" aria-selected="${i===0}"><i>${s.type==='video'?'▶':'▤'}</i>${esc(s.label)}</button>`
    ).join('');
    rail.innerHTML =
      `<div class="collapse"><span>Lecture</span><button data-hide="rail" title="Hide">⟩</button></div>` +
      (first ? `<div class="panel" id="slidesPanel">
         <div class="panel-h"><span>Original lecture</span><span class="live" id="mediaBadge">● ${first.badge}</span><button id="btnExpand" type="button">⤢ Expand</button></div>
         <div class="media-tabs" id="mediaTabs" role="tablist">${tabsHtml}<a class="m-open" id="mediaTabOpen" href="${esc(first.openUrl)}" target="_blank" rel="noopener">Open ↗</a></div>
         <div class="slide-view"><iframe id="mediaFrame" title="Lecture media" loading="lazy" allow="autoplay; fullscreen" allowfullscreen src="${esc(first.embedUrl)}"></iframe></div>
         <div class="panel-b"><b>${esc(L.lecture||'')}</b><br><span class="muted">${esc(L.lecturers||'')}</span>
           ${map ? `<div id="slideMapWrap"${first.key === 'slides' ? '' : ' hidden'}><div class="muted" style="margin-top:10px;font-size:12px">Where things are (scroll the viewer):</div><div class="slide-map">${map}</div></div>` : ''}
           <div style="margin-top:10px;font-size:13px"><a id="mediaOpenLink" href="${esc(first.openUrl)}" target="_blank" rel="noopener">${openLabel(first.provider)}</a></div>
         </div>
       </div>` : '') +
      (extrasHtml ? `<div class="extra"><h4>Other explanations (optional)</h4><div class="warn">⚠ Not part of the lecture. Your course may cover some details differently.</div>${extrasHtml}</div>` : '');
    if (first) {
      const panel = $('#slidesPanel'), bx = $('#btnExpand'), frame = $('#mediaFrame'), badge = $('#mediaBadge');
      const mapWrap = $('#slideMapWrap'), openLink = $('#mediaOpenLink'), tabOpen = $('#mediaTabOpen'), tabs = [...panel.querySelectorAll('.m-tab')];
      const setExpanded = force => { const on = panel.classList.toggle('expanded', force); bx.textContent = on ? '✕ Close' : '⤢ Expand'; };
      const selectSource = (idx, fromClick) => {
        const s = sources[idx]; if (!s) return;
        tabs.forEach((b, i) => { b.classList.toggle('on', i === idx); b.setAttribute && b.setAttribute('aria-selected', String(i === idx)); });
        if (frame && frame.src !== s.embedUrl) frame.src = s.embedUrl;
        if (badge) badge.textContent = '● ' + s.badge;
        if (mapWrap) mapWrap.hidden = s.key !== 'slides';
        if (openLink) { openLink.href = s.openUrl; openLink.textContent = openLabel(s.provider); }
        if (tabOpen) tabOpen.href = s.openUrl;
        if (fromClick && window.matchMedia && matchMedia('(max-width: 900px)').matches && !panel.classList.contains('expanded')) setExpanded(true);
      };
      tabs.forEach((b, i) => { b.onclick = () => selectSource(i, true); });
      bx.onclick = () => setExpanded();
      addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('expanded')) setExpanded(false); });
    }
  }
  // links to tutorial / answers
  $$('[data-drive]').forEach(a => {
    const key = a.dataset.drive;
    const r = sources.find(s => s.key === key) || resolveMedia((L.drive||{})[key]);
    if (r) { a.href = r.openUrl; a.target = '_blank'; a.rel = 'noopener'; }
  });

  /* ----- layout: focus mode + collapse ----- */
  function applyLayout(){
    const st = store.get('layout', {toc:true, rail:true});
    document.body.classList.toggle('hide-toc', !st.toc);
    document.body.classList.toggle('hide-rail', !st.rail);
    $('#btnToc')?.classList.toggle('on', st.toc);
    $('#btnRail')?.classList.toggle('on', st.rail);
    $('#btnFocus')?.classList.toggle('on', !st.toc && !st.rail);
    window.dispatchEvent(new Event('resize'));
  }
  function setLayout(p){ store.set('layout', Object.assign(store.get('layout',{toc:true,rail:true}), p)); applyLayout(); }
  $('#btnToc') && ($('#btnToc').onclick = () => setLayout({toc: !store.get('layout',{toc:true}).toc}));
  $('#btnRail') && ($('#btnRail').onclick = () => setLayout({rail: !store.get('layout',{rail:true}).rail}));
  $('#btnFocus') && ($('#btnFocus').onclick = () => { const s = store.get('layout',{toc:true,rail:true}); const focus = s.toc || s.rail; setLayout({toc:!focus, rail:!focus}); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-hide]'); if (b) setLayout({[b.dataset.hide]: false}); });
  addEventListener('keydown', e => { if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) $('#btnFocus')?.click(); });
  applyLayout();

  /* ----- Math help switch + Math basics boxes ----- */
  $$('.mb[data-mb]').forEach(el => {
    const item = (window.MathBasics||{})[el.dataset.mb]; if (!item) return;
    const own = el.innerHTML.trim();
    el.innerHTML = `<button type="button">View beginner explanation</button><div class="mbody"><span class="mtag">Math basics</span><div><b>${item.t}</b></div><div>${item.h}</div>${own ? `<div style="margin-top:6px">${own}</div>` : ''}${item.anim ? '<div class="anim mb-anim"></div>' : ''}</div>`;
    el.querySelector('button').onclick = () => {
      el.classList.toggle('open');
      // optional live visual (item.anim = an Anim.* name); mounted the first time the box opens. Per-box options: data-anim-opts='{"v":"x"}'
      const box = el.querySelector('.mb-anim');
      if (box && !box.dataset.on && el.classList.contains('open') && window.Anim && Anim[item.anim]){ box.dataset.on = 1; Anim.mount(box, item.anim, JSON.parse(el.dataset.animOpts || '{}')); }
    };
  });
  function applyMath(){ const on = store.get('mathhelp', false); document.body.classList.toggle('mathhelp', on); $('#btnMath')?.classList.toggle('on', on); }
  $('#btnMath') && ($('#btnMath').onclick = () => { store.set('mathhelp', !store.get('mathhelp', false)); applyMath(); });
  applyMath();

  /* ----- lightbox (GIFs and live animations) ----- */
  function lightbox(fill){
    const lb = document.createElement('div'); lb.className = 'lightbox';
    lb.innerHTML = '<span class="lb-x">Esc / click outside to close</span>';
    document.body.appendChild(lb); const stop = fill(lb);
    const close = () => { stop && stop(); lb.remove(); removeEventListener('keydown', onKey); };
    const onKey = ev => { if (ev.key === 'Escape') close(); };
    lb.addEventListener('click', ev => { if (ev.target === lb || ev.target.tagName === 'IMG' || ev.target.classList.contains('lb-x')) close(); });
    addEventListener('keydown', onKey);
  }
  window.FSH = {
    resolveMedia,
    normalizeSources,
    lightboxAnim: (name, opts) => lightbox(lb => { const box = document.createElement('div'); box.className = 'lb-anim anim'; lb.appendChild(box); return Anim.mount(box, name, opts, {big:true}); })
  };
  document.addEventListener('click', e => {
    const z = e.target.closest('.zoomable'); if (!z) return;
    lightbox(lb => { const img = document.createElement('img'); img.src = z.dataset.full || z.querySelector('img').src; img.alt = ''; lb.appendChild(img); });
  });

  /* ----- progress + active section ----- */
  const links = $$('nav.toc a');
  function onScroll(){
    const y = scrollY + 120; let cur = 0; secs.forEach((s,i) => { if (s.offsetTop <= y) cur = i; });
    links.forEach((a,i) => a.classList.toggle('on', i === cur));
    const pct = Math.min(100, Math.round(100*scrollY/Math.max(1, document.body.scrollHeight - innerHeight)));
    const pb = $('#progBar'), pt = $('#progTxt'); if (pb) pb.style.width = pct+'%'; if (pt) pt.textContent = pct+'%';
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* ----- Quick checks (any subject): short multiple-choice questions with instant feedback -----
     <div class="qc" data-title="optional subtitle">
       <div class="qc-q"><p>Question?</p><ol>
         <li data-why="why this is wrong">option</li><li data-ok data-why="why it is right">right option</li></ol></div>
       …1–3 .qc-q blocks…
     </div>
     Each wrong pick shows its one-line "why" and can be retried; the first try is what counts in the score. */
  $$('.qc').forEach(box => {
    const qs = $$('.qc-q').filter(x => box.contains(x)); let right = 0, done = 0;
    const head = document.createElement('div'); head.className = 'qc-h';
    head.innerHTML = `<span class="qc-tag">✓ Quick check</span>${box.dataset.title ? `<span class="qc-t">${esc(box.dataset.title)}</span>` : ''}<span class="qc-score"></span>`;
    box.prepend(head);
    const score = head.querySelector('.qc-score');
    const showScore = () => { score.textContent = done === qs.length ? `${right} / ${qs.length} right first time` : qs.length > 1 ? `${done} / ${qs.length} done` : ''; };
    qs.forEach(qq => {
      const list = qq.querySelector('ol, ul'); if (!list) return;
      const opts = document.createElement('div'); opts.className = 'qc-opts';
      [...list.children].forEach((li, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'qc-opt';
        b.innerHTML = `<span class="qc-l">${'ABCDEF'[i] || ''}</span><span class="qc-x"></span>`;
        b.querySelector('.qc-x').append(...li.childNodes);
        b.dataset.ok = li.hasAttribute('data-ok') ? '1' : ''; b.dataset.why = li.dataset.why || '';
        opts.appendChild(b);
      });
      list.replaceWith(opts);
      const fb = document.createElement('div'); fb.className = 'qc-fb'; fb.setAttribute('aria-live', 'polite'); opts.after(fb);
      let first = true;
      opts.addEventListener('click', e => {
        const b = e.target.closest('.qc-opt'); if (!b || b.disabled) return;
        const ok = b.dataset.ok === '1';
        if (first){ first = false; if (ok) right++; }
        if (ok){ b.classList.add('right'); opts.querySelectorAll('.qc-opt').forEach(x => x.disabled = true); done++; qq.classList.add('qc-done');
          fb.innerHTML = '<b>✓ Right.</b> ' + b.dataset.why; }
        else { b.classList.add('wrong'); b.disabled = true; fb.innerHTML = '<b>✗ Not this one.</b> ' + (b.dataset.why || 'Try another option.'); }
        window.renderMath && window.renderMath(fb); showScore();
      });
    });
    showScore();
  });

  /* ----- formulas (KaTeX) ----- */
  window.renderMath = el => window.renderMathInElement && renderMathInElement(el || document.body,
    {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}], throwOnError:false});
  renderMath();
})();
