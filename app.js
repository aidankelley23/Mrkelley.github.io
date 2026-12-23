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
  const KNIGHT = '<svg viewBox="0 0 80 96" aria-hidden="true" class="knight"><defs><radialGradient id="gSkin" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#ffe6cc"/><stop offset=".55" stop-color="#f5cba7"/><stop offset="1" stop-color="#cf8f62"/></radialGradient><linearGradient id="gHair" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#b07a50"/><stop offset=".45" stop-color="#7a4a2e"/><stop offset="1" stop-color="#4a2a18"/></linearGradient><radialGradient id="gBeard" cx="42%" cy="28%" r="75%"><stop offset="0" stop-color="#a86f45"/><stop offset=".6" stop-color="#7a4a2e"/><stop offset="1" stop-color="#43251a"/></radialGradient><linearGradient id="gCoat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e6eaee"/><stop offset="1" stop-color="#c3cad2"/></linearGradient></defs><ellipse cx="40" cy="92" rx="22" ry="3.5" fill="rgba(60,20,30,.25)"/><path d="M25 62 Q40 57 55 62 L58 94 L22 94 Z" fill="url(#gCoat)" stroke="#b9b2aa" stroke-width="1.4"/><path d="M34 58 L40 66 L46 58 Z" fill="#e9eef2"/><path d="M38 62 L42 62 L41 72 L40 75 L39 72 Z" fill="#7b1228"/><path d="M34 58 L38 70 M46 58 L42 70" fill="none" stroke="#b9b2aa" stroke-width="1"/><path d="M25 64 Q19 74 20 84" fill="none" stroke="#b9b2aa" stroke-width="8" stroke-linecap="round"/><path d="M25 64 Q19 74 20 84" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><g class="sword"><path d="M55 68 Q62 62 62 56" fill="none" stroke="#b9b2aa" stroke-width="9" stroke-linecap="round"/><path d="M55 68 Q62 62 62 56" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><rect x="63" y="36" width="5.5" height="14" rx="2.7" fill="url(#gSkin)" stroke="#d9a07a" stroke-width="1"/><ellipse cx="63.5" cy="56" rx="7" ry="7.5" fill="url(#gSkin)" stroke="#d9a07a" stroke-width="1"/><path d="M58 52 Q63 53.5 69 52 M58 56 Q63 57.5 69 56 M59 60 Q63 61 67 60" fill="none" stroke="#d9a07a" stroke-width="1" stroke-linecap="round"/></g><rect x="35" y="48" width="10" height="10" fill="url(#gSkin)"/><ellipse cx="22" cy="30" rx="3.5" ry="4.5" fill="url(#gSkin)" stroke="#d9a07a" stroke-width="1"/><ellipse cx="58" cy="30" rx="3.5" ry="4.5" fill="url(#gSkin)" stroke="#d9a07a" stroke-width="1"/><ellipse cx="40" cy="31" rx="20" ry="22" fill="url(#gSkin)" stroke="#d9a07a" stroke-width="1"/><path d="M17.5 32 Q11 4 40 2.5 Q67 3.5 62.5 32 Q60 17 52 13 Q42 15 32 12 Q22 15 17.5 32 Z" fill="url(#gHair)"/><ellipse cx="33" cy="11" rx="8" ry="2.6" fill="#fff" opacity=".22" transform="rotate(-12 33 11)"/><path d="M26 18 Q36 10 52 12" fill="none" stroke="#9a6540" stroke-width="2" stroke-linecap="round"/><ellipse cx="33" cy="31" rx="3.2" ry="4.2" fill="#2b2b3a"/><ellipse cx="47" cy="31" rx="3.2" ry="4.2" fill="#2b2b3a"/><circle cx="34.2" cy="29.6" r="1.2" fill="#fff"/><circle cx="31.8" cy="32.4" r=".5" fill="#fff" opacity=".7"/><circle cx="48.2" cy="29.6" r="1.2" fill="#fff"/><circle cx="45.8" cy="32.4" r=".5" fill="#fff" opacity=".7"/><path d="M29 24 Q33 22.5 37 24 M43 24 Q47 22.5 51 24" fill="none" stroke="#7a4a2e" stroke-width="1.6" stroke-linecap="round"/><path d="M40 36 Q39 38.5 40.6 39" fill="none" stroke="#b87a50" stroke-width="1.2" stroke-linecap="round"/><path d="M21 36 Q22 50 40 51 Q58 50 59 36 Q56 42 48 43 Q40 42 32 43 Q24 42 21 36 Z" fill="url(#gBeard)"/><path d="M34 41 Q40 38.5 46 41 Q43 43 40 42.5 Q37 43 34 41 Z" fill="#6b3d24"/><g transform="translate(0 3)"><path d="M33.5 41 Q40 50 46.5 41 Q40 44 33.5 41 Z" fill="#5a2a2a"/><path d="M34.5 41.5 Q40 43.6 45.5 41.5 Q40 42.8 34.5 41.5 Z" fill="#ffffff"/></g><circle cx="28" cy="39" r="2.6" fill="#f08a8a" opacity=".5"/><circle cx="52" cy="39" r="2.6" fill="#f08a8a" opacity=".5"/></svg>';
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
