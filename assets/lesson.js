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

  /* ----- rail: slides from Google Drive + optional links ----- */
  const rail = $('#rail');
  if (rail && L.drive) {
    const map = (L.slideMap||[]).map(([p,l]) => `<span>${p} · ${l}</span>`).join('');
    const extras = (L.extras||[]).map(e => `<a href="${e.url}" target="_blank" rel="noopener">${e.title}<span>${e.sub||''}</span></a>`).join('');
    rail.innerHTML =
      `<div class="collapse"><span>Lecture</span><button data-hide="rail" title="Hide">⟩</button></div>
       <div class="panel" id="slidesPanel">
         <div class="panel-h"><span>Original lecture</span><span class="live">● SLIDES</span><button id="btnExpand">⤢ Expand</button></div>
         <div class="slide-view"><iframe title="Lecture slides" loading="lazy" allow="autoplay" src="${driveView(L.drive.slides)}"></iframe></div>
         <div class="panel-b"><b>${L.lecture||''}</b><br><span class="muted">${L.lecturers||''}</span>
           ${map ? `<div class="muted" style="margin-top:10px;font-size:12px">Where things are (scroll the viewer):</div><div class="slide-map">${map}</div>` : ''}
           <div style="margin-top:10px;font-size:13px"><a href="${driveOpen(L.drive.slides)}" target="_blank" rel="noopener">Open in Google Drive ↗</a></div>
         </div>
       </div>
       ${extras ? `<div class="extra"><h4>Other explanations (optional)</h4><div class="warn">⚠ Not part of the lecture. Your course may cover some details differently.</div>${extras}</div>` : ''}`;
    const panel = $('#slidesPanel'), bx = $('#btnExpand');
    bx.onclick = () => { const on = panel.classList.toggle('expanded'); bx.textContent = on ? '✕ Close' : '⤢ Expand'; };
    addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('expanded')) bx.click(); });
  }
  // links to tutorial / answers
  $$('[data-drive]').forEach(a => { const id = (L.drive||{})[a.dataset.drive]; if (id) { a.href = driveOpen(id); a.target = '_blank'; a.rel = 'noopener'; } });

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
    el.innerHTML = `<button type="button">View beginner explanation</button><div class="mbody"><span class="mtag">Math basics</span><div><b>${item.t}</b></div><div>${item.h}</div>${own ? `<div style="margin-top:6px">${own}</div>` : ''}</div>`;
    el.querySelector('button').onclick = () => el.classList.toggle('open');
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

  /* ----- formulas (KaTeX) ----- */
  window.renderMath = el => window.renderMathInElement && renderMathInElement(el || document.body,
    {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}], throwOnError:false});
  renderMath();
})();
