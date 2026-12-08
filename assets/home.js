/* FCIS Study Hub — home page: years → terms → subjects, from assets/catalog.js */
(function(){
  const CAT = window.CATALOG, $ = s => document.querySelector(s);
  const store = { get:(k,d)=>{ try{ const v = localStorage.getItem('fsh.'+k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
                  set:(k,v)=>{ try{ localStorage.setItem('fsh.'+k, JSON.stringify(v)); }catch(e){} } };
  const words = ['One','Two','Three','Four'];
  const parse = s => { const [code, name, deps] = s.split('|'); return {code, name, deps: deps ? deps.split(',') : []}; };
  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

  // stats
  const all = CAT.years.flatMap(y => y.terms.flat().map(parse));
  const lessons = Object.values(CAT.lessons).reduce((a,l) => a + l.length, 0);
  $('#stats').innerHTML = `<div><b>4</b>years</div><div><b>${new Set(all.map(s => s.code+s.name)).size}</b>subjects</div><div><b>${lessons}</b>${lessons === 1 ? 'lesson' : 'lessons'} ready</div>`;

  // year tabs
  let year = store.get('year', 1), dept = store.get('dept', 'All');
  $('#years').innerHTML = CAT.years.map(y => {
    const n = y.terms.flat().length;
    return `<button data-y="${y.n}"><span class="num">0${y.n}</span><span class="lbl">Year ${words[y.n-1]}</span><span class="cnt">${n} subjects</span></button>`;
  }).join('');
  document.querySelectorAll('#years button').forEach(b => b.onclick = () => { year = +b.dataset.y; store.set('year', year); render(); });

  function render(){
    document.querySelectorAll('#years button').forEach(b => b.classList.toggle('on', +b.dataset.y === year));
    const Y = CAT.years.find(y => y.n === year), hasDept = year >= 3;
    $('#depts').innerHTML = hasDept
      ? `<span>Department:</span>` + ['All', ...CAT.departments].map(d => `<button data-d="${d}" class="${d === dept ? 'on' : ''}">${d}</button>`).join('')
      : '';
    document.querySelectorAll('#depts button').forEach(b => b.onclick = () => { dept = b.dataset.d; store.set('dept', dept); render(); });
    $('#terms').innerHTML = Y.terms.map((list, ti) => {
      const subs = list.map(parse).filter(s => !hasDept || dept === 'All' || !s.deps.length || s.deps.includes(dept));
      const rows = subs.map(s => {
        const ls = CAT.lessons[year + ':' + s.code] || null;   // keyed by year, because some codes repeat across years
        const depTag = hasDept && s.deps.length ? `<span class="dep">${s.deps.join(' · ')}</span>` : '';
        return `<div class="subj ${ls ? 'ready' : ''}"><div class="row"><span class="code">${esc(s.code)}</span><span class="name">${esc(s.name)}${depTag}</span>`
          + `<span class="st">${ls ? ls.length + (ls.length === 1 ? ' lecture' : ' lectures') : 'Soon'}</span></div>`
          + (ls ? `<ul class="lessons">${ls.map(l => `<li><a href="${l.href}"><b>L${l.n}</b>${esc(l.title)}<i>Open →</i></a></li>`).join('')}</ul>` : '')
          + `</div>`;
      }).join('');
      return `<div class="term"><h2>${ti === 0 ? '1st' : '2nd'} term <span>${subs.length}</span></h2>${rows || '<div class="empty">No subjects for this department this term.</div>'}</div>`;
    }).join('');
  }
  render();
})();
