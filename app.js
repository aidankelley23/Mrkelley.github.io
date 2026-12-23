/* Pages: #home, #practice-<topic>, #mix-<unit>, #assignments, #study-guides, #reference */
{
  const $ = s => document.querySelector(s), main = $('#main'), GOAL = 5, KEY = 'kelley-chem-progress';
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const topics = TOPICS.filter(t => !SETTINGS.hide.includes(t.id));
  let done = {}; try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* no storage: progress lasts until the page closes */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { /* same */ } };
  const count = id => Math.min(GOAL, done[id] || 0);
  const dots = n => Array.from({ length: GOAL }, (_, i) => `<u class="${i < n ? 'on' : ''}"></u>`).join('');

  $('#site-name').textContent = SETTINGS.siteName; $('#school').textContent = SETTINGS.school;

  /* ----- files ----- */
  const files = (window.MATERIALS || []).map(p => {
    const folder = p.includes('/study-guides/') ? 'guides' : 'work', file = p.split('/').pop(), ext = file.split('.').pop();
    let name = file.slice(0, -ext.length - 1).replace(/_/g, ' '), due = null;
    const m = name.match(/^(\d{4})[-. ](\d{1,2})[-. ](\d{1,2})[\s-]*(.*)$/);
    if (m) { due = new Date(+m[1], m[2] - 1, +m[3]); name = m[4] || 'Assignment'; }
    return { folder, name, due, kind: /^docx?$/i.test(ext) ? 'Word' : ext.toUpperCase(), url: p.replace(/^\//, '').split('/').map(encodeURIComponent).join('/') };
  });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const byName = (a, b) => a.name.localeCompare(b.name, 'en', { numeric: true });
  const guides = files.filter(f => f.folder === 'guides').sort(byName), work = files.filter(f => f.folder === 'work');
  const upcoming = [...work.filter(f => f.due && f.due >= today).sort((a, b) => a.due - b.due), ...work.filter(f => !f.due).sort(byName)];
  const past = work.filter(f => f.due && f.due < today).sort((a, b) => b.due - a.due);
  const day = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const list = (a, none) => a.length ? `<ul class="files">${a.map(f => `<li><a href="${esc(f.url)}"><span>${esc(f.name)}</span><small class="${f.due && f.due - today >= 0 && f.due - today < 3 * 864e5 ? 'soon' : ''}">${f.due ? 'Due ' + day(f.due) : esc(f.kind)}</small></a></li>`).join('')}</ul>` : `<p class="empty">${none}</p>`;

  /* ----- encouragement ----- */
  const CHEERS = ['Nice work!', 'That\'s it!', 'Sharp thinking!', 'You\'ve got this!', 'Another one down!', 'Keep it up!', 'Right on target!'];
  const KNIGHT = '<svg viewBox="0 0 80 96" aria-hidden="true" class="knight"><path d="M17 46 Q40 38 63 46 L68 94 L12 94 Z" fill="#ffffff" stroke="#b9b2aa" stroke-width="1.5"/><path d="M17 50 Q10 66 14 80" fill="none" stroke="#b9b2aa" stroke-width="8" stroke-linecap="round"/><path d="M17 50 Q10 66 14 80" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><path d="M60 50 Q70 60 67 74" fill="none" stroke="#b9b2aa" stroke-width="8" stroke-linecap="round"/><path d="M60 50 Q70 60 67 74" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><path d="M31 46 L40 57 L49 46 Z" fill="#e9eef2"/><path d="M38.5 50 L41.5 50 L43.5 61 L40 70 L36.5 61 Z" fill="#7b1228"/><path d="M31 46 L38 66 M49 46 L42 66" fill="none" stroke="#b9b2aa" stroke-width="1.2"/><rect x="50" y="66" width="10" height="8" rx="1" fill="none" stroke="#b9b2aa" stroke-width="1.2"/><path d="M54 63 L54 70" stroke="#2a6fb0" stroke-width="1.6" stroke-linecap="round"/><rect x="35" y="36" width="10" height="12" fill="#f2c9a0"/><ellipse cx="23" cy="30" rx="3.5" ry="4.5" fill="#f2c9a0" stroke="#c98f63" stroke-width="1"/><ellipse cx="57" cy="30" rx="3.5" ry="4.5" fill="#f2c9a0" stroke="#c98f63" stroke-width="1"/><ellipse cx="40" cy="28" rx="17" ry="19" fill="#f2c9a0" stroke="#c98f63" stroke-width="1"/><path d="M40 31 Q38.8 35.5 40 36.5 Q41.4 37 42.4 36" fill="none" stroke="#b87a50" stroke-width="1.3" stroke-linecap="round"/><g transform="matrix(-1 0 0 1 80 0)"><path d="M22.5 26 Q20 6 40 6 Q59 6 57.5 26 Q55 15 45 13 Q35 15 26 20 Q24 22 22.5 26 Z" fill="#1f1b1b"/><path d="M30 14 Q38 6 50 9" fill="none" stroke="#1f1b1b" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="12" r="0.75" fill="#9c9c9c"/><circle cx="36" cy="9" r="0.75" fill="#9c9c9c"/><circle cx="44" cy="8" r="0.75" fill="#9c9c9c"/><circle cx="51" cy="11" r="0.75" fill="#9c9c9c"/><circle cx="26" cy="18" r="0.75" fill="#9c9c9c"/><circle cx="54" cy="18" r="0.75" fill="#9c9c9c"/><circle cx="40" cy="11" r="0.75" fill="#9c9c9c"/><circle cx="33" cy="16" r="0.75" fill="#9c9c9c"/><circle cx="48" cy="15" r="0.75" fill="#9c9c9c"/><circle cx="58" cy="22" r="0.75" fill="#9c9c9c"/><circle cx="23" cy="24" r="0.75" fill="#9c9c9c"/></g><path d="M29 22 Q33 20 37 22 M43 22 Q47 20 51 22" fill="none" stroke="#3a2a22" stroke-width="1.8" stroke-linecap="round"/><circle cx="33" cy="27" r="2.4" fill="#2b1d16"/><circle cx="47" cy="27" r="2.4" fill="#2b1d16"/><circle cx="33.9" cy="26.1" r=".8" fill="#fff"/><circle cx="47.9" cy="26.1" r=".8" fill="#fff"/><path d="M24 33 Q24 50 40 50 Q56 50 56 33 Q52 41 40 42 Q28 41 24 33 Z" fill="#1f1b1b"/><circle cx="31" cy="44" r="0.6" fill="#9c9c9c"/><circle cx="39" cy="47" r="0.6" fill="#9c9c9c"/><circle cx="48" cy="44" r="0.6" fill="#9c9c9c"/><path d="M35 38 Q40 42 45 38" fill="none" stroke="#8a4a3a" stroke-width="1.6" stroke-linecap="round"/><circle cx="28" cy="35" r="2.5" fill="#f08a8a" opacity=".5"/><circle cx="52" cy="35" r="2.5" fill="#f08a8a" opacity=".5"/><g class="sword"><path d="M66 54 L63 79 Q63 88 70 88 Q77 88 77 79 L74 54 Z" fill="rgba(200,235,255,.55)" stroke="#3b7fb0" stroke-width="1.5"/><path d="M64.4 70 L63.5 79 Q63.5 86.5 70 86.5 Q76.5 86.5 76.5 79 L75.6 70 Z" fill="#7bc4ee"/><rect x="63" y="51" width="14" height="3.5" rx="1.5" fill="#3b7fb0"/><circle cx="69" cy="78" r="1.4" fill="#fff"/><circle cx="73" cy="74" r="1" fill="#fff"/></g></svg>';
  let cheerTimer;
  function cheer() {
    let el = document.getElementById('cheer');
    if (!el) { el = document.createElement('div'); el.id = 'cheer'; el.className = 'cheer'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = `${KNIGHT}<div><b class="nm">Mr. Kelley</b><p>${CHEERS[Math.floor(Math.random() * CHEERS.length)]}</p></div>`;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(cheerTimer); cheerTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ----- home ----- */
  const START = '';
  function home() {
    const fin = topics.filter(t => count(t.id) >= GOAL).length;
    main.innerHTML = START + `<div class="hero"><div class="wrap">${SETTINGS.announcement ? `<p class="note">${esc(SETTINGS.announcement)}</p>` : ''}<div class="table">
      <div class="intro"><h1>Pick a topic and practice</h1><p>Every problem is new, and you can see the steps for each one. Get ${GOAL} right to finish a tile. <b>${fin} of ${topics.length} finished.</b></p></div>
      ${UNITS.map((u, i) => { const l = topics.filter(t => t.unit === u.id); return l.length ? `<section class="unit" style="--c:${i + 1}"><details><summary><span class="ttl">${u.name}</span><span class="rm">${u.ch.replace('Ch. ', /[,–]/.test(u.ch) ? 'Chapters ' : 'Chapter ')}</span></summary><ul class="topics">${l.map(t => `<li><a class="${count(t.id) >= GOAL ? 'done' : ''}" href="#practice-${t.id}"><b>${t.sym}</b><span>${t.name}</span><i aria-hidden="true">${dots(count(t.id))}</i></a></li>`).join('')}</ul><p><a class="mixlink" href="#mix-${u.id}">Mix all of these</a></p></details></section>` : ''; }).join('')}
      </div></div></div>
      <div class="wrap two"><section><h2>Assignments</h2>${list(upcoming.slice(0, 5), 'Nothing is posted right now.')}</section><section><h2>Study guides</h2>${list(guides.slice(0, 5), 'Nothing is posted right now.')}</section></div>`;
  }

  /* ----- practice ----- */
  let last = '';
  function practice(id, mix) {
    const unit = mix ? UNITS.find(u => u.id === id) : null, pool = mix ? topics.filter(t => t.unit === id) : topics.filter(t => t.id === id);
    if (!pool.length) return home();
    const u = unit || UNITS.find(x => x.id === pool[0].unit), sibs = topics.filter(t => t.unit === u.id);
    main.innerHTML = `<div class="wrap prac"><div>
      <p class="crumb"><a href="#home">All topics</a> / ${u.name}</p><h1>${mix ? u.name + ', mixed' : pool[0].name}</h1><div class="dots" id="dots"></div>
      <div class="prob" id="prob"></div></div>
      <aside><section id="rule"></section><section><h2>${u.name}</h2><ul><li><a href="#mix-${u.id}" ${mix ? 'aria-current="page"' : ''}>Mix all of these</a></li>${sibs.map(t => `<li><a href="#practice-${t.id}" ${!mix && t.id === id ? 'aria-current="page"' : ''}>${t.name}</a></li>`).join('')}</ul></section></aside></div>
      <div class="wrap"><details><summary>Periodic table</summary>${ptable()}</details></div>`;
    const next = () => {
      const t = pool[Math.floor(Math.random() * pool.length)]; let p, n = 0; do p = t.gen(); while (p.q === last && n++ < 20); last = p.q;
      show(t, p, next);
    };
    next();
  }
  function show(t, p, next) {
    let over = false, seen = false; const box = $('#prob');
    const drawDots = () => { const n = count(t.id); $('#dots').innerHTML = dots(n) + `<span>${n >= GOAL ? 'Topic finished. Keep going if you like.' : `${n} of ${GOAL} right in ${t.name.toLowerCase().replace('graham', 'Graham').replace(/boyle.*/, 'gas laws').replace('gibbs', 'Gibbs').replace(/\bph\b/, 'pH').replace('poh', 'pOH').replace('ice', 'ICE').replace(/\bq and k\b/, 'Q and K').replace('stp', 'STP')}`}</span>`; };
    drawDots();
    const vid = VIDEOS[t.id];
    $('#rule').innerHTML = `<h2>${t.name}</h2><p>${t.rule}</p><p>Textbook section ${t.sec}</p>${vid ? `<p class="watch">Need a refresher? <a href="${esc(vid[1])}" target="_blank" rel="noopener">Watch: ${esc(vid[0])}</a> <span class="vh">(opens Khan Academy)</span></p>` : ''}`;
    const input = p.c ? `<div class="choices">${p.c.map((c, i) => `<button type="button" data-i="${i}">${c}</button>`).join('')}</div>`
      : p.co ? `<div class="coef">${p.sp.map((f, i) => `${i === p.nr ? '<span>→</span>' : i ? '<span>+</span>' : ''}<label><input type="text" inputmode="numeric" autocomplete="off" id="co${i}" aria-label="Coefficient for ${f}"><span>${F(f)}</span></label>`).join('')}</div>`
      : `<div class="row"><label for="ans">Answer</label><input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${p.ph || ''}">${p.u ? `<span>${p.u}</span>` : ''}</div>`;
    box.innerHTML = `<form id="form"><div class="q">${p.q}</div>${input}<div class="row">${p.c ? '' : '<button class="btn" id="check">Check</button>'}<button type="button" class="btn alt" id="hint">Hint</button><button type="button" class="btn alt" id="steps">Show steps</button><button type="button" class="btn alt" id="next">New problem</button></div></form><p class="fb" id="fb" role="status"></p><div id="sol"></div>`;
    const fb = (m, c) => { $('#fb').className = 'fb ' + c; $('#fb').innerHTML = m; };
    const steps = () => { $('#sol').innerHTML = `<div class="steps"><h2>Steps</h2><ol>${p.s.map(x => `<li>${x}</li>`).join('')}</ol></div>`; $('#steps').hidden = true; };
    const right = () => {
      over = true; if (!seen) { done[t.id] = (done[t.id] || 0) + 1; save(); drawDots(); }
      if (!seen) cheer();
      fb(seen ? 'Correct. Try a new one without the steps to earn a dot.' : 'Correct!', 'ok'); steps(); $('#hint').hidden = true; if ($('#check')) $('#check').hidden = true;
      const n = $('#next'); n.textContent = 'Next problem'; n.classList.remove('alt'); n.focus({ preventScroll: true });
    };
    $('#form').onsubmit = e => {
      e.preventDefault(); if (over || p.c) return;
      const r = check(p, p.co ? p.sp.map((_, i) => $('#co' + i).value.trim()) : $('#ans').value);
      if (r.ok) right(); else fb(r.ok === null ? r.msg : 'Not yet. ' + (r.msg || 'Try again, or use the hint.'), 'no');
    };
    box.querySelectorAll('.choices button').forEach(b => b.onclick = () => {
      if (over) return; const i = +b.dataset.i;
      if (i === p.ci) { b.classList.add('yes'); right(); } else { b.classList.add('no'); seen = true; over = true; box.querySelector(`[data-i="${p.ci}"]`).classList.add('yes'); fb('Not this time. Read the steps, then try a new one.', 'no'); steps(); }
      box.querySelectorAll('.choices button').forEach(x => x.disabled = true);
    });
    $('#hint').onclick = () => fb('Hint: ' + p.h, '');
    $('#steps').onclick = () => { seen = true; steps(); };
    $('#next').onclick = () => { next(); const f = $('#ans') || $('#co0'); if (f) f.focus({ preventScroll: true }); $('#prob').scrollIntoView({ block: 'nearest' }); };
  }

  /* ----- reference ----- */
  const spot = z => {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8]; if (z <= 18) return [3, z <= 12 ? z - 10 : z];
    if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36];
    if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 54]; if (z <= 86) return [6, z - 68];
    if (z <= 88) return [7, z - 86]; if (z <= 103) return [10, z - 86]; return [7, z - 100];
  };
  const ptable = () => `<div class="scroll" tabindex="0" role="region" aria-label="Periodic table"><div class="pt">${ELEMENTS.map(e => { const [r, c] = spot(e.z); return `<div style="grid-row:${r};grid-column:${c}" title="${e.n}">${e.z}<b>${e.s}</b>${e.m}</div>`; }).join('')}<div class="mark" style="grid-row:6;grid-column:3">57–71</div><div class="mark" style="grid-row:7;grid-column:3">89–103</div><div class="mark" style="grid-row:8;grid-column:1;height:6px"></div></div></div>`;
  const tbl = (h, r) => `<section><h2>${h}</h2><table>${r.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table></section>`;
  function reference() {
    main.innerHTML = `<div class="wrap page"><h1>Reference</h1><p>Problems on this site use these values, with atomic masses rounded to 0.01 g/mol. An answer within about 1% is marked right unless the topic is about sig figs.</p><h2>Periodic table</h2>${ptable()}<div class="refs">
    ${tbl('Constants', [['Avogadro’s number', '6.022 × 10<sup>23</sup> per mol'], ['Gas constant, R', '0.08206 L·atm/mol·K'], ['Speed of light, c', '2.998 × 10<sup>8</sup> m/s'], ['Planck’s constant, h', '6.626 × 10<sup>−34</sup> J·s'], ['Faraday’s constant', '96,485 C per mol e<sup>−</sup>'], ['Specific heat of water', '4.184 J/g·°C'], ['Molar volume at STP', '22.4 L/mol at 0 °C and 1 atm']])}
    ${tbl('Metric prefixes', [['kilo, k', '10<sup>3</sup>'], ['centi, c', '10<sup>−2</sup>'], ['milli, m', '10<sup>−3</sup>'], ['micro, µ', '10<sup>−6</sup>'], ['nano, n', '10<sup>−9</sup>']])}
    ${tbl('Conversions', [['Pressure', '1 atm = 760 torr = 760 mmHg = 101.3 kPa'], ['Temperature', 'K = °C + 273.15'], ['Length', '1 in = 2.54 cm'], ['Mass', '1 lb = 453.6 g'], ['Volume', '1 mL = 1 cm<sup>3</sup>'], ['Energy', '1 cal = 4.184 J']])}
    ${tbl('Common polyatomic ions', [['Ammonium', 'NH<sub>4</sub><sup>+</sup>'], ['Hydroxide', 'OH<sup>−</sup>'], ['Nitrate', 'NO<sub>3</sub><sup>−</sup>'], ['Acetate', 'CH<sub>3</sub>COO<sup>−</sup>'], ['Hydrogen carbonate', 'HCO<sub>3</sub><sup>−</sup>'], ['Carbonate', 'CO<sub>3</sub><sup>2−</sup>'], ['Sulfate', 'SO<sub>4</sub><sup>2−</sup>'], ['Phosphate', 'PO<sub>4</sub><sup>3−</sup>']])}
    ${tbl('Typing answers', [['6.02 × 10<sup>23</sup>', '6.02e23 or 6.02 x 10^23'], ['1.5 × 10<sup>−4</sup>', '1.5e-4 or 0.00015'], ['C<sub>2</sub>H<sub>6</sub>', 'C2H6']])}</div></div>`;
  }


  /* ----- quiz and test reviews (Study guides page) ----- */
  const NORM = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-', '−': '-', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  const norm = s => s.replace(/[⁰-⁹₀-₉⁺⁻−]/g, c => NORM[c] || c).toLowerCase().replace(/[\s^]/g, '');
  const textOk = (it, given) => {
    const g = norm(given); if (!g) return { ok: null, msg: 'Type an answer first.' };
    if (it.m === 'all') return { ok: it.ok.every(k => g.includes(k)) };
    if (it.m === 'any') return { ok: it.ok.some(k => g.includes(k)) };
    return { ok: it.ok.some(k => g === norm(k)) };
  };
  const CUR = {}, SCORE = {};
  const pickQ = ri => {
    const r = REVIEWS[ri], gens = r.gen || [];
    const useGen = gens.length && (!r.items.length || Math.random() < 0.75);
    return useGen ? gens[Math.floor(Math.random() * gens.length)]() : r.items[Math.floor(Math.random() * r.items.length)];
  };
  const qHtml = (it, ri) => {
    const id = `rv${ri}-${Math.random().toString(36).slice(2, 8)}`;
    const body = it.t === 'mc'
      ? `<div class="choices">${it.c.map((c, i) => `<button type="button" data-i="${i}">${esc(c)}</button>`).join('')}</div>`
      : `<div class="row"><label for="${id}">Answer</label><input type="text" id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false">${it.u ? `<span>${esc(it.u)}</span>` : ''}<button class="btn" type="button" data-check>Check</button></div>`;
    return `<div class="ritem" data-ri="${ri}"><p class="q">${esc(it.q)}</p>${body}<p class="fb" role="status"></p><div class="rbtns"><button class="btn alt" type="button" data-hint>Hint</button><button class="btn alt" type="button" data-steps>Show steps</button><button class="btn alt" type="button" data-next>Next question</button></div><div class="rsteps" hidden><h3>Steps</h3><p>${esc(it.s)}</p></div><p class="rvscore">Right this visit: ${SCORE[ri] || 0}</p></div>`;
  };
  const renderQ = ri => { const it = pickQ(ri); CUR[ri] = it; const box = document.querySelector(`.rvq[data-ri="${ri}"]`); if (box) box.innerHTML = qHtml(it, ri); };
  function reviewsHtml() {
    return `<section class="reviews"><h2>Quiz and test reviews</h2><p class="rvn">Choose a quiz or test to practice it. Each one has its own question bank, and math questions are randomly made, so you can keep practicing.</p><ul class="files">${REVIEWS.map((r, ri) => `<li><a href="#review-${ri}"><span>${esc(r.title)}</span><small>Practice</small></a></li>`).join('')}</ul></section>`;
  }
  function reviewPage(ri) {
    const r = REVIEWS[ri];
    main.innerHTML = `<div class="wrap page"><p class="crumb"><a href="#study-guides">Study guides</a> / Quiz review</p><h1>${esc(r.title)}</h1><p class="covers"><b>Covers:</b> ${esc(r.covers)}</p><div class="rvq" data-ri="${ri}"></div><p class="rvback"><a href="#study-guides">← Back to all quizzes and tests</a></p></div>`;
    renderQ(ri);
  }
  main.addEventListener('click', e => {
    const box = e.target.closest('.ritem'); if (!box) return;
    const ri = +box.dataset.ri, it = CUR[ri]; if (!it) return;
    const fb = (m, c) => { const f = box.querySelector('.fb'); f.className = 'fb ' + (c || ''); f.textContent = m; };
    if (e.target.closest('[data-next]')) return renderQ(ri);
    if (e.target.closest('[data-hint]')) return fb('Hint: ' + (it.h || 'Look back at the quiz topic.'), '');
    if (e.target.closest('[data-steps]')) { box.querySelector('.rsteps').hidden = false; return; }
    if (box.dataset.done) return;
    const score = () => { SCORE[ri] = (SCORE[ri] || 0) + 1; box.dataset.done = '1'; box.querySelector('.rvscore').textContent = 'Right this visit: ' + SCORE[ri]; };
    if (it.t === 'mc') {
      const b = e.target.closest('button[data-i]'); if (!b) return;
      const right = +b.dataset.i === it.i;
      b.classList.add(right ? 'yes' : 'no');
      if (!right) box.querySelector(`[data-i="${it.i}"]`).classList.add('yes');
      box.querySelectorAll('.choices button').forEach(x => x.disabled = true);
      if (right) { score(); fb('Correct!', 'ok'); cheer(); } else { fb('Not this time. The right answer is marked.', 'no'); }
      box.querySelector('.rsteps').hidden = false;
      return;
    }
    if (!e.target.closest('[data-check]')) return;
    const given = box.querySelector('input').value;
    const r = it.t === 'txt' ? textOk(it, given) : check({ a: it.a, tol: it.tol }, given);
    if (r.ok) { score(); fb('Correct!', 'ok'); cheer(); box.querySelector('.rsteps').hidden = false; }
    else fb(r.ok === null ? (r.msg || 'Type an answer first.') : 'Not yet. ' + (r.msg || 'Try again, or use the hint.'), 'no');
  });

  /* ----- moving between pages ----- */
  function go(e) {
    const h = location.hash.slice(1); if (h === 'main') return;
    let m, title = '';
    if ((m = h.match(/^practice-(.+)/)) && topics.some(t => t.id === m[1])) { practice(m[1]); title = topics.find(t => t.id === m[1]).name; }
    else if ((m = h.match(/^mix-(.+)/)) && UNITS.some(u => u.id === m[1])) { practice(m[1], true); title = 'Mixed practice'; }
    else if (h === 'assignments') { main.innerHTML = `<div class="wrap page"><h1>Assignments</h1>${list(upcoming, 'Nothing is posted right now.')}${past.length ? `<h2>Earlier assignments</h2>${list(past)}` : ''}</div>`; title = 'Assignments'; }
    else if (h === 'study-guides') { main.innerHTML = `<div class="wrap page"><h1>Study guides</h1>${list(guides, 'Nothing is posted right now.')}${reviewsHtml()}</div>`; title = 'Study guides'; }
    else if ((m = h.match(/^review-(\d+)$/)) && REVIEWS[+m[1]]) { reviewPage(+m[1]); title = REVIEWS[+m[1]].title; }
    else if (h === 'parents') { main.innerHTML = `<div class="wrap page"><h1>For parents</h1><p>This site has no student logins and collects no student information. Students practice here, and their progress is saved only in the browser on their own device.</p><p>Please send questions about the site or your student's work to the school office.</p></div>`; title = 'For parents'; }
    else if (h === 'reference') { reference(); title = 'Reference'; }
    else home();
    document.title = (title ? title + ' | ' : '') + SETTINGS.siteName;
    document.querySelectorAll('nav a').forEach(a => { const on = a.hash === '#' + h || a.hash === '#home' && !/^(assignments|study-guides|reference|parents)$/.test(h); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    if (e) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  const rb = $('#reset'); let armed = 0;
  rb.onclick = () => { if (!armed) { rb.textContent = 'Click again to clear it all'; armed = setTimeout(() => { armed = 0; rb.textContent = 'Clear my progress'; }, 4000); return; } clearTimeout(armed); armed = 0; done = {}; save(); rb.textContent = 'Progress cleared'; go(); };
  addEventListener('hashchange', go); go();
}
