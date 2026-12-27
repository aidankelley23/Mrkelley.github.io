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
  const KNIGHT = '<img class="knight" src="images/mr-face.png" alt="" aria-hidden="true">';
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
  const CHAP_ART = {"1": "<svg viewBox=\"0 0 80 80\"><g transform=\"rotate(-30 40 40)\"><rect x=\"6\" y=\"30\" width=\"68\" height=\"20\" rx=\"3\" fill=\"#fff\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 30V38M22 30V42M30 30V38M38 30V42M46 30V38M54 30V42M62 30V38\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>", "2": "<svg viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"40\" rx=\"32\" ry=\"12\" fill=\"none\" stroke=\"#7bc4ee\" stroke-width=\"2.5\"/><ellipse cx=\"40\" cy=\"40\" rx=\"32\" ry=\"12\" transform=\"rotate(60 40 40)\" fill=\"none\" stroke=\"#7bc4ee\" stroke-width=\"2.5\"/><ellipse cx=\"40\" cy=\"40\" rx=\"32\" ry=\"12\" transform=\"rotate(120 40 40)\" fill=\"none\" stroke=\"#7bc4ee\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"40\" r=\"7\" fill=\"#ffd27a\" stroke=\"#7b1228\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"40\" r=\"3.5\" fill=\"#7b1228\"/><circle cx=\"24\" cy=\"18\" r=\"3.5\" fill=\"#7b1228\"/><circle cx=\"16\" cy=\"58\" r=\"3.5\" fill=\"#7b1228\"/></svg>", "3": "<svg viewBox=\"0 0 80 80\"><path d=\"M4 40 Q12 22 20 40 T36 40 T52 40 T68 40 T76 40\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"18\" r=\"0\"/><path d=\"M14 62 Q22 52 30 62 T46 62 T62 62\" fill=\"none\" stroke=\"#7bc4ee\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "6": "<svg viewBox=\"0 0 80 80\"><path d=\"M40 16V66M26 66H54\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 26H64\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 40 Q16 52 22 40 Z\" fill=\"#ffd27a\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M58 40 Q64 52 70 40 Z\" fill=\"#ffd27a\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "7": "<svg viewBox=\"0 0 80 80\"><path d=\"M10 28 H60 M52 20 L60 28 L52 36\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M70 52 H20 M28 44 L20 52 L28 60\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"18\" cy=\"20\" r=\"5\" fill=\"#f2c2cf\"/><circle cx=\"62\" cy=\"62\" r=\"5\" fill=\"#7bc4ee\"/></svg>", "8": "<svg viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"32\" rx=\"18\" ry=\"22\" fill=\"#f2c2cf\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 54 Q36 62 42 70\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"28\" r=\"2\" fill=\"#fff\"/><circle cx=\"46\" cy=\"36\" r=\"2\" fill=\"#fff\"/></svg>", "9": "<svg viewBox=\"0 0 80 80\"><path d=\"M40 10 Q58 30 52 48 Q50 62 40 64 Q30 62 28 48 Q26 36 36 26 Q38 36 42 36 Q40 22 40 10 Z\" fill=\"#ff9a3c\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 40 Q48 50 44 58 Q42 62 40 62 Q36 62 36 58 Q34 50 40 40 Z\" fill=\"#ffd27a\"/></svg>", "10": "<svg viewBox=\"0 0 80 80\"><rect x=\"16\" y=\"20\" width=\"32\" height=\"32\" rx=\"5\" fill=\"#cfeaf9\" stroke=\"#7b1228\" stroke-width=\"2.5\"/><path d=\"M60 40 Q68 52 60 58 Q52 52 60 40 Z\" fill=\"#7bc4ee\" stroke=\"#7b1228\" stroke-width=\"2\"/><path d=\"M58 24 Q63 30 58 34 Q53 30 58 24 Z\" fill=\"#7bc4ee\"/></svg>", "11": "<svg viewBox=\"0 0 80 80\"><path d=\"M24 14 V58 Q24 68 34 68 H46 Q56 68 56 58 V14\" fill=\"rgba(200,235,255,.6)\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 40 H56 V58 Q56 68 46 68 H34 Q24 68 24 58 Z\" fill=\"#7bc4ee\"/><circle cx=\"34\" cy=\"50\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"44\" cy=\"56\" r=\"2\" fill=\"#fff\"/><circle cx=\"40\" cy=\"30\" r=\"2\" fill=\"#7b1228\"/><circle cx=\"48\" cy=\"26\" r=\"1.5\" fill=\"#7b1228\"/></svg>", "12": "<svg viewBox=\"0 0 80 80\"><path d=\"M46 8 L24 46 H38 L32 72 L58 34 H44 Z\" fill=\"#ffd27a\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg>", "13": "<svg viewBox=\"0 0 80 80\"><path d=\"M14 30 H66 M58 22 L66 30 L58 38 M66 50 H14 M22 42 L14 50 L22 58\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "14": "<svg viewBox=\"0 0 80 80\"><defs><linearGradient id=\"gPH\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#e0413a\"/><stop offset=\".5\" stop-color=\"#7bc4ee\"/><stop offset=\"1\" stop-color=\"#4b6fd1\"/></linearGradient></defs><rect x=\"8\" y=\"40\" width=\"64\" height=\"16\" rx=\"8\" fill=\"url(#gPH)\" stroke=\"#7b1228\" stroke-width=\"2\"/><path d=\"M40 12 Q50 26 50 32 Q50 38 40 38 Q30 38 30 32 Q30 26 40 12 Z\" fill=\"#7bc4ee\" stroke=\"#7b1228\" stroke-width=\"2\"/></svg>", "15": "<svg viewBox=\"0 0 80 80\"><path d=\"M16 18 H64 L58 66 H22 Z\" fill=\"rgba(200,235,255,.5)\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M30 14 L34 20 L30 26 L26 20 Z M44 12 L48 18 L44 24 L40 18 Z\" fill=\"#fff\" stroke=\"#7b1228\" stroke-width=\"2\"/><circle cx=\"34\" cy=\"46\" r=\"2.5\" fill=\"#7bc4ee\"/><circle cx=\"48\" cy=\"52\" r=\"2\" fill=\"#7bc4ee\"/></svg>", "16": "<svg viewBox=\"0 0 80 80\"><rect x=\"12\" y=\"26\" width=\"50\" height=\"28\" rx=\"4\" fill=\"#7bc4ee\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"62\" y=\"36\" width=\"6\" height=\"8\" rx=\"1\" fill=\"#7b1228\"/><path d=\"M20 40 H30 M25 35 V45 M44 40 H54\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "17": "<svg viewBox=\"0 0 80 80\"><circle cx=\"40\" cy=\"44\" r=\"24\" fill=\"#fff\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"35\" y=\"12\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#7b1228\"/><path d=\"M40 44 L52 32\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"44\" r=\"3\" fill=\"#7b1228\"/></svg>", "20": "<svg viewBox=\"0 0 80 80\"><path d=\"M26 14 H54 M26 66 H54 M30 14 Q30 40 40 40 Q50 40 50 14 M30 66 Q30 40 40 40 Q50 40 50 66\" fill=\"none\" stroke=\"#7b1228\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 22 H46 Q44 32 40 36 Q36 32 34 22 Z\" fill=\"#ffd27a\"/><path d=\"M34 58 Q40 48 46 58 Z\" fill=\"#ffd27a\"/></svg>"};
  const chOf = t => parseInt(t.sec, 10);
  const chapters = () => [...new Set(topics.map(chOf))].sort((x, y) => x - y);
  function home() {
    const fin = topics.filter(t => count(t.id) >= GOAL).length;
    main.innerHTML = START + `<div class="hero"><div class="wrap">${SETTINGS.announcement ? `<p class="note">${esc(SETTINGS.announcement)}</p>` : ''}<div class="table">
      <div class="intro"><h1>Pick a topic and practice</h1><p>Every problem is new, and you can see the steps for each one. Get ${GOAL} right to finish a tile. <b>${fin} of ${topics.length} finished.</b></p></div>
      ${chapters().map((n, i) => { const l = topics.filter(t => chOf(t) === n); return `<section class="unit" style="--c:${i + 1}"><details><summary><span class="art" aria-hidden="true">${CHAP_ART[n] || ''}</span><span class="tt"><span class="ttl">Chapter ${n}</span><span class="rm">${l.length} topic${l.length === 1 ? '' : 's'}</span></span></summary><ul class="topics">${l.map(t => `<li><a class="${count(t.id) >= GOAL ? 'done' : ''}" href="#practice-${t.id}"><b>${t.sym}</b><span>${t.name}</span><i aria-hidden="true">${dots(count(t.id))}</i></a></li>`).join('')}</ul><p><a class="mixlink" href="#mix-ch-${n}">Mix all of these</a></p></details></section>`; }).join('')}
      </div></div></div>
      <div class="wrap two"><section><h2>Assignments</h2>${list(upcoming.slice(0, 5), 'Nothing is posted right now.')}</section><section><h2>Study guides</h2>${list(guides.slice(0, 5), 'Nothing is posted right now.')}</section></div>`;
  }

  /* ----- practice ----- */
  let last = '';
  function practice(id, mix) {
    const chap = mix && /^ch-(\d+)$/.exec(id), unit = mix && !chap ? UNITS.find(u => u.id === id) : null;
    const pool = chap ? topics.filter(t => chOf(t) === +chap[1]) : mix ? topics.filter(t => t.unit === id) : topics.filter(t => t.id === id);
    if (!pool.length) return home();
    const u = chap ? { id, name: 'Chapter ' + chap[1] } : unit || UNITS.find(x => x.id === pool[0].unit), sibs = chap ? pool : topics.filter(t => t.unit === u.id);
    main.innerHTML = `<div class="wrap prac"><div>
      <p class="crumb"><a href="#topics">All topics</a> / ${u.name}</p><h1>${mix ? u.name + ', mixed' : pool[0].name}</h1><div class="dots" id="dots"></div>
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
  const LABS = [
    { name: 'Beaker', desc: 'Holds and pours liquids. It is not made for exact measurements.', svg: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M26 14 L26 56 Q26 66 36 66 L44 66 Q54 66 54 56 L54 14" fill="rgba(200,235,255,.5)" stroke="#3b7fb0" stroke-width="2.5"/><path d="M26 44 L54 44 L54 56 Q54 66 44 66 L36 66 Q26 66 26 56 Z" fill="#7bc4ee"/><path d="M22 14 H58" stroke="#3b7fb0" stroke-width="2.5" stroke-linecap="round"/><path d="M26 26 H32 M26 36 H32" stroke="#3b7fb0" stroke-width="1.5"/></svg>' },
    { name: 'Erlenmeyer flask', desc: 'Swirls and mixes liquids. The narrow neck helps keep spills in.', svg: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M34 12 V30 L20 62 Q18 68 25 68 H55 Q62 68 60 62 L46 30 V12 Z" fill="rgba(200,235,255,.5)" stroke="#3b7fb0" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 52 H54 L60 62 Q62 68 55 68 H25 Q18 68 20 62 Z" fill="#e8a0c0"/><path d="M31 12 H49" stroke="#3b7fb0" stroke-width="2.5" stroke-linecap="round"/></svg>' },
    { name: 'Graduated cylinder', desc: 'Measures the volume of a liquid accurately.', svg: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M30 12 V66 Q30 70 34 70 H46 Q50 70 50 66 V12" fill="rgba(200,235,255,.5)" stroke="#3b7fb0" stroke-width="2.5"/><path d="M31 40 V66 Q31 69 34 69 H46 Q49 69 49 66 V40 Z" fill="#7bc4ee"/><path d="M30 12 H50" stroke="#3b7fb0" stroke-width="2.5" stroke-linecap="round"/><path d="M30 24 H37 M30 32 H37 M30 48 H37 M30 56 H37" stroke="#3b7fb0" stroke-width="1.5"/></svg>' },
    { name: 'Test tube', desc: 'Holds small samples for reactions and quick tests.', svg: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M34 12 V56 Q34 68 40 68 Q46 68 46 56 V12" fill="rgba(200,235,255,.5)" stroke="#3b7fb0" stroke-width="2.5"/><path d="M34 40 V56 Q34 68 40 68 Q46 68 46 56 V40 Z" fill="#e8a0c0"/><path d="M30 12 H50" stroke="#3b7fb0" stroke-width="2.5" stroke-linecap="round"/></svg>' },
    { name: 'Bunsen burner', desc: 'Heats samples. Turning the air hole changes the flame from yellow to blue.', svg: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 26 Q33 16 40 6 Q40 15 44 18 Q46 11 46 4 Q53 15 46 26 Z" fill="#ff9a3c"/><path d="M40 24 Q37 18 40 13 Q41 18 43 19 Q42 22 40 24 Z" fill="#ffd27a"/><rect x="36" y="28" width="8" height="38" fill="#9aa0a8"/><rect x="34" y="44" width="12" height="4" fill="#6b7079"/><rect x="22" y="66" width="36" height="6" rx="2" fill="#7a7f88"/></svg>' },
    { name: 'Burette', desc: 'Delivers a measured amount of liquid, drop by drop, during a titration.', svg: '<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="36" y="10" width="8" height="52" rx="2" fill="rgba(200,235,255,.5)" stroke="#3b7fb0" stroke-width="2"/><rect x="37" y="30" width="6" height="31" fill="#7bc4ee"/><path d="M40 62 V70" stroke="#3b7fb0" stroke-width="2"/><circle cx="40" cy="74" r="2" fill="#7bc4ee"/><path d="M33 20 H37 M33 30 H37 M33 40 H37 M33 50 H37" stroke="#3b7fb0" stroke-width="1.2"/></svg>' }
  ];
  const POLY = [
    ['NH<sub>4</sub><sup>+</sup>', 'ammonium'], ['OH<sup>−</sup>', 'hydroxide'], ['NO<sub>3</sub><sup>−</sup>', 'nitrate'], ['NO<sub>2</sub><sup>−</sup>', 'nitrite'],
    ['SO<sub>4</sub><sup>2−</sup>', 'sulfate'], ['SO<sub>3</sub><sup>2−</sup>', 'sulfite'], ['PO<sub>4</sub><sup>3−</sup>', 'phosphate'], ['HPO<sub>4</sub><sup>2−</sup>', 'hydrogen phosphate'],
    ['H<sub>2</sub>PO<sub>4</sub><sup>−</sup>', 'dihydrogen phosphate'], ['CO<sub>3</sub><sup>2−</sup>', 'carbonate'], ['HCO<sub>3</sub><sup>−</sup>', 'hydrogen carbonate (bicarbonate)'], ['C<sub>2</sub>H<sub>3</sub>O<sub>2</sub><sup>−</sup>', 'acetate'],
    ['MnO<sub>4</sub><sup>−</sup>', 'permanganate'], ['CrO<sub>4</sub><sup>2−</sup>', 'chromate'], ['Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>', 'dichromate'], ['CN<sup>−</sup>', 'cyanide'],
    ['O<sub>2</sub><sup>2−</sup>', 'peroxide'], ['S<sub>2</sub>O<sub>3</sub><sup>2−</sup>', 'thiosulfate'], ['ClO<sub>4</sub><sup>−</sup>', 'perchlorate'], ['ClO<sub>3</sub><sup>−</sup>', 'chlorate'],
    ['ClO<sub>2</sub><sup>−</sup>', 'chlorite'], ['ClO<sup>−</sup>', 'hypochlorite']
  ];
  const ELEMS = ELEMENTS.filter(e => e.z <= 92 && ![43, 61, 85, 87].includes(e.z)).map(e => [e.n, e.s]);
  const UNIT_CARDS = [
    ['n', 'number of moles'], ['P', 'pressure'], ['atm', 'atmosphere, a unit of pressure'], ['torr', 'a unit of pressure (760 torr = 1 atm)'],
    ['kPa', 'kilopascal, a unit of pressure'], ['V', 'volume'], ['L', 'liter, a unit of volume'], ['mL', 'milliliter, a unit of volume'],
    ['T', 'temperature'], ['K', 'kelvin, a unit of temperature'], ['R', 'gas constant'], ['m', 'mass'],
    ['g', 'gram, a unit of mass'], ['kg', 'kilogram, a unit of mass'], ['mol', 'mole, the unit for an amount of substance'], ['M', 'molarity (moles per liter)'],
    ['q', 'heat'], ['J', 'joule, a unit of energy'], ['cal', 'calorie, a unit of energy'], ['s', 'second, a unit of time'],
    ['min', 'minute, a unit of time'], ['amu', 'atomic mass unit'], ['Z', 'atomic number'], ['A', 'mass number'],
    ['pH', 'measure of acidity'], ['K<sub>a</sub>', 'acid dissociation constant'], ['K<sub>sp</sub>', 'solubility product constant'], ['K<sub>eq</sub>', 'equilibrium constant'],
    ['(s)', 'solid'], ['(l)', 'liquid'], ['(g)', 'gas'], ['(aq)', 'dissolved in water'], ['STP', 'standard temperature and pressure'], ['ppm', 'parts per million']
  ];
  const DECKS = {
    poly: { key: 'poly', base: 'polyatomic', title: 'Polyatomic ions', intro: 'Click the card to flip it. One side has the formula and charge, and the other side has the name.', typeIntro: 'Read the name, then type the formula with its charge, such as SO4 2- or NH4+.', cards: POLY, reversible: false, promptIdx: 1, caseSensitive: false, typeLabel: 'formula' },
    elem: { key: 'elem', base: 'element-symbols', title: 'Element symbols', intro: 'The 88 elements that occur naturally. Click the card to flip it: one side has the element name, and the other side has its symbol.', typeIntro: 'Read the element name, then type its symbol. Capital and lowercase letters count.', cards: ELEMS, reversible: true, promptIdx: 0, caseSensitive: true, typeLabel: 'symbol' },
    units: { key: 'units', base: 'units', title: 'Units and symbols', intro: 'Click the card to flip it: one side has the symbol, and the other side has what it stands for.', typeIntro: 'Read what the symbol stands for, then type the symbol. Capital and lowercase letters count.', cards: UNIT_CARDS, reversible: true, promptIdx: 1, caseSensitive: true, typeLabel: 'symbol' }
  };
  const plainText = s => s.replace(/<[^>]+>/g, '').replace(/[−–⁻]/g, '-').replace(/⁺/g, '+').replace(/[\s^{}]/g, '');
  const sameAnswer = (typed, answer, cs) => { const f = s => cs ? plainText(s) : plainText(s).toLowerCase(); return f(typed) === f(answer); };
  const fcChrome = (d, typing) => {
    const deckNav = ['poly', 'elem', 'units'].map(k => `<a href="#${DECKS[k].base}${typing ? '-type' : ''}" ${k === d.key ? 'aria-current="page"' : ''}>${DECKS[k].title}</a>`).join('');
    const modeNav = `<a href="#${d.base}" ${!typing ? 'aria-current="page"' : ''}>Flip cards</a><a href="#${d.base}-type" ${typing ? 'aria-current="page"' : ''}>Type the answer</a>`;
    return `<p class="crumb"><a href="#topics">Practice</a> / ${d.title}</p><h1>${d.title}${typing ? ': type it in' : ' flashcards'}</h1><nav class="fdeck" aria-label="Flashcard decks">${deckNav}</nav><nav class="fdeck" aria-label="Flashcard mode">${modeNav}</nav>`;
  };
  function flashcards(d) {
    let deck = d.cards.slice(), i = 0, flip = false, rev = false;
    const draw = () => {
      const [f, b] = rev ? [deck[i][1], deck[i][0]] : deck[i];
      main.innerHTML = `<div class="wrap page">${fcChrome(d, false)}
        <button class="flash${flip ? ' back' : ''}" id="flash" aria-label="Flip card"><span>${flip ? b : f}</span></button>
        <div class="fnav"><button id="fprev" class="btn2">← Previous</button><span>${i + 1} of ${deck.length}</span><button id="fnext" class="btn2">Next →</button></div>
        <p class="fshuf">${d.reversible ? `<button id="frev" class="link">${rev ? 'Show the name first' : 'Show the symbol first'}</button> · ` : ''}<button id="fshuf" class="link">Shuffle the cards</button></p></div>`;
      $('#flash').onclick = () => { flip = !flip; draw(); };
      $('#fprev').onclick = () => { i = (i - 1 + deck.length) % deck.length; flip = false; draw(); };
      $('#fnext').onclick = () => { i = (i + 1) % deck.length; flip = false; draw(); };
      $('#fshuf').onclick = () => { deck = deck.slice().sort(() => Math.random() - 0.5); i = 0; flip = false; draw(); };
      if ($('#frev')) $('#frev').onclick = () => { rev = !rev; flip = false; draw(); };
      fcNav = e => {
        if (e.key === 'ArrowRight') $('#fnext').click();
        else if (e.key === 'ArrowLeft') $('#fprev').click();
        else if (e.key === 'ArrowUp') $('#flash').click();
        else return;
        e.preventDefault();
      };
    };
    draw();
  }
  function typeCards(d) {
    let deck = d.cards.slice(), i = 0, seq = 0;
    const draw = () => {
      const pair = deck[i], prompt = pair[d.promptIdx], answer = pair[1 - d.promptIdx];
      main.innerHTML = `<div class="wrap page">${fcChrome(d, true)}
        <div class="flash prompt"><span>${prompt}</span></div>
        <form id="tform" class="tform"><label for="tans">Type the ${d.typeLabel}</label><div class="trow"><input id="tans" class="tinput" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn2" type="submit">Check</button></div></form>
        <p id="tmsg" class="tmsg" aria-live="polite"></p>
        <div class="fnav"><button id="tprev" class="btn2">← Previous</button><span>${i + 1} of ${deck.length}</span><button id="tnext" class="btn2">Next →</button></div>
        <p class="fshuf"><button id="tshuf" class="link">Shuffle the cards</button></p></div>`;
      $('#tans').focus();
      $('#tform').onsubmit = e => {
        e.preventDefault(); const v = $('#tans').value; if (!v.trim()) return;
        const my = ++seq;
        if (sameAnswer(v, answer, d.caseSensitive)) {
          $('#tmsg').innerHTML = '<b class="good">Correct!</b>';
          setTimeout(() => { if (my === seq && $('#tform')) { i = (i + 1) % deck.length; draw(); } }, 900);
        } else {
          $('#tmsg').innerHTML = `<b class="bad">Not quite.</b> The answer is <b>${answer}</b>.`;
        }
      };
      $('#tprev').onclick = () => { seq++; i = (i - 1 + deck.length) % deck.length; draw(); };
      $('#tnext').onclick = () => { seq++; i = (i + 1) % deck.length; draw(); };
      $('#tshuf').onclick = () => { seq++; deck = deck.slice().sort(() => Math.random() - 0.5); i = 0; draw(); };
    };
    draw();
  }
  function welcome() {
    const tools = LABS.map(t => `<li class="lab"><div class="lab-pic">${t.svg}</div><b>${t.name}</b><span>${t.desc}</span></li>`).join('');
    const news = (window.NEWS || []).map(n => `<li><a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.title)}</b></a><span class="when">${esc(n.when)} · ${esc(n.source)}</span><p>${esc(n.summary)}</p></li>`).join('');
    main.innerHTML = `<div class="welcome wrap"><div class="wrow"><div class="wchar"><div class="bubble">Welcome to Mr. Kelley’s Chemistry website!</div><img class="mr-full" src="images/mr-kelley.png" alt="Cartoon of Mr. Kelley"></div><div class="wbox"><h1>Welcome to Mr. Kelley’s Chemistry class</h1><p>Practice the math we use all year. Get hints and worked steps when you need them, and find assignments and study guides here too.</p><a class="btn" href="#topics">Click here to start practicing</a></div></div></div>
      <div class="wrap two"><section><h2>Common lab tools</h2><ul class="labs">${tools}</ul></section><section><h2>Chemistry in the news</h2><ul class="news">${news}</ul><p class="when">Updated by hand, December 22, 2026.</p></section></div>`;
  }
  let fcNav = null;
  addEventListener('keydown', e => {
    if (!fcNav || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    fcNav(e);
  });
  function go(e) {
    const h = location.hash.slice(1); if (h === 'main') return;
    fcNav = null;
    let m, title = '';
    if ((m = h.match(/^practice-(.+)/)) && topics.some(t => t.id === m[1])) { practice(m[1]); title = topics.find(t => t.id === m[1]).name; }
    else if ((m = h.match(/^mix-(.+)/)) && (UNITS.some(u => u.id === m[1]) || /^ch-\d+$/.test(m[1]))) { practice(m[1], true); title = 'Mixed practice'; }
    else if (h === 'assignments') { main.innerHTML = `<div class="wrap page"><h1>Assignments</h1>${list(upcoming, 'Nothing is posted right now.')}${past.length ? `<h2>Earlier assignments</h2>${list(past)}` : ''}</div>`; title = 'Assignments'; }
    else if (h === 'study-guides') { main.innerHTML = `<div class="wrap page"><h1>Study guides</h1>${list(guides, 'Nothing is posted right now.')}${reviewsHtml()}</div>`; title = 'Study guides'; }
    else if ((m = h.match(/^review-(\d+)$/)) && REVIEWS[+m[1]]) { reviewPage(+m[1]); title = REVIEWS[+m[1]].title; }
    else if (h === 'parents') { main.innerHTML = `<div class="wrap page"><h1>For parents</h1><p>This site has no student logins and collects no student information. Students practice here, and their progress is saved only in the browser on their own device.</p><p>Please send questions about the site or your student's work to the school office.</p></div>`; title = 'For parents'; }
    else if (h === 'reference') { reference(); title = 'Reference'; }
    else if (h === 'polyatomic') flashcards(DECKS.poly);
    else if (h === 'polyatomic-type') typeCards(DECKS.poly);
    else if (h === 'element-symbols') flashcards(DECKS.elem);
    else if (h === 'element-symbols-type') typeCards(DECKS.elem);
    else if (h === 'units') flashcards(DECKS.units);
    else if (h === 'units-type') typeCards(DECKS.units);
    else if (h === 'topics') home();
    else welcome();
    document.title = (title ? title + ' | ' : '') + SETTINGS.siteName;
    document.querySelectorAll('nav a').forEach(a => { const on = a.hash === '#' + h || (a.hash === '#topics' && !/^(assignments|study-guides|reference|parents|home|polyatomic|element-symbols)/.test(h) || a.hash === '#polyatomic' && /^(polyatomic|element-symbols)/.test(h)); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    if (e) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  const rb = $('#reset'); let armed = 0;
  rb.onclick = () => { if (!armed) { rb.textContent = 'Click again to clear it all'; armed = setTimeout(() => { armed = 0; rb.textContent = 'Clear my progress'; }, 4000); return; } clearTimeout(armed); armed = 0; done = {}; save(); rb.textContent = 'Progress cleared'; go(); };
  addEventListener('hashchange', go); go();
}
