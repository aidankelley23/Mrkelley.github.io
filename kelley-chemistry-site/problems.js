/* Practice problems. Each topic has a gen() that builds a new random problem.
   Molar masses use the periodic table rounded to 0.01 g/mol. */

/* ---------- small helpers ---------- */
const MASS = {H:1.01,He:4.00,Li:6.94,Be:9.01,B:10.81,C:12.01,N:14.01,O:16.00,F:19.00,Ne:20.18,Na:22.99,Mg:24.31,Al:26.98,Si:28.09,P:30.97,S:32.06,Cl:35.45,Ar:39.95,K:39.10,Ca:40.08,Ti:47.87,Cr:52.00,Mn:54.94,Fe:55.85,Co:58.93,Ni:58.69,Cu:63.55,Zn:65.38,Br:79.90,Kr:83.80,Ag:107.87,Sn:118.71,I:126.90,Xe:131.29,Ba:137.33,Au:196.97,Pb:207.2};
const NA = 6.022e23, GASR = 0.08206;

// A number that remembers how it is written, so 2.50 stays 2.50
class Num { constructor(v, d) { this.v = +v.toFixed(d); this.s = v.toFixed(d); } valueOf() { return this.v; } toString() { return this.s.replace('-', '−'); } }
const num = (v, d) => new Num(+v, d);
const R = (lo, hi, d = 0) => num(lo + Math.random() * (hi - lo), d);
const pick = a => a[Math.floor(Math.random() * a.length)];
const flip = () => Math.random() < 0.5;
const sup = n => `<sup>${String(n).replace('-', '−')}</sup>`;
const sci = (x, n = 3) => { const [m, e] = Number(x).toExponential(n - 1).split('e'); return `${m.replace('-', '−')} × 10${sup(+e)}`; };
// Show a number with n significant figures
const sf = (x, n = 3) => {
  x = Number(x); if (x === 0) return '0';
  const a = Math.abs(x); if (a < 1e-3 || a >= 1e6) return sci(x, n);
  let s = x.toPrecision(n); if (s.includes('e')) s = String(Number(s));
  return s.replace('-', '−');
};
const fx = (x, d) => Number(x).toFixed(d).replace('-', '−');
const fr = (a, b) => `<span class="fr"><span>${a}</span><span class="vh"> over </span><span>${b}</span></span>`;
const F = f => f.replace(/(\d+)/g, '<sub>$1</sub>');              // H2O with subscripts
const ion = (f, c) => F(f) + sup(c);
const ans = (x, u, n = 3) => `<b>${sf(x, n)}${u ? ' ' + u : ''}</b>`;

// Count atoms in a formula, e.g. Ca(OH)2 -> {Ca:1,O:2,H:2}
function atoms(f) {
  const st = [{}]; const re = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g; let m, used = 0;
  while ((m = re.exec(f))) {
    used += m[0].length;
    if (m[1]) st[st.length - 1][m[1]] = (st[st.length - 1][m[1]] || 0) + (+m[2] || 1);
    else if (m[3]) st.push({});
    else { if (st.length < 2) return null; const g = st.pop(), k = +m[5] || 1; for (const e in g) st[st.length - 1][e] = (st[st.length - 1][e] || 0) + g[e] * k; }
  }
  return st.length === 1 && used === f.length && used ? st[0] : null;
}
const mm = f => +Object.entries(atoms(f)).reduce((t, [e, n]) => t + n * MASS[e], 0).toFixed(2);
const M2 = f => mm(f).toFixed(2);

// Balanced equations used in stoichiometry
const EQ = ['2 H2 + O2 -> 2 H2O', 'N2 + 3 H2 -> 2 NH3', 'CH4 + 2 O2 -> CO2 + 2 H2O', 'C3H8 + 5 O2 -> 3 CO2 + 4 H2O', '2 Al + 3 Cl2 -> 2 AlCl3', '4 Fe + 3 O2 -> 2 Fe2O3', '2 Na + Cl2 -> 2 NaCl', '2 Mg + O2 -> 2 MgO', 'Fe2O3 + 3 CO -> 2 Fe + 3 CO2', '4 NH3 + 5 O2 -> 4 NO + 6 H2O', '2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O', 'P4 + 5 O2 -> P4O10', '2 AgNO3 + CaCl2 -> 2 AgCl + Ca(NO3)2', 'Zn + 2 HCl -> ZnCl2 + H2', '2 KClO3 -> 2 KCl + 3 O2'];
const BAL = [...EQ, 'C5H12 + 8 O2 -> 5 CO2 + 6 H2O', '2 Al + 6 HCl -> 2 AlCl3 + 3 H2', '3 Mg + N2 -> Mg3N2', '2 H2O2 -> 2 H2O + O2', 'Al2(SO4)3 + 6 NaOH -> 2 Al(OH)3 + 3 Na2SO4', '2 K + 2 H2O -> 2 KOH + H2', 'CaC2 + 2 H2O -> Ca(OH)2 + C2H2', 'H3PO4 + 3 NaOH -> Na3PO4 + 3 H2O', 'C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O'];
const eq = s => { const [r, p] = s.split('->').map(x => x.split('+').map(t => { t = t.trim(); const m = t.match(/^(\d+) (.*)$/); return m ? { n: +m[1], f: m[2] } : { n: 1, f: t }; })); return { r, p, all: [...r, ...p] }; };
const showEq = e => { const j = a => a.map(t => (t.n > 1 ? t.n + ' ' : '') + F(t.f)).join(' + '); return `<span class="eq">${j(e.r)} → ${j(e.p)}</span>`; };
const RT = () => `(${GASR} L·atm/mol·K)`;

/* ---------- units (the columns on the home page) ---------- */
const UNITS = [
  { id: 'measurement', name: 'Measurement', ch: 'Ch. 1' },
  { id: 'atoms', name: 'Atoms and light', ch: 'Ch. 2–3' },
  { id: 'moles', name: 'Moles and formulas', ch: 'Ch. 6' },
  { id: 'solutions', name: 'Solutions', ch: 'Ch. 6, 11' },
  { id: 'stoichiometry', name: 'Reactions', ch: 'Ch. 7' },
  { id: 'gases', name: 'Gases', ch: 'Ch. 8' },
  { id: 'heat', name: 'Heat and energy', ch: 'Ch. 9–12' },
  { id: 'equilibrium', name: 'Equilibrium, acids', ch: 'Ch. 13–15' },
  { id: 'rates', name: 'Cells, rates, decay', ch: 'Ch. 16–20' }
];

const TOPICS = [];
const add = (unit, id, sym, name, sec, rule, gen) => TOPICS.push({ unit, id, sym, name, sec, rule, gen });

/* ================= MEASUREMENT ================= */
add('measurement', 'sig-figs', 'Sf', 'Counting sig figs', '1.5', 'Nonzero digits count. Zeros between them count. Leading zeros never count. Trailing zeros count only if there is a decimal point.', () => {
  const k = pick([0, 1, 2, 3, 4]); let s, n, why;
  const d = () => Math.ceil(Math.random() * 9);
  if (k === 0) { s = `0.00${d()}${d()}${d()}`; n = 3; why = 'The leading zeros only hold the decimal place, so they do not count.'; }
  if (k === 1) { s = `${d()}0${d()}.${d()}`; n = 4; why = 'The zero is between nonzero digits, so it counts.'; }
  if (k === 2) { s = `${d()}${d()}.${d()}00`; n = 5; why = 'There is a decimal point, so the trailing zeros count.'; }
  if (k === 3) { s = `${d()}${d()}000`; n = 2; why = 'There is no decimal point, so the trailing zeros are placeholders.'; }
  if (k === 4) { s = `0.0${d()}0${d()}0`; n = 4; why = 'Leading zeros do not count. The middle zero and the zero at the end do.'; }
  return { q: `How many significant figures are in <b>${s}</b>?`, a: n, u: 'sig figs', tol: 0, h: 'Start at the first nonzero digit and look at what comes after it.', s: [why, `<b>${n} significant figures</b>`] };
});
add('measurement', 'rounding', 'Ro', 'Math with sig figs', '1.5', 'Multiply or divide: match the fewest sig figs. Add or subtract: match the fewest decimal places.', () => {
  for (;;) {
    const mul = flip(); let a, b, raw, out, rule, op;
    if (mul) {
      a = R(1.1, 99, pick([1, 2])); b = R(1.1, 9.9, pick([1, 2, 3])); op = flip() ? '×' : '÷';
      const c = x => x.s.replace('.', '').replace(/^0+/, '').length, n = Math.min(c(a), c(b));
      raw = op === '×' ? a * b : a / b; out = raw.toPrecision(n);
      if (out.includes('e') || !out.includes('.') && /0$/.test(out)) continue;
      const u = 10 ** (Math.floor(Math.log10(raw)) - n + 1), f = raw / u % 1; if (Math.abs(f - 0.5) < 0.02) continue;
      rule = `${a} has ${c(a)} sig figs and ${b} has ${c(b)}, so the answer gets ${n}.`;
    } else {
      const da = pick([1, 2, 3]), db = pick([1, 2, 3]); if (da === db) continue;
      a = R(20, 99, da); b = R(1, 19, db); op = flip() ? '+' : '−'; const n = Math.min(da, db);
      raw = op === '+' ? a + b : a - b; out = raw.toFixed(n);
      if (Math.abs(raw * 10 ** n % 1 - 0.5) < 0.02) continue;
      rule = `${a} has ${da} decimal place${da > 1 ? 's' : ''} and ${b} has ${db}, so the answer gets ${n}.`;
    }
    return { q: `Calculate and round to the correct number of significant figures:<br><b class="big">${a} ${op} ${b}</b>`, sig: out, a: +out, u: '', h: mul ? 'Multiplying or dividing? Count sig figs in each number.' : 'Adding or subtracting? Count decimal places in each number.', s: [`The calculator shows ${+raw.toFixed(6)}.`, rule, `<b>${out}</b>`] };
  }
});
add('measurement', 'scientific-notation', 'Sn', 'Scientific notation', '1.4', 'One nonzero digit before the decimal point, then × 10 to a power. Small numbers have negative powers.', () => {
  const m = R(1.01, 9.99, 2), e = pick([-7, -6, -5, -4, -3, 3, 4, 5, 6, 7]), v = m * 10 ** e;
  const plain = e < 0 ? v.toFixed(2 - e) : Math.round(v).toLocaleString('en-US');
  const move = `The decimal point moves ${Math.abs(e)} places. The number is ${e < 0 ? 'less than 1, so the exponent is negative' : 'greater than 10, so the exponent is positive'}.`;
  return flip() ? { q: `Write <b>${plain}</b> in scientific notation.`, a: v, form: 'sci', tol: 0.0005, u: '', h: 'Count how many places the decimal point moves.', s: [move, `<b>${m} × 10${sup(e)}</b>`] }
    : { q: `Write <b>${m} × 10${sup(e)}</b> as an ordinary number.`, a: v, form: 'std', tol: 0.0005, u: '', h: 'A negative exponent makes the number smaller than 1.', s: [move, `<b>${plain}</b>`] };
});
add('measurement', 'metric-units', 'Mu', 'Metric conversions', '1.4', 'kilo = 1000, centi = 1/100, milli = 1/1000, micro = 10⁻⁶, nano = 10⁻⁹', () => {
  const P = [['k', 1e3], ['', 1], ['c', 1e-2], ['m', 1e-3], ['µ', 1e-6], ['n', 1e-9]]; const b = pick(['g', 'm', 'L']);
  let i, j; do { i = pick(P); j = pick(P); } while (i === j || Math.abs(Math.log10(i[1] / j[1])) > 6 || b !== 'm' && (i[0] === 'c' || j[0] === 'c' || i[0] === 'n' || j[0] === 'n'));
  const v = R(1.1, 950, 1), a = v * i[1] / j[1], A = i[0] + b, B = j[0] + b;
  const step = (p, U, up) => up ? fr(`${sci(p[1], 1)} ${b}`, `1 ${U}`) : fr(`1 ${U}`, `${sci(p[1], 1)} ${b}`);
  return { q: `Convert <b>${v} ${A}</b> to ${B}.`, a, u: B, tol: 0.006, h: `Go through the base unit, ${b}.`, w: [[v * j[1] / i[1], 'The conversion factor is upside down. Which unit is bigger?']], s: [`${v} ${A}${i[0] ? ' × ' + step(i, A, 1) : ''}${j[0] ? ' × ' + step(j, B, 0) : ''}`, ans(a, B, 4)] };
});
add('measurement', 'unit-conversions', 'Uc', 'Dimensional analysis', '1.6', 'Multiply by fractions equal to 1 so the units you do not want cancel.', () => {
  const C = [['in', 'cm', 2.54, '1 in = 2.54 cm'], ['lb', 'g', 453.6, '1 lb = 453.6 g'], ['mi', 'km', 1.609, '1 mi = 1.609 km'], ['gal', 'L', 3.785, '1 gal = 3.785 L'], ['ft', 'm', 0.3048, '1 ft = 0.3048 m'], ['qt', 'L', 0.9464, '1 qt = 0.9464 L']];
  if (Math.random() < 0.65) {
    const [x, y, k, t] = pick(C), fwd = flip(), v = R(2, 90, 1), a = fwd ? v * k : v / k, A = fwd ? x : y, B = fwd ? y : x;
    return { q: `Convert <b>${v} ${A}</b> to ${B}. (${t})`, a, u: B, h: `Put ${A} on the bottom of the fraction so it cancels.`, w: [[fwd ? v / k : v * k, `Check your fraction. ${A} should be on the bottom so it cancels.`]], s: [`${v} ${A} × ${fwd ? fr(`${k} ${y}`, `1 ${x}`) : fr(`1 ${x}`, `${k} ${y}`)}`, ans(a, B)] };
  }
  const v = R(20, 75, 1), a = v * 1609 / 3600;
  return { q: `A car travels at <b>${v} mi/h</b>. What is its speed in m/s? (1 mi = 1609 m)`, a, u: 'm/s', h: 'Convert miles to meters, then hours to seconds (3600 s in 1 h).', w: [[v * 1609 / 60, 'That is meters per minute. There are 3600 seconds in an hour.']], s: [`${v} ${fr('mi', 'h')} × ${fr('1609 m', '1 mi')} × ${fr('1 h', '3600 s')}`, ans(a, 'm/s')] };
});
add('measurement', 'density', 'De', 'Density', '1.4', 'density = mass ÷ volume', () => {
  const [n, d] = pick([['aluminum', 2.70], ['copper', 8.96], ['iron', 7.87], ['lead', 11.3], ['ethanol', 0.789], ['gold', 19.3], ['mercury', 13.6]]), V = R(5, 60, 1), m = num(d * V, 1), k = pick([0, 1, 2]);
  if (k === 0) { const a = m / V; return { q: `A sample has a mass of <b>${m} g</b> and a volume of <b>${V} mL</b>. What is its density?`, a, u: 'g/mL', h: 'Divide mass by volume.', w: [[V / m, 'You divided volume by mass. Flip it.']], s: [`d = ${fr('m', 'V')} = ${fr(String(m) + ' g', String(V) + ' mL')}`, ans(a, 'g/mL')] }; }
  if (k === 1) { const a = d * V; return { q: `The density of ${n} is ${d} g/mL. What is the mass of <b>${V} mL</b> of ${n}?`, a, u: 'g', h: 'Rearrange to m = d × V.', w: [[V / d, 'Mass is density times volume.']], s: [`m = d × V = ${d} g/mL × ${V} mL`, ans(a, 'g')] }; }
  const a = m / d; return { q: `The density of ${n} is ${d} g/mL. What volume does <b>${m} g</b> of ${n} take up?`, a, u: 'mL', h: 'Rearrange to V = m ÷ d.', w: [[m * d, 'Volume is mass divided by density.']], s: [`V = ${fr('m', 'd')} = ${fr(String(m) + ' g', String(d) + ' g/mL')}`, ans(a, 'mL')] };
});
add('measurement', 'temperature', 'Te', 'Temperature scales', '1.6', 'K = °C + 273.15 &nbsp; °F = 1.8 × °C + 32', () => {
  const k = pick([0, 1, 2, 3]);
  if (k === 0) { const c = R(-80, 300), a = c + 273.15; return { q: `Convert <b>${c} °C</b> to kelvins.`, a, abs: 0.6, u: 'K', h: 'Add 273.15.', w: [[c - 273.15, 'Add 273.15, do not subtract it.']], s: [`K = ${c} + 273.15`, `<b>${fx(a, 0)} K</b>`] }; }
  if (k === 1) { const K = R(50, 600), a = K - 273.15; return { q: `Convert <b>${K} K</b> to degrees Celsius.`, a, abs: 0.6, u: '°C', h: 'Subtract 273.15.', w: [[K + 273.15, 'Subtract 273.15 to go from K to °C.']], s: [`°C = ${K} − 273.15`, `<b>${fx(a, 0)} °C</b>`] }; }
  if (k === 2) { const c = R(-30, 150), a = 1.8 * c + 32; return { q: `Convert <b>${c} °C</b> to degrees Fahrenheit.`, a, abs: 0.6, u: '°F', h: 'Multiply by 1.8 first, then add 32.', w: [[1.8 * (c + 32), 'Multiply by 1.8 before you add 32.']], s: [`°F = 1.8 × ${c} + 32`, `<b>${fx(a, 1)} °F</b>`] }; }
  const f = R(0, 212), a = (f - 32) / 1.8; return { q: `Convert <b>${f} °F</b> to degrees Celsius.`, a, abs: 0.6, u: '°C', h: 'Subtract 32 first, then divide by 1.8.', w: [[f / 1.8 - 32, 'Subtract 32 before you divide by 1.8.']], s: [`°C = ${fr(String(f) + ' − 32', '1.8')}`, `<b>${fx(a, 1)} °C</b>`] };
});
add('measurement', 'percent-error', 'Pe', 'Percent error', '1.5', 'percent error = |measured − accepted| ÷ accepted × 100%', () => {
  const [n, t, d, u] = pick([['the density of aluminum', 2.70, 2, 'g/mL'], ['the boiling point of ethanol', 78.4, 1, '°C'], ['the density of copper', 8.96, 2, 'g/mL'], ['the molar mass of a gas', 44.0, 1, 'g/mol'], ['the molar volume of a gas', 22.4, 1, 'L/mol']]);
  let x; do x = num(t * (0.85 + Math.random() * 0.3), d); while (Math.abs(x - t) / t < 0.02); const a = Math.abs(x - t) / t * 100;
  return { q: `A student measures ${n} as <b>${x} ${u}</b>. The accepted value is <b>${num(t, d)} ${u}</b>. What is the percent error?`, a, abs: 0.06, u: '%', h: 'Find the difference, then divide by the accepted value.', w: [[Math.abs(x - t) / x * 100, 'Divide by the accepted value, not the measured one.'], [a / 100, 'Multiply by 100 to make it a percent.']], s: [`${fr(`|${x} − ${num(t, d)}|`, num(t, d))} × 100%`, ans(a, '%')] };
});

/* ================= ATOMS AND LIGHT ================= */
add('atoms', 'atomic-particles', 'Pn', 'Protons, neutrons, electrons', '2.3', 'protons = atomic number &nbsp; neutrons = mass number − protons &nbsp; electrons = protons − charge', () => {
  const [s, Z, A, c, n] = pick([['Na', 11, 23, 1, 'sodium'], ['Cl', 17, 35, -1, 'chlorine'], ['Cl', 17, 37, -1, 'chlorine'], ['Ca', 20, 40, 2, 'calcium'], ['O', 8, 18, -2, 'oxygen'], ['Fe', 26, 56, 3, 'iron'], ['Al', 13, 27, 3, 'aluminum'], ['K', 19, 39, 1, 'potassium'], ['Br', 35, 81, -1, 'bromine'], ['Mg', 12, 24, 2, 'magnesium'], ['S', 16, 32, -2, 'sulfur'], ['Cu', 29, 63, 2, 'copper'], ['I', 53, 127, -1, 'iodine'], ['Ba', 56, 138, 2, 'barium']]);
  const w = pick(['neutrons', 'electrons', 'electrons']), a = w === 'neutrons' ? A - Z : Z - c, ch = (Math.abs(c) > 1 ? Math.abs(c) : '') + (c > 0 ? '+' : '−');
  return { q: `How many <b>${w}</b> are in the ion ${sup(A)}${s}${sup(ch)}?`, a, u: w, tol: 0, h: w === 'neutrons' ? 'The top left number is the mass number. Look up the atomic number.' : 'A positive ion has lost electrons. A negative ion has gained them.', w: w === 'electrons' ? [[Z + c, 'Check the sign of the charge. Positive means electrons were lost.'], [Z, 'That is the neutral atom. This is an ion.']] : [[A, 'That is the mass number, protons plus neutrons.']], s: [`${n[0].toUpperCase() + n.slice(1)} has atomic number ${Z}, so it has ${Z} protons.`, w === 'neutrons' ? `neutrons = ${A} − ${Z}` : `The charge is ${ch}, so electrons = ${Z} ${c > 0 ? '−' : '+'} ${Math.abs(c)}`, `<b>${a} ${w}</b>`] };
});
add('atoms', 'average-atomic-mass', 'Am', 'Average atomic mass', '2.3', 'average mass = sum of (fraction × isotope mass)', () => {
  const b = R(10, 120), g = pick([1, 2, 3]), m1 = num(b - R(0.01, 0.09, 2), 2), m2 = num(b + g - R(0.01, 0.09, 2), 2), p = R(15, 90, 1), q = num(100 - p, 1), a = (p * m1 + q * m2) / 100;
  return { q: `An element has two isotopes. One has mass <b>${m1} amu</b> and is <b>${p}%</b> abundant. The other has mass <b>${m2} amu</b> and is <b>${q}%</b> abundant. What is the average atomic mass?`, a, abs: 0.02, u: 'amu', h: 'Change each percent to a decimal, multiply by its mass, then add.', w: [[(m1 + m2) / 2, 'That is a plain average. Weight each mass by its abundance.'], [a * 100, 'Change each percent to a decimal first.']], s: [`(${fx(p / 100, 3)} × ${m1}) + (${fx(q / 100, 3)} × ${m2})`, `= ${fx(p * m1 / 100, 3)} + ${fx(q * m2 / 100, 3)}`, `<b>${fx(a, 2)} amu</b>`] };
});
add('atoms', 'wavelength-frequency', 'Wf', 'Wavelength and frequency', '3.1', 'c = λν, with c = 2.998 × 10⁸ m/s', () => {
  const c = 2.998e8;
  if (flip()) { const l = R(380, 750), a = c / (l * 1e-9); return { q: `Light has a wavelength of <b>${l} nm</b>. What is its frequency?`, a, u: 'Hz', h: 'Change nm to m first (1 nm = 10⁻⁹ m).', w: [[c / l, 'Change nanometers to meters first.']], s: [`λ = ${l} nm = ${sci(l * 1e-9)} m`, `ν = ${fr('c', 'λ')} = ${fr('2.998 × 10⁸ m/s', sci(l * 1e-9) + ' m')}`, ans(a, 'Hz')] }; }
  const f = R(4, 7.9, 2), a = c / (f * 1e14) * 1e9; return { q: `Light has a frequency of <b>${f} × 10${sup(14)} Hz</b>. What is its wavelength in nm?`, a, u: 'nm', h: 'Solve c = λν for λ, then change m to nm.', w: [[a / 1e9, 'That is in meters. The question asks for nm.']], s: [`λ = ${fr('c', 'ν')} = ${fr('2.998 × 10⁸ m/s', `${f} × 10${sup(14)} Hz`)} = ${sci(a * 1e-9)} m`, `Multiply by 10⁹ nm/m: ${ans(a, 'nm')}`] };
});
add('atoms', 'photon-energy', 'Ep', 'Energy of a photon', '3.1', 'E = hν = hc/λ, with h = 6.626 × 10⁻³⁴ J·s', () => {
  const h = 6.626e-34, c = 2.998e8;
  if (flip()) { const f = R(1.1, 9.9, 2), e = pick([13, 14, 15]), a = h * f * 10 ** e; return { q: `What is the energy of one photon with a frequency of <b>${f} × 10${sup(e)} Hz</b>?`, a, u: 'J', h: 'Use E = hν.', s: [`E = (6.626 × 10⁻³⁴ J·s)(${f} × 10${sup(e)} s⁻¹)`, ans(a, 'J')] }; }
  const l = R(300, 750), a = h * c / (l * 1e-9); return { q: `What is the energy of one photon of light with a wavelength of <b>${l} nm</b>?`, a, u: 'J', h: 'Change nm to m, then use E = hc/λ.', w: [[h * c / l, 'Change nanometers to meters first.']], s: [`λ = ${sci(l * 1e-9)} m`, `E = ${fr('(6.626 × 10⁻³⁴ J·s)(2.998 × 10⁸ m/s)', sci(l * 1e-9) + ' m')}`, ans(a, 'J')] };
});

/* ================= MOLES AND FORMULAS ================= */
const CPD = ['H2O', 'CO2', 'NaCl', 'CaCO3', 'NH3', 'H2SO4', 'C6H12O6', 'NaOH', 'CaCl2', 'Fe2O3', 'KNO3', 'MgSO4', 'C3H8', 'Al2O3', 'Mg(OH)2', 'Ca(NO3)2', '(NH4)2SO4', 'Na2CO3', 'KMnO4', 'C2H5OH'];
const mmSteps = f => Object.entries(atoms(f)).map(([e, n]) => `${e}: ${n} × ${MASS[e].toFixed(2)} = ${(n * MASS[e]).toFixed(2)}`).join('<br>');
add('moles', 'molar-mass', 'Mm', 'Molar mass', '6.1', 'Add the atomic masses of every atom in the formula.', () => {
  const f = pick([...CPD, 'Al2(SO4)3', 'Ca3(PO4)2', 'NaHCO3', 'CuSO4', 'AgNO3', 'C12H22O11', 'Pb(NO3)2', 'K2CrO4']);
  return { q: `What is the molar mass of <b>${F(f)}</b>?`, a: mm(f), tol: 0.002, u: 'g/mol', h: f.includes('(') ? 'The number after the parentheses multiplies everything inside.' : 'Count each kind of atom, then multiply by its atomic mass.', s: [mmSteps(f), `Total: <b>${M2(f)} g/mol</b>`] };
});
add('moles', 'grams-moles', 'Gm', 'Grams and moles', '6.1', 'moles = grams ÷ molar mass', () => {
  const f = pick(CPD), M = mm(f);
  if (flip()) { const g = R(5, 250, 1), a = g / M; return { q: `How many moles are in <b>${g} g</b> of ${F(f)}?`, a, u: 'mol', h: `Find the molar mass of ${F(f)}, then divide.`, w: [[g * M, 'Divide by the molar mass to go from grams to moles.']], s: [`Molar mass of ${F(f)} = ${M2(f)} g/mol`, `${g} g × ${fr('1 mol', M2(f) + ' g')}`, ans(a, 'mol')] }; }
  const n = R(0.1, 6, 2), a = n * M; return { q: `What is the mass of <b>${n} mol</b> of ${F(f)}?`, a, tol: 0.012, u: 'g', h: `Find the molar mass of ${F(f)}, then multiply.`, w: [[n / M, 'Multiply by the molar mass to go from moles to grams.']], s: [`Molar mass of ${F(f)} = ${M2(f)} g/mol`, `${n} mol × ${fr(M2(f) + ' g', '1 mol')}`, ans(a, 'g')] };
});
add('moles', 'avogadro', 'Av', 'Moles and particles', '6.1', '1 mol = 6.022 × 10²³ particles', () => {
  const f = pick(['H2O', 'CO2', 'NH3', 'CH4', 'C6H12O6', 'O2', 'N2']), M = mm(f), k = pick([0, 1, 2]);
  if (k === 0) { const n = R(0.1, 8, 2), a = n * NA; return { q: `How many molecules are in <b>${n} mol</b> of ${F(f)}?`, a, u: 'molecules', h: 'Multiply by Avogadro’s number.', w: [[n / NA, 'Multiply by Avogadro’s number to go from moles to molecules.']], s: [`${n} mol × ${fr('6.022 × 10²³ molecules', '1 mol')}`, ans(a, 'molecules')] }; }
  if (k === 1) { const x = R(1.1, 9.9, 2), e = pick([22, 23, 24]), a = x * 10 ** e / NA; return { q: `How many moles are in <b>${x} × 10${sup(e)}</b> molecules of ${F(f)}?`, a, u: 'mol', h: 'Divide by Avogadro’s number.', s: [`${x} × 10${sup(e)} molecules × ${fr('1 mol', '6.022 × 10²³ molecules')}`, ans(a, 'mol')] }; }
  const g = R(2, 90, 1), a = g / M * NA; return { q: `How many molecules are in <b>${g} g</b> of ${F(f)}?`, a, u: 'molecules', h: 'Two steps: grams to moles, then moles to molecules.', w: [[g * NA, 'Change grams to moles first.'], [g / M, 'That is moles. One more step to get molecules.']], s: [`${g} g × ${fr('1 mol', M2(f) + ' g')} × ${fr('6.022 × 10²³ molecules', '1 mol')}`, ans(a, 'molecules')] };
});
add('moles', 'percent-composition', 'Pc', 'Percent composition', '6.2', '% element = mass of element in 1 mol ÷ molar mass × 100%', () => {
  const f = pick(CPD), at = atoms(f), e = pick(Object.keys(at)), p = at[e] * MASS[e], a = p / mm(f) * 100;
  return { q: `What is the percent by mass of <b>${e}</b> in ${F(f)}?`, a, u: '%', h: `Find the mass of all the ${e} atoms in one mole, then divide by the molar mass.`, w: at[e] > 1 ? [[a / at[e], `There are ${at[e]} ${e} atoms in the formula. Count them all.`]] : [], s: [`Mass of ${e}: ${at[e]} × ${MASS[e].toFixed(2)} = ${p.toFixed(2)} g`, `Molar mass of ${F(f)} = ${M2(f)} g/mol`, `${fr(p.toFixed(2), M2(f))} × 100%`, ans(a, '%')] };
});
const pct = f => Object.entries(atoms(f)).map(([e, n]) => [e, n, num(n * MASS[e] / mm(f) * 100, 1)]);
add('moles', 'empirical-formula', 'Ef', 'Empirical formula', '6.2', 'Percent to grams, grams to moles, divide by the smallest, multiply until whole.', () => {
  const f = pick(['CH2O', 'P2O5', 'Fe2O3', 'C3H8', 'K2CrO4', 'CaCl2', 'NO2', 'Na2SO4', 'C2H6O', 'Al2O3', 'KClO3', 'Na2CO3', 'C3H4O3', 'MgCl2', 'AgNO3', 'SO3', 'CuSO4']), P = pct(f), ms = P.map(([e, , p]) => p / MASS[e]), lo = Math.min(...ms);
  const r = ms.map(x => x / lo), mult = Math.round(P[0][1] / r[0]);
  return { q: `A compound is ${P.map(([e, , p]) => `<b>${p}% ${e}</b>`).join(', ')} by mass. What is its empirical formula?`, f, ph: 'like CO2', h: 'Pretend you have 100 g, so each percent becomes grams.', s: [P.map(([e, , p], i) => `${e}: ${p} g ÷ ${MASS[e].toFixed(2)} g/mol = ${sf(ms[i], 4)} mol`).join('<br>'), `Divide by the smallest (${sf(lo, 4)}): ${P.map(([e], i) => `${e} ${r[i].toFixed(2)}`).join(', ')}`, ...(mult > 1 ? [`Multiply by ${mult} to get whole numbers.`] : []), `<b>${F(f)}</b>`] };
});
add('moles', 'molecular-formula', 'Mf', 'Molecular formula', '6.2', 'multiplier = molar mass ÷ empirical formula mass', () => {
  const [e, k, f] = pick([['CH2O', 6, 'C6H12O6'], ['CH', 6, 'C6H6'], ['CH2', 4, 'C4H8'], ['P2O5', 2, 'P4O10'], ['NO2', 2, 'N2O4'], ['HO', 2, 'H2O2'], ['C2H5', 2, 'C4H10'], ['CH3O', 2, 'C2H6O2'], ['C4H5N2O', 2, 'C8H10N4O2'], ['CH2O', 2, 'C2H4O2'], ['CH2', 3, 'C3H6'], ['CH', 2, 'C2H2'], ['C3H4O3', 2, 'C6H8O6'], ['CHO2', 2, 'C2H2O4']]), M = num(mm(f), 1);
  return { q: `A compound has the empirical formula <b>${F(e)}</b> and a molar mass of <b>${M} g/mol</b>. What is its molecular formula?`, f, ph: 'like C2H6', h: `First find the mass of one ${F(e)} unit.`, s: [`Mass of ${F(e)} = ${M2(e)} g/mol`, `${fr(M, M2(e))} ≈ ${k}`, `Multiply every subscript by ${k}: <b>${F(f)}</b>`] };
});

/* ================= SOLUTIONS ================= */
const SOL = ['NaCl', 'NaOH', 'KNO3', 'CaCl2', 'C6H12O6', 'KCl', 'MgSO4', 'CuSO4', 'Na2CO3'];
add('solutions', 'molarity', 'Mo', 'Molarity', '6.3', 'M = moles of solute ÷ liters of solution', () => {
  const f = pick(SOL), M = mm(f), k = pick([0, 1, 2]), V = R(100, 900);
  if (k === 0) { const n = R(0.05, 2, 3), a = n / V * 1000; return { q: `<b>${n} mol</b> of ${F(f)} is dissolved to make <b>${V} mL</b> of solution. What is the molarity?`, a, tol: 0.012, u: 'M', h: 'Volume must be in liters.', w: [[n / V, 'Change mL to L first.']], s: [`${V} mL = ${fx(V / 1000, 3)} L`, `M = ${fr(String(n) + ' mol', fx(V / 1000, 3) + ' L')}`, ans(a, 'M')] }; }
  if (k === 1) { const g = R(5, 90, 1), a = g / M / V * 1000; return { q: `<b>${g} g</b> of ${F(f)} is dissolved to make <b>${V} mL</b> of solution. What is the molarity?`, a, tol: 0.012, u: 'M', h: 'Change grams to moles and mL to L.', w: [[g / V * 1000, 'Change grams to moles first.'], [g / M / V, 'Change mL to L first.']], s: [`${g} g × ${fr('1 mol', M2(f) + ' g')} = ${sf(g / M, 4)} mol`, `M = ${fr(sf(g / M, 4) + ' mol', fx(V / 1000, 3) + ' L')}`, ans(a, 'M')] }; }
  const c = R(0.1, 2.5, 2), a = c * V / 1000 * M; return { q: `How many grams of ${F(f)} are needed to make <b>${V} mL</b> of a <b>${c} M</b> solution?`, a, tol: 0.012, u: 'g', h: 'Find moles with M × L, then change to grams.', w: [[c * V / 1000, 'That is moles. Change it to grams.'], [c * V * M, 'Change mL to L first.']], s: [`moles = ${c} M × ${fx(V / 1000, 3)} L = ${sf(c * V / 1000, 4)} mol`, `${sf(c * V / 1000, 4)} mol × ${fr(M2(f) + ' g', '1 mol')}`, ans(a, 'g')] };
});
add('solutions', 'dilution', 'Di', 'Dilution', '6.3', 'M₁V₁ = M₂V₂', () => {
  const f = pick(['HCl', 'NaOH', 'H2SO4', 'NaCl', 'HNO3']), c1 = R(3, 15, 1), c2 = R(0.1, 1.5, 2);
  if (flip()) { const V2 = R(100, 900), a = c2 * V2 / c1; return { q: `What volume of <b>${c1} M</b> ${F(f)} is needed to make <b>${V2} mL</b> of <b>${c2} M</b> ${F(f)}?`, a, tol: 0.012, u: 'mL', h: 'Solve M₁V₁ = M₂V₂ for V₁.', w: [[c1 * V2 / c2, 'The strong solution’s volume should be smaller. Check which M goes on the bottom.']], s: [`V₁ = ${fr('M₂V₂', 'M₁')} = ${fr(`(${c2} M)(${V2} mL)`, String(c1) + ' M')}`, ans(a, 'mL')] }; }
  const V1 = R(10, 90), V2 = R(200, 900), a = c1 * V1 / V2; return { q: `<b>${V1} mL</b> of <b>${c1} M</b> ${F(f)} is diluted to a total volume of <b>${V2} mL</b>. What is the new molarity?`, a, tol: 0.012, u: 'M', h: 'Solve M₁V₁ = M₂V₂ for M₂.', w: [[c1 * V1 / (V2 + V1), 'The total volume is already given. Do not add the two volumes.'], [c1 * V2 / V1, 'Diluting makes the molarity smaller. Check your fraction.']], s: [`M₂ = ${fr('M₁V₁', 'V₂')} = ${fr(`(${c1} M)(${V1} mL)`, String(V2) + ' mL')}`, ans(a, 'M')] };
});
add('solutions', 'mass-percent', 'Mp', 'Mass percent', '6.4', 'mass % = mass of solute ÷ mass of solution × 100%', () => {
  const f = pick(SOL), g = R(4, 60, 1), w = R(80, 500, 1);
  if (flip()) { const a = g / (g + w) * 100; return { q: `<b>${g} g</b> of ${F(f)} is dissolved in <b>${w} g</b> of water. What is the mass percent of ${F(f)}?`, a, u: '%', h: 'The mass of the solution includes the solute and the water.', w: [[g / w * 100, 'Divide by the mass of the whole solution, not just the water.']], s: [`Solution mass = ${g} + ${w} = ${fx(g + w, 1)} g`, `${fr(String(g) + ' g', fx(g + w, 1) + ' g')} × 100%`, ans(a, '%')] }; }
  const p = R(1, 20, 1), a = p * w / 100; return { q: `How many grams of ${F(f)} are in <b>${w} g</b> of a solution that is <b>${p}%</b> ${F(f)} by mass?`, a, tol: 0.012, u: 'g', h: 'Change the percent to a decimal and multiply.', s: [`${w} g × ${fr(p, '100')}`, ans(a, 'g')] };
});
add('solutions', 'molality', 'Ml', 'Molality', '11.4', 'm = moles of solute ÷ kilograms of solvent', () => {
  const f = pick(SOL), g = R(5, 90, 1), w = R(100, 900), a = g / mm(f) / w * 1000;
  return { q: `<b>${g} g</b> of ${F(f)} is dissolved in <b>${w} g</b> of water. What is the molality?`, a, tol: 0.012, u: 'm', h: 'Change grams of solute to moles and grams of water to kilograms.', w: [[g / mm(f) / (g + w) * 1000, 'Use the mass of the water only, not the whole solution.'], [a / 1000, 'Change grams of water to kilograms.'], [g / w * 1000, 'Change grams of solute to moles.']], s: [`${g} g × ${fr('1 mol', M2(f) + ' g')} = ${sf(g / mm(f), 4)} mol`, `m = ${fr(sf(g / mm(f), 4) + ' mol', fx(w / 1000, 3) + ' kg')}`, ans(a, 'm')] };
});
add('solutions', 'freezing-boiling-point', 'Fb', 'Freezing and boiling points', '11.4', 'ΔT<sub>f</sub> = iK<sub>f</sub>m &nbsp; ΔT<sub>b</sub> = iK<sub>b</sub>m', () => {
  const [f, i] = pick([['C6H12O6', 1], ['NaCl', 2], ['CaCl2', 3], ['KNO3', 2], ['C12H22O11', 1], ['MgCl2', 3]]), m = R(0.2, 3, 2), fz = flip(), k = fz ? 1.86 : 0.512, d = i * k * m, a = fz ? -d : 100 + d;
  return { q: `What is the ${fz ? 'freezing' : 'boiling'} point of a <b>${m} m</b> solution of ${F(f)} in water? (K<sub>${fz ? 'f' : 'b'}</sub> = ${k} °C/m. Assume any ions separate completely.)`, a, abs: fz ? Math.max(0.02, d * 0.01) : 0.05, u: '°C', h: 'Decide how many particles each formula unit makes. That is i.', w: [[d, fz ? 'The freezing point goes down from 0 °C, so it should be negative.' : 'That is the change. Add it to 100 °C.'], ...(i > 1 ? [[fz ? -k * m : 100 + k * m, `${F(f)} separates into ${i} ions, so i = ${i}.`]] : [])], s: [`${F(f)} makes ${i} particle${i > 1 ? 's' : ''} in water, so i = ${i}.`, `ΔT = ${i} × ${k} × ${m} = ${fx(d, 2)} °C`, fz ? `0 − ${fx(d, 2)} = <b>${fx(a, 2)} °C</b>` : `100 + ${fx(d, 2)} = <b>${fx(a, 2)} °C</b>`] };
});

/* ================= REACTIONS ================= */
add('stoichiometry', 'balancing', 'Be', 'Balancing equations', '7.1', 'Change coefficients only. Each side needs the same number of every atom.', () => {
  const e = eq(pick(BAL));
  const cnt = l => { const t = {}; l.forEach(x => { const a = atoms(x.f); for (const k in a) t[k] = (t[k] || 0) + a[k] * x.n; }); return t; };
  return { q: 'Balance this equation with the smallest whole numbers. Type 1 where no coefficient is needed.', co: e.all.map(t => t.n), sp: e.all.map(t => t.f), nr: e.r.length, h: 'Save any element that appears by itself, such as O₂, for last.', s: [`<b>${showEq(e)}</b>`, 'Atoms on each side: ' + Object.entries(cnt(e.r)).map(([k, v]) => `${k} ${v}`).join(', ')] };
});
const two = () => { const e = eq(pick(EQ)); let a, b; do { a = pick(e.all); b = pick(e.all); } while (a === b); return { e, a, b }; };
add('stoichiometry', 'mole-ratios', 'Mr', 'Mole ratios', '7.3', 'Use the coefficients: moles wanted ÷ moles given', () => {
  const { e, a: x, b: y } = two(), n = R(0.5, 12, 2), a = n * y.n / x.n;
  return { q: `${showEq(e)}How many moles of <b>${F(y.f)}</b> go with <b>${n} mol</b> of ${F(x.f)}?`, a, tol: 0.012, u: 'mol', h: `The ratio is ${y.n} mol ${F(y.f)} to ${x.n} mol ${F(x.f)}.`, w: [[n * x.n / y.n, 'The ratio is upside down. Put the given substance on the bottom.']], s: [`${n} mol ${F(x.f)} × ${fr(`${y.n} mol ${F(y.f)}`, `${x.n} mol ${F(x.f)}`)}`, ans(a, 'mol ' + F(y.f))] };
});
add('stoichiometry', 'mass-to-mass', 'Ms', 'Mass to mass', '7.3', 'grams → moles → mole ratio → grams', () => {
  const { e, a: x, b: y } = two(), g = R(5, 150, 1), a = g / mm(x.f) * y.n / x.n * mm(y.f), side = e.r.includes(x) === e.r.includes(y);
  const verb = side ? (e.r.includes(x) ? 'react with' : 'form along with') : e.r.includes(x) ? 'form from' : 'are needed to make';
  return { q: `${showEq(e)}How many grams of <b>${F(y.f)}</b> ${verb} <b>${g} g</b> of ${F(x.f)}?`, a, u: 'g', h: `Start by changing ${g} g of ${F(x.f)} to moles.`, w: [[g / mm(x.f) * mm(y.f), 'You left out the mole ratio from the balanced equation.'], [g * y.n / x.n, 'The ratio works for moles, not grams. Change grams to moles first.'], [g / mm(x.f) * x.n / y.n * mm(y.f), 'The mole ratio is upside down.'], [g / mm(x.f) * y.n / x.n, 'That is moles. Change it to grams.']], s: [`${g} g ${F(x.f)} × ${fr('1 mol', M2(x.f) + ' g')} × ${fr(`${y.n} mol ${F(y.f)}`, `${x.n} mol ${F(x.f)}`)} × ${fr(M2(y.f) + ' g', '1 mol')}`, ans(a, 'g ' + F(y.f))] };
});
add('stoichiometry', 'limiting-reactant', 'Lr', 'Limiting reactant', '7.4', 'Work out the product from each reactant. The smaller amount is what you get.', () => {
  for (;;) {
    const e = eq(pick(EQ)); if (e.r.length < 2) continue; const [A, B] = e.r, P = e.p[0], x = R(0.3, 3, 2) * 1;
    const g1 = num(x * A.n * mm(A.f), 1), g2 = num(x * B.n * mm(B.f) * pick([0.5, 0.65, 0.75, 1.3, 1.5, 1.9]), 1);
    const p1 = g1 / mm(A.f) * P.n / A.n, p2 = g2 / mm(B.f) * P.n / B.n; if (Math.abs(p1 / p2 - 1) < 0.1 || g1 < 1 || g2 < 1) continue;
    const L = p1 < p2 ? A : B, n = Math.min(p1, p2), a = n * mm(P.f);
    const s = [`From ${F(A.f)}: ${g1} g × ${fr('1 mol', M2(A.f) + ' g')} × ${fr(P.n, A.n)} = ${sf(p1)} mol ${F(P.f)}`, `From ${F(B.f)}: ${g2} g × ${fr('1 mol', M2(B.f) + ' g')} × ${fr(P.n, B.n)} = ${sf(p2)} mol ${F(P.f)}`, `${F(L.f)} gives less product, so <b>${F(L.f)} is limiting</b>.`];
    const intro = `${showEq(e)}<b>${g1} g</b> of ${F(A.f)} reacts with <b>${g2} g</b> of ${F(B.f)}.`;
    if (Math.random() < 0.4) return { q: String(intro) + ' Which one is the limiting reactant?', c: [F(A.f), F(B.f)], ci: L === A ? 0 : 1, h: 'The smaller mass is not always the limiting reactant. Work out the product from each.', s };
    return { q: intro + ` What is the most <b>${F(P.f)}</b> that can form, in grams?`, a, u: 'g', h: 'Do two mass to mass problems, one from each reactant. Keep the smaller answer.', w: [[Math.max(p1, p2) * mm(P.f), 'That comes from the reactant in excess. Use the smaller amount.'], [(p1 + p2) * mm(P.f), 'Do not add the two amounts. Keep the smaller one.']], s: [...s, `${sf(n)} mol × ${M2(P.f)} g/mol = ${ans(a, 'g ' + F(P.f))}`] };
  }
});
add('stoichiometry', 'percent-yield', 'Py', 'Percent yield', '7.4', 'percent yield = actual ÷ theoretical × 100%', () => {
  const e = eq(pick(EQ)), x = e.r[0], P = e.p[0];
  if (flip()) { const t = R(20, 200, 1), y = num(t * (0.5 + Math.random() * 0.45), 1), a = y / t * 100; return { q: `A reaction should make <b>${t} g</b> of ${F(P.f)}, but only <b>${y} g</b> is collected. What is the percent yield?`, a, u: '%', h: 'Actual goes on top.', w: [[t / y * 100, 'Put the actual yield on top.']], s: [`${fr(String(y) + ' g', String(t) + ' g')} × 100%`, ans(a, '%')] }; }
  const g = R(10, 90, 1), t = g / mm(x.f) * P.n / x.n * mm(P.f), y = num(t * (0.5 + Math.random() * 0.45), 1), a = y / t * 100;
  return { q: `${showEq(e)}<b>${g} g</b> of ${F(x.f)} reacts${e.r.length > 1 ? ' with plenty of ' + F(e.r[1].f) : ''}, and <b>${y} g</b> of ${F(P.f)} is collected. What is the percent yield?`, a, tol: 0.012, u: '%', h: `First find the theoretical yield of ${F(P.f)} from ${g} g of ${F(x.f)}.`, w: [[y / g * 100, 'Compare to the theoretical yield, not the starting mass.'], [t / y * 100, 'Put the actual yield on top.']], s: [`Theoretical: ${g} g × ${fr('1 mol', M2(x.f) + ' g')} × ${fr(P.n, x.n)} × ${fr(M2(P.f) + ' g', '1 mol')} = ${sf(t, 4)} g`, `${fr(String(y) + ' g', sf(t, 4) + ' g')} × 100%`, ans(a, '%')] };
});

/* ================= GASES ================= */
add('gases', 'pressure-units', 'Pu', 'Pressure units', '8.1', '1 atm = 760 torr = 760 mmHg = 101.3 kPa', () => {
  const U = [['atm', 1, 0.5, 3, 2], ['torr', 760, 300, 2000, 0], ['mmHg', 760, 300, 2000, 0], ['kPa', 101.3, 50, 300, 1]]; let x, y; do { x = pick(U); y = pick(U); } while (x[1] === y[1]);
  const v = R(x[2], x[3], x[4]), a = v / x[1] * y[1]; return { q: `Convert <b>${v} ${x[0]}</b> to ${y[0]}.`, a, u: y[0], h: `${x[1]} ${x[0]} equals ${y[1]} ${y[0]}.`, w: [[v * x[1] / y[1], 'The conversion factor is upside down.']], s: [`${v} ${x[0]} × ${fr(`${y[1]} ${y[0]}`, `${x[1]} ${x[0]}`)}`, ans(a, y[0])] };
});
add('gases', 'simple-gas-laws', 'Gl', 'Boyle, Charles, Gay-Lussac', '8.2', 'P₁V₁ = P₂V₂ &nbsp; V₁/T₁ = V₂/T₂ &nbsp; P₁/T₁ = P₂/T₂', () => {
  const k = pick([0, 1, 2]);
  if (k === 0) { const P1 = R(0.6, 3, 2), V1 = R(1, 20, 1), P2 = R(0.6, 5, 2), a = P1 * V1 / P2; return { q: `A gas has a volume of <b>${V1} L</b> at <b>${P1} atm</b>. What is its volume at <b>${P2} atm</b> if the temperature stays the same?`, a, tol: 0.012, u: 'L', h: 'Temperature is constant, so use Boyle’s law.', w: [[V1 * P2 / P1, 'When pressure goes up, volume goes down. Check your fraction.']], s: [`V₂ = ${fr('P₁V₁', 'P₂')} = ${fr(`(${P1} atm)(${V1} L)`, String(P2) + ' atm')}`, ans(a, 'L')] }; }
  const t1 = R(5, 60), t2 = R(80, 250), K1 = t1 + 273.15, K2 = t2 + 273.15, ch = k === 1, x = ch ? R(1, 20, 1) : R(0.8, 4, 2), a = x * K2 / K1, u = ch ? 'L' : 'atm', s = ch ? 'V' : 'P';
  return { q: ch ? `A balloon holds <b>${x} L</b> of gas at <b>${t1} °C</b>. What is its volume at <b>${t2} °C</b> if the pressure stays the same?` : `A sealed rigid tank is at <b>${x} atm</b> and <b>${t1} °C</b>. What is the pressure at <b>${t2} °C</b>?`, a, u, h: 'Change both temperatures to kelvins first.', w: [[x * t2 / t1, 'Change both temperatures to kelvins first.'], [x * K1 / K2, `When temperature goes up, ${ch ? 'volume' : 'pressure'} goes up. Check your fraction.`]], s: [`T₁ = ${fx(K1, 0)} K and T₂ = ${fx(K2, 0)} K`, `${s}₂ = ${s}₁ × ${fr('T₂', 'T₁')} = ${x} ${u} × ${fr(fx(K2, 0) + ' K', fx(K1, 0) + ' K')}`, ans(a, u)] };
});
add('gases', 'combined-gas-law', 'Cg', 'Combined gas law', '8.2', 'P₁V₁/T₁ = P₂V₂/T₂', () => {
  const P1 = R(0.7, 3, 2), V1 = R(1, 20, 1), t1 = R(5, 60), t2 = R(80, 250), P2 = R(0.7, 4, 2), K1 = t1 + 273.15, K2 = t2 + 273.15, a = P1 * V1 * K2 / (K1 * P2);
  return { q: `A gas has a volume of <b>${V1} L</b> at <b>${P1} atm</b> and <b>${t1} °C</b>. What is its volume at <b>${P2} atm</b> and <b>${t2} °C</b>?`, a, tol: 0.012, u: 'L', h: 'Change to kelvins, then solve for V₂.', w: [[P1 * V1 * t2 / (t1 * P2), 'Change both temperatures to kelvins first.']], s: [`T₁ = ${fx(K1, 0)} K and T₂ = ${fx(K2, 0)} K`, `V₂ = ${fr('P₁V₁T₂', 'T₁P₂')} = ${fr(`(${P1})(${V1})(${fx(K2, 0)})`, `(${fx(K1, 0)})(${P2})`)}`, ans(a, 'L')] };
});
add('gases', 'ideal-gas-law', 'Ig', 'Ideal gas law', '8.2', 'PV = nRT, with R = 0.08206 L·atm/mol·K', () => {
  const k = pick([0, 1, 2]), t = R(5, 120), K = t + 273.15, n = R(0.2, 4, 2), V = R(2, 40, 1), P = R(0.6, 5, 2), S = `T = ${t} + 273.15 = ${fx(K, 0)} K`;
  if (k === 0) { const a = n * GASR * K / V; return { q: `What is the pressure of <b>${n} mol</b> of gas in a <b>${V} L</b> container at <b>${t} °C</b>?`, a, tol: 0.012, u: 'atm', h: 'Change °C to K, then solve for P.', w: [[n * GASR * t / V, 'Change the temperature to kelvins first.']], s: [S, `P = ${fr('nRT', 'V')} = ${fr(`(${n} mol)${RT()}(${fx(K, 0)} K)`, String(V) + ' L')}`, ans(a, 'atm')] }; }
  if (k === 1) { const a = n * GASR * K / P; return { q: `What volume does <b>${n} mol</b> of gas take up at <b>${P} atm</b> and <b>${t} °C</b>?`, a, tol: 0.012, u: 'L', h: 'Change °C to K, then solve for V.', w: [[n * GASR * t / P, 'Change the temperature to kelvins first.']], s: [S, `V = ${fr('nRT', 'P')} = ${fr(`(${n} mol)${RT()}(${fx(K, 0)} K)`, String(P) + ' atm')}`, ans(a, 'L')] }; }
  const a = P * V / (GASR * K); return { q: `How many moles of gas are in a <b>${V} L</b> tank at <b>${P} atm</b> and <b>${t} °C</b>?`, a, tol: 0.012, u: 'mol', h: 'Change °C to K, then solve for n.', w: [[P * V / (GASR * t), 'Change the temperature to kelvins first.']], s: [S, `n = ${fr('PV', 'RT')} = ${fr(`(${P} atm)(${V} L)`, `${RT()}(${fx(K, 0)} K)`)}`, ans(a, 'mol')] };
});
add('gases', 'partial-pressure', 'Pp', 'Partial pressure', '8.3', 'P<sub>total</sub> = P<sub>A</sub> + P<sub>B</sub> + … &nbsp; P<sub>A</sub> = X<sub>A</sub> × P<sub>total</sub>', () => {
  const [A, B, C] = pick([['N2', 'O2', 'Ar'], ['He', 'Ne', 'O2'], ['CO2', 'N2', 'H2']]);
  if (flip()) { const T = R(700, 900), x = R(150, 350), y = R(100, 300), a = T - x - y; return { q: `A mixture of ${F(A)}, ${F(B)} and ${F(C)} has a total pressure of <b>${T} torr</b>. The partial pressure of ${F(A)} is <b>${x} torr</b> and of ${F(B)} is <b>${y} torr</b>. What is the partial pressure of ${F(C)}?`, a, abs: 1, u: 'torr', h: 'The partial pressures add up to the total.', w: [[T + x + y, 'Subtract the known pressures from the total.']], s: [`${T} − ${x} − ${y}`, `<b>${a} torr</b>`] }; }
  const n = R(0.5, 4, 2), m = R(0.5, 4, 2), P = R(1, 6, 2), a = n / (n + m) * P; return { q: `A tank holds <b>${n} mol</b> of ${F(A)} and <b>${m} mol</b> of ${F(B)} at a total pressure of <b>${P} atm</b>. What is the partial pressure of ${F(A)}?`, a, tol: 0.012, u: 'atm', h: 'Find the mole fraction first.', w: [[n / m * P, 'Divide by the total moles, not just the other gas.']], s: [`X = ${fr(n, `${n} + ${m}`)} = ${sf(n / (n + m))}`, `P = ${sf(n / (n + m))} × ${P} atm`, ans(a, 'atm')] };
});
add('gases', 'gas-stoichiometry', 'Gs', 'Gas stoichiometry at STP', '8.3', 'At STP (0 °C and 1 atm), 1 mol of gas = 22.4 L', () => {
  const [s, x, y] = pick([['2 KClO3 -> 2 KCl + 3 O2', 'KClO3', 'O2'], ['Zn + 2 HCl -> ZnCl2 + H2', 'Zn', 'H2'], ['2 H2O2 -> 2 H2O + O2', 'H2O2', 'O2'], ['CaCO3 -> CaO + CO2', 'CaCO3', 'CO2'], ['2 Mg + O2 -> 2 MgO', 'Mg', 'O2'], ['C3H8 + 5 O2 -> 3 CO2 + 4 H2O', 'C3H8', 'CO2'], ['2 Al + 6 HCl -> 2 AlCl3 + 3 H2', 'Al', 'H2'], ['2 Na + Cl2 -> 2 NaCl', 'Na', 'Cl2']]), e = eq(s), X = e.all.find(t => t.f === x), Y = e.all.find(t => t.f === y), r = e.r.includes(Y);
  if (flip()) { const g = R(2, 80, 1), a = g / mm(x) * Y.n / X.n * 22.4; return { q: `${showEq(e)}How many liters of <b>${F(y)}</b> at STP ${r ? 'react with' : 'form from'} <b>${g} g</b> of ${F(x)}?`, a, tol: 0.012, u: 'L', h: 'grams → moles → mole ratio → liters', w: [[g / mm(x) * 22.4, Y.n !== X.n ? 'You left out the mole ratio.' : 'Check your work.'], [g / mm(x) * Y.n / X.n, 'That is moles. Multiply by 22.4 L/mol.']], s: [`${g} g × ${fr('1 mol', M2(x) + ' g')} × ${fr(`${Y.n} mol ${F(y)}`, `${X.n} mol ${F(x)}`)} × ${fr('22.4 L', '1 mol')}`, ans(a, 'L')] }; }
  const V = R(2, 60, 1), a = V / 22.4 * X.n / Y.n * mm(x); return { q: `${showEq(e)}How many grams of <b>${F(x)}</b> ${r ? 'react with' : 'are needed to make'} <b>${V} L</b> of ${F(y)} at STP?`, a, tol: 0.012, u: 'g', h: 'liters → moles → mole ratio → grams', w: [[V / 22.4 * mm(x), Y.n !== X.n ? 'You left out the mole ratio.' : 'Check your work.']], s: [`${V} L × ${fr('1 mol', '22.4 L')} × ${fr(`${X.n} mol ${F(x)}`, `${Y.n} mol ${F(y)}`)} × ${fr(M2(x) + ' g', '1 mol')}`, ans(a, 'g')] };
});
add('gases', 'effusion', 'Ge', 'Graham’s law of effusion', '8.4', 'rate A ÷ rate B = √(M<sub>B</sub> ÷ M<sub>A</sub>)', () => {
  const G = ['H2', 'He', 'CH4', 'N2', 'O2', 'CO2', 'Ne', 'Ar', 'SO2', 'Cl2']; let A, B; do { A = pick(G); B = pick(G); } while (mm(A) >= mm(B) - 1); const a = Math.sqrt(mm(B) / mm(A));
  return { q: `How many times faster does <b>${F(A)}</b> effuse than <b>${F(B)}</b> at the same temperature?`, a, u: 'times', tol: 0.012, h: 'The lighter gas is faster, so the answer is greater than 1.', w: [[mm(B) / mm(A), 'Take the square root.'], [1 / a, 'The lighter gas is faster, so the ratio is greater than 1.']], s: [`√${fr(`${M2(B)} g/mol`, `${M2(A)} g/mol`)} = √${sf(mm(B) / mm(A))}`, ans(a, 'times faster')] };
});

/* ================= HEAT AND ENERGY ================= */
add('heat', 'specific-heat', 'Sh', 'Specific heat', '9.1', 'q = mcΔT, with ΔT = T<sub>final</sub> − T<sub>initial</sub>', () => {
  const [n, c] = pick([['water', 4.184], ['aluminum', 0.897], ['iron', 0.449], ['copper', 0.385], ['ethanol', 2.376], ['gold', 0.129]]), m = R(20, 400, 1), t1 = R(15, 30, 1), t2 = R(40, 75, 1), d = num(t2 - t1, 1), q = m * c * d, k = pick([0, 1, 2]);
  if (k === 0) return { q: `How much heat raises <b>${m} g</b> of ${n} from <b>${t1} °C</b> to <b>${t2} °C</b>? (c = ${c} J/g·°C)`, a: q, u: 'J', h: 'Find ΔT first.', w: [[m * c * t2, 'Use the change in temperature, not the final temperature.'], [q / 1000, 'That looks like kJ. The answer box wants J.']], s: [`ΔT = ${t2} − ${t1} = ${d} °C`, `q = (${m} g)(${c} J/g·°C)(${d} °C)`, ans(q, 'J')] };
  if (k === 1) { const Q = num(q, 0), a = Q / (m * c); return { q: `<b>${Q} J</b> of heat is added to <b>${m} g</b> of ${n}. How much does the temperature rise? (c = ${c} J/g·°C)`, a, u: '°C', h: 'Solve q = mcΔT for ΔT.', s: [`ΔT = ${fr('q', 'mc')} = ${fr(String(Q) + ' J', `(${m} g)(${c} J/g·°C)`)}`, ans(a, '°C')] }; }
  const Q = num(q, 0), a = Q / (m * d); return { q: `<b>${Q} J</b> of heat warms <b>${m} g</b> of a substance from <b>${t1} °C</b> to <b>${t2} °C</b>. What is its specific heat?`, a, u: 'J/g·°C', h: 'Solve q = mcΔT for c.', w: [[Q / (m * t2), 'Use the change in temperature, not the final temperature.']], s: [`ΔT = ${d} °C`, `c = ${fr('q', 'mΔT')} = ${fr(String(Q) + ' J', `(${m} g)(${d} °C)`)}`, ans(a, 'J/g·°C')] };
});
add('heat', 'calorimetry', 'Ca', 'Calorimetry', '9.2', 'heat lost by metal = heat gained by water', () => {
  const c = pick([0.897, 0.449, 0.385, 0.129, 0.233]), m = R(80, 200, 1), T = R(90, 100, 1), w = R(50, 100, 1), t = R(18, 25, 1), f = num((m * c * T + w * 4.184 * t) / (m * c + w * 4.184), 1), dw = num(f - t, 1), dm = num(T - f, 1), a = w * 4.184 * dw / (m * dm);
  return { q: `A <b>${m} g</b> piece of metal at <b>${T} °C</b> is dropped into <b>${w} g</b> of water at <b>${t} °C</b>. The final temperature is <b>${f} °C</b>. What is the specific heat of the metal? (c of water = 4.184 J/g·°C)`, a, tol: 0.015, u: 'J/g·°C', h: 'Find the heat the water gained. The metal lost the same amount.', s: [`Water gained: (${w} g)(4.184)(${dw} °C) = ${sf(w * 4.184 * dw, 4)} J`, `Metal cooled by ${T} − ${f} = ${dm} °C`, `c = ${fr(sf(w * 4.184 * dw, 4) + ' J', `(${m} g)(${dm} °C)`)}`, ans(a, 'J/g·°C')] };
});
add('heat', 'phase-changes', 'Hc', 'Heating curves', '10.3', 'Changing temperature: q = mcΔT &nbsp; Changing phase: q = mΔH', () => {
  const m = R(10, 150, 1), k = pick([0, 1, 2]);
  if (k === 0) { const [v, L] = pick([['melt', 334], ['boil', 2260]]), a = m * L / 1000; return { q: `How many kilojoules are needed to ${v} <b>${m} g</b> of ${v === 'melt' ? 'ice at 0 °C' : 'water at 100 °C'}? (ΔH<sub>${v === 'melt' ? 'fus' : 'vap'}</sub> = ${L} J/g)`, a, u: 'kJ', h: 'The temperature does not change during a phase change.', w: [[a * 1000, 'That is in joules. The question asks for kJ.']], s: [`q = (${m} g)(${L} J/g) = ${sf(m * L)} J`, ans(a, 'kJ')] }; }
  if (k === 1) { const t = R(20, 90), q1 = m * 334, q2 = m * 4.184 * t, a = (q1 + q2) / 1000; return { q: `How many kilojoules change <b>${m} g</b> of ice at 0 °C into water at <b>${t} °C</b>? (ΔH<sub>fus</sub> = 334 J/g, c = 4.184 J/g·°C)`, a, u: 'kJ', h: 'Two steps: melt the ice, then warm the water.', w: [[q1 / 1000, 'That only melts the ice. Now warm the water.'], [q2 / 1000, 'That only warms the water. The ice has to melt first.'], [a * 1000, 'That is in joules. The question asks for kJ.']], s: [`Melt: (${m})(334) = ${sf(q1, 4)} J`, `Warm: (${m})(4.184)(${t}) = ${sf(q2, 4)} J`, `Total = ${sf(q1 + q2, 4)} J = ${ans(a, 'kJ')}`] }; }
  const t = R(20, 90), d = 100 - t, q1 = m * 4.184 * d, q2 = m * 2260, a = (q1 + q2) / 1000; return { q: `How many kilojoules change <b>${m} g</b> of water at <b>${t} °C</b> into steam at 100 °C? (c = 4.184 J/g·°C, ΔH<sub>vap</sub> = 2260 J/g)`, a, u: 'kJ', h: 'Two steps: heat the water to 100 °C, then boil it.', w: [[q2 / 1000, 'That only boils the water. It has to reach 100 °C first.'], [q1 / 1000, 'That only heats the water. Now boil it.'], [a * 1000, 'That is in joules. The question asks for kJ.']], s: [`Heat: (${m})(4.184)(${d}) = ${sf(q1, 4)} J`, `Boil: (${m})(2260) = ${sf(q2, 4)} J`, `Total = ${sf(q1 + q2, 4)} J = ${ans(a, 'kJ')}`] };
});
add('heat', 'enthalpy-stoichiometry', 'Hr', 'Heat of reaction', '9.3', 'grams → moles → kJ, using ΔH for the equation as written', () => {
  const [s, H] = pick([['CH4 + 2 O2 -> CO2 + 2 H2O', 890], ['2 H2 + O2 -> 2 H2O', 572], ['C3H8 + 5 O2 -> 3 CO2 + 4 H2O', 2220], ['4 Fe + 3 O2 -> 2 Fe2O3', 1648], ['2 Mg + O2 -> 2 MgO', 1203]]), e = eq(s), x = e.r[0], g = R(3, 90, 1), a = g / mm(x.f) / x.n * H;
  return { q: `${showEq(e)}ΔH = −${H} kJ<br>How much heat is released when <b>${g} g</b> of ${F(x.f)} reacts?`, a, u: 'kJ released', sign: 1, h: `ΔH goes with ${x.n} mol of ${F(x.f)}.`, w: [...(x.n > 1 ? [[a * x.n, `The ΔH is for ${x.n} mol of ${F(x.f)}, not 1.`]] : []), [g * H, 'Change grams to moles first.']], s: [`${g} g × ${fr('1 mol', M2(x.f) + ' g')} × ${fr(`${H} kJ`, `${x.n} mol ${F(x.f)}`)}`, ans(a, 'kJ released')] };
});
add('heat', 'enthalpy-of-formation', 'Hf', 'Heats of formation', '9.3', 'ΔH° = Σ products − Σ reactants, each multiplied by its coefficient', () => {
  const H = { CO2: -393.5, H2O: -285.8, CH4: -74.6, C3H8: -103.8, C2H4: 52.4, C2H2: 227.4, NH3: -45.9, NO: 90.3, NO2: 33.2, CO: -110.5, SO2: -296.8, SO3: -395.7, Fe2O3: -824.2, O2: 0, N2: 0, H2: 0, Fe: 0 };
  const e = eq(pick(['CH4 + 2 O2 -> CO2 + 2 H2O', 'C3H8 + 5 O2 -> 3 CO2 + 4 H2O', 'C2H4 + 3 O2 -> 2 CO2 + 2 H2O', '2 C2H2 + 5 O2 -> 4 CO2 + 2 H2O', '2 NO + O2 -> 2 NO2', '2 CO + O2 -> 2 CO2', '2 SO2 + O2 -> 2 SO3', 'Fe2O3 + 3 CO -> 2 Fe + 3 CO2', '4 NH3 + 5 O2 -> 4 NO + 6 H2O']));
  const sum = l => l.reduce((t, x) => t + x.n * H[x.f], 0), P = sum(e.p), Q = sum(e.r), a = P - Q, raw = l => l.reduce((t, x) => t + H[x.f], 0), tm = l => l.map(x => `${x.n}(${fx(H[x.f], 1)})`).join(' + ');
  return { q: `${showEq(e)}Find ΔH° for this reaction. (ΔH<sub>f</sub>° in kJ/mol: ${e.all.map(x => `${F(x.f)} = ${H[x.f] ? fx(H[x.f], 1) : 0}`).join(', ')})`, a, abs: Math.max(0.6, Math.abs(a) * 0.003), u: 'kJ', h: 'Multiply each value by its coefficient. Elements in their normal form are 0.', w: [[-a, 'Take products minus reactants, not the other way around.'], [raw(e.p) - raw(e.r), 'Multiply each value by its coefficient.']], s: [`Products: ${tm(e.p)} = ${fx(P, 1)} kJ`, `Reactants: ${tm(e.r)} = ${fx(Q, 1)} kJ`, `${fx(P, 1)} − (${fx(Q, 1)}) = <b>${fx(a, 1)} kJ</b>`] };
});
add('heat', 'bond-energy', 'Bd', 'Bond energy', '9.4', 'ΔH = energy of bonds broken − energy of bonds formed', () => {
  const [r, b, f] = pick([['H2 + Cl2 -> 2 HCl', [[1, 'H–H', 436], [1, 'Cl–Cl', 243]], [[2, 'H–Cl', 432]]], ['H2 + Br2 -> 2 HBr', [[1, 'H–H', 436], [1, 'Br–Br', 190]], [[2, 'H–Br', 370]]], ['H2 + F2 -> 2 HF', [[1, 'H–H', 436], [1, 'F–F', 160]], [[2, 'H–F', 570]]], ['CH4 + Cl2 -> CH3Cl + HCl', [[1, 'C–H', 415], [1, 'Cl–Cl', 243]], [[1, 'C–Cl', 330], [1, 'H–Cl', 432]]], ['C2H4 + H2 -> C2H6', [[1, 'C=C', 611], [1, 'H–H', 436]], [[1, 'C–C', 345], [2, 'C–H', 415]]], ['N2 + 3 H2 -> 2 NH3', [[1, 'N≡N', 946], [3, 'H–H', 436]], [[6, 'N–H', 390]]]]);
  const S = l => l.reduce((t, x) => t + x[0] * x[2], 0), B = S(b), G = S(f), a = B - G, T = l => l.map(x => `${x[0]}(${x[2]})`).join(' + ');
  return { q: `${showEq(eq(r))}Estimate ΔH from bond energies, in kJ/mol: ${[...b, ...f].map(x => `${x[1]} = ${x[2]}`).join(', ')}.`, a, abs: 1, u: 'kJ', h: r.startsWith('N2') ? 'Each NH₃ has three N–H bonds, and there are two NH₃.' : 'Breaking bonds takes energy. Forming bonds releases it.', w: [[-a, 'Take broken minus formed, not the other way around.']], s: [`Bonds broken: ${T(b)} = ${B} kJ`, `Bonds formed: ${T(f)} = ${G} kJ`, `${B} − ${G} = <b>${fx(a, 0)} kJ</b>`] };
});
add('heat', 'free-energy', 'Gf', 'Gibbs free energy', '12.4', 'ΔG = ΔH − TΔS, with T in kelvins. Negative ΔG means spontaneous.', () => {
  let H, S, t, a; do { H = R(-200, 200, 1); S = R(-250, 250); t = R(0, 500); a = H - (t + 273.15) * S / 1000; } while (Math.abs(a) < 5 || Math.abs(S) < 20); const K = t + 273.15;
  return { q: `A reaction has ΔH = <b>${H} kJ</b> and ΔS = <b>${S} J/K</b>. What is ΔG at <b>${t} °C</b>?`, a, abs: Math.max(0.3, Math.abs(a) * 0.01), u: 'kJ', h: 'Change ΔS to kJ/K and the temperature to K.', w: [[H - K * S, 'Change ΔS from J/K to kJ/K first.'], [H - t * S / 1000, 'Change the temperature to kelvins first.'], [H + K * S / 1000, 'Check the sign of the TΔS part.']], s: [`T = ${fx(K, 0)} K and ΔS = ${fx(S / 1000, 3)} kJ/K`, `ΔG = ${H} − (${fx(K, 0)})(${fx(S / 1000, 3)})`, `${ans(a, 'kJ')}, so it is ${a < 0 ? '' : 'not '}spontaneous at this temperature.`] };
});

/* ================= EQUILIBRIUM AND ACIDS ================= */
const REV = ['N2 + 3 H2 -> 2 NH3', 'H2 + I2 -> 2 HI', 'N2O4 -> 2 NO2', '2 SO2 + O2 -> 2 SO3', 'PCl5 -> PCl3 + Cl2', 'CO + H2O -> CO2 + H2'];
const conc = f => `[${F(f)}]`, rev = e => showEq(e).replace('→', '⇌'), kx = e => fr(e.p.map(t => conc(t.f) + (t.n > 1 ? sup(t.n) : '')).join(''), e.r.map(t => conc(t.f) + (t.n > 1 ? sup(t.n) : '')).join(''));
const Qof = (e, c) => e.p.reduce((t, x) => t * c[x.f] ** x.n, 1) / e.r.reduce((t, x) => t * c[x.f] ** x.n, 1);
const plug = (e, c) => { const g = l => l.map(t => `(${c[t.f]})${t.n > 1 ? sup(t.n) : ''}`).join(''); return fr(g(e.p), g(e.r)); };
add('equilibrium', 'equilibrium-constant', 'Kc', 'Equilibrium constant', '13.2', 'K = products ÷ reactants, each raised to its coefficient', () => {
  const e = eq(pick(REV)), c = {}; e.all.forEach(t => c[t.f] = R(0.1, 1.5, 2)); const a = Qof(e, c), no = e.p.reduce((t, x) => t * c[x.f], 1) / e.r.reduce((t, x) => t * c[x.f], 1);
  return { q: `${rev(e)}At equilibrium, ${e.all.map(t => `${conc(t.f)} = <b>${c[t.f]} M</b>`).join(', ')}. What is K<sub>c</sub>? (All are gases.)`, a, tol: 0.015, u: '', h: 'Each coefficient becomes an exponent.', w: [[1 / a, 'Products go on top.'], [no, 'Raise each concentration to the power of its coefficient.']], s: [`K<sub>c</sub> = ${kx(e)}`, `= ${plug(e, c)}`, ans(a, '')] };
});
add('equilibrium', 'reaction-quotient', 'Qk', 'Comparing Q and K', '13.2', 'Q &lt; K shifts right. Q &gt; K shifts left. Q = K is at equilibrium.', () => {
  const e = eq(pick(REV)), c = {}; e.all.forEach(t => c[t.f] = R(0.1, 1.5, 2)); const Q = Qof(e, c), up = flip(), K = +(Q * (up ? R(2, 9, 1) : 1 / R(2, 9, 1))).toPrecision(2);
  return { q: `${rev(e)}K<sub>c</sub> = <b>${sf(K, 2)}</b>. Right now ${e.all.map(t => `${conc(t.f)} = ${c[t.f]} M`).join(', ')}. Which way will the reaction shift? (All are gases.)`, c: ['Right, toward products', 'Left, toward reactants', 'No shift'], ci: up ? 0 : 1, h: 'Calculate Q the same way as K, then compare.', s: [`Q = ${plug(e, c)} = ${sf(Q)}`, `Q ${up ? '&lt;' : '&gt;'} K, so it shifts <b>${up ? 'right' : 'left'}</b>.`] };
});
add('equilibrium', 'ice-tables', 'It', 'ICE tables', '13.4', 'Initial, Change, Equilibrium. The changes follow the coefficients.', () => {
  const r = pick([2, 3, 4, 5, 6, 7, 8]), K = r * r, c = R(0.2, 2, 2), x = c * r / (2 + r), w = flip(), a = w ? 2 * x : c - x;
  return { q: `${rev(eq('H2 + I2 -> 2 HI'))}K<sub>c</sub> = <b>${K}</b>. A flask starts with <b>${c} M</b> H<sub>2</sub>, <b>${c} M</b> I<sub>2</sub> and no HI. What is <b>${conc(w ? 'HI' : 'H2')}</b> at equilibrium?`, a, tol: 0.015, u: 'M', h: 'Let x be the change in [H₂]. Then [HI] = 2x. Take the square root of both sides.', w: w ? [[x, 'That is x. Two HI form for every H₂, so [HI] = 2x.']] : [[x, 'That is x. The question asks for what is left, which is the starting amount minus x.']], s: [`At equilibrium: [H<sub>2</sub>] = [I<sub>2</sub>] = ${c} − x and [HI] = 2x`, `${K} = ${fr('(2x)' + sup(2), `(${c} − x)` + sup(2))}, so ${r} = ${fr('2x', `${c} − x`)}`, `x = ${sf(x)} M`, w ? `[HI] = 2x = ${ans(a, 'M')}` : `[H<sub>2</sub>] = ${c} − ${sf(x)} = ${ans(a, 'M')}`] };
});
add('equilibrium', 'ph', 'Ph', 'pH and pOH', '14.2', 'pH = −log[H₃O⁺] &nbsp; pH + pOH = 14 &nbsp; [H₃O⁺] = 10<sup>−pH</sup>', () => {
  const m = R(1.1, 9.8, 1), e = pick([-2, -3, -4, -5, -6, -8, -9, -10, -11]), v = m * 10 ** e, p = -Math.log10(v), H = 'H<sub>3</sub>O<sup>+</sup>', O = 'OH<sup>−</sup>', k = pick([0, 1, 2, 3]);
  if (k === 0) return { q: `What is the pH if [${H}] = <b>${m} × 10${sup(e)} M</b>?`, a: p, abs: 0.02, u: '', h: 'Take the negative log.', w: [[-p, 'pH is the negative of the log.'], [-Math.log(v), 'Use the log key, not ln.']], s: [`pH = −log(${m} × 10${sup(e)})`, `<b>${fx(p, 2)}</b>`] };
  if (k === 1) return { q: `What is the pH if [${O}] = <b>${m} × 10${sup(e)} M</b>?`, a: 14 - p, abs: 0.02, u: '', h: 'Find pOH first, then subtract from 14.', w: [[p, 'That is pOH. Subtract it from 14.']], s: [`pOH = −log(${m} × 10${sup(e)}) = ${fx(p, 2)}`, `pH = 14.00 − ${fx(p, 2)} = <b>${fx(14 - p, 2)}</b>`] };
  const q = R(1.5, 12.5, 2), a = 10 ** -q;
  if (k === 2) return { q: `What is [${H}] in a solution with a pH of <b>${q}</b>?`, a, tol: 0.05, u: 'M', h: 'Raise 10 to the power of −pH.', w: [[10 ** q, 'The exponent should be negative.']], s: [`[${H}] = 10${sup('-' + String(q))}`, ans(a, 'M', 2)] };
  const b = 10 ** (q - 14); return { q: `What is [${O}] in a solution with a pH of <b>${q}</b>?`, a: b, tol: 0.05, u: 'M', h: 'Find pOH first.', w: [[a, 'That is [H₃O⁺]. Find pOH first.']], s: [`pOH = 14.00 − ${q} = ${fx(14 - q, 2)}`, `[${O}] = 10${sup('-' + (14 - q).toFixed(2))}`, ans(b, 'M', 2)] };
});
add('equilibrium', 'strong-acids-bases', 'Sa', 'Strong acids and bases', '14.3', 'Strong acids and bases separate completely.', () => {
  const [f, n, b] = pick([['HCl', 1, 0], ['HNO3', 1, 0], ['HBr', 1, 0], ['NaOH', 1, 1], ['KOH', 1, 1], ['Ba(OH)2', 2, 1], ['Ca(OH)2', 2, 1]]), c = R(0.0011, n > 1 ? 0.0095 : 0.09, 4), p = -Math.log10(c * n), a = b ? 14 - p : p, I = b ? 'OH<sup>−</sup>' : 'H<sub>3</sub>O<sup>+</sup>';
  return { q: `What is the pH of <b>${c} M</b> ${F(f)}?`, a, abs: 0.02, u: '', h: b ? 'It is a base, so find [OH⁻] and pOH first.' : 'It is a strong acid, so [H₃O⁺] equals the acid concentration.', w: [...(b ? [[p, 'That is pOH. Subtract it from 14.']] : []), ...(n > 1 ? [[14 + Math.log10(c), 'Each formula unit gives two OH⁻ ions.']] : [])], s: [`[${I}] = ${n > 1 ? '2 × ' : ''}${c}${n > 1 ? ' = ' + (c * 2).toFixed(4) : ''} M`, `p${b ? 'OH' : 'H'} = −log(${(c * n).toFixed(4)}) = ${fx(p, 2)}`, b ? `pH = 14.00 − ${fx(p, 2)} = <b>${fx(a, 2)}</b>` : `<b>${fx(a, 2)}</b>`] };
});
add('equilibrium', 'weak-acids', 'Wa', 'Weak acids', '14.3', '[H₃O⁺] ≈ √(K<sub>a</sub> × C) when very little of the acid ionizes', () => {
  const [n, k] = pick([['acetic acid', 1.8e-5], ['formic acid', 1.8e-4], ['hydrofluoric acid', 6.4e-4], ['hypochlorous acid', 2.9e-8], ['hydrocyanic acid', 4.9e-10]]), c = R(k > 1e-4 ? 0.5 : 0.1, 1.5, 2), x = Math.sqrt(k * c), a = -Math.log10(x);
  return { q: `What is the pH of <b>${c} M</b> ${n}? (K<sub>a</sub> = ${sci(k, 2)})`, a, abs: 0.03, u: '', h: 'Set up K<sub>a</sub> = x²/C and solve for x.', w: [[-Math.log10(c), 'That treats it as a strong acid. Use Kₐ.'], [-Math.log10(k * c), 'Take the square root before the log.'], [-Math.log10(k), 'That is pKₐ. You also need the concentration.']], s: [`${sci(k, 2)} = ${fr('x' + sup(2), c)}, treating ${c} − x as ${c}`, `x = [H<sub>3</sub>O<sup>+</sup>] = ${sci(x)} M`, `pH = <b>${fx(a, 2)}</b>`] };
});
add('equilibrium', 'buffers', 'Bu', 'Buffers', '14.6', 'pH = pK<sub>a</sub> + log([base] ÷ [acid])', () => {
  const [A, B, k] = pick([['acetic acid', 'acetate ion', 1.8e-5], ['formic acid', 'formate ion', 1.8e-4], ['hydrofluoric acid', 'fluoride ion', 6.4e-4], ['ammonium ion', 'ammonia', 5.6e-10]]), a1 = R(0.1, 1, 2), b1 = R(0.1, 1, 2), pk = -Math.log10(k), a = pk + Math.log10(b1 / a1);
  return { q: `A buffer is <b>${a1} M</b> ${A} and <b>${b1} M</b> ${B}. What is its pH? (K<sub>a</sub> = ${sci(k, 2)})`, a, abs: 0.02, u: '', h: 'Find pK<sub>a</sub> first.', w: [[pk + Math.log10(a1 / b1), 'The base goes on top.']], s: [`pK<sub>a</sub> = −log(${sci(k, 2)}) = ${fx(pk, 2)}`, `pH = ${fx(pk, 2)} + log${fr(b1, a1)}`, `<b>${fx(a, 2)}</b>`] };
});
add('equilibrium', 'titration', 'Ti', 'Titration', '7.5', 'Find moles of the known, use the mole ratio, then find the unknown molarity.', () => {
  const [A, na, B, nb] = pick([['HCl', 1, 'NaOH', 1], ['HNO3', 1, 'KOH', 1], ['H2SO4', 1, 'NaOH', 2], ['H2SO4', 1, 'KOH', 2], ['HCl', 2, 'Ba(OH)2', 1]]), V = R(15, 45, 2), c = R(0.1, 0.5, 3), W = R(10, 35, 2), n = c * V / 1000, a = n * na / nb / W * 1000;
  return { q: `It takes <b>${V} mL</b> of <b>${c} M</b> ${F(B)} to neutralize <b>${W} mL</b> of ${F(A)}. What is the molarity of the ${F(A)}? (${na > 1 ? String(na) + ' ' : ''}${F(A)} reacts with ${nb > 1 ? String(nb) + ' ' : ''}${F(B)}.)`, a, u: 'M', h: `Find moles of ${F(B)} first.`, w: na !== nb ? [[c * V / W, `The mole ratio is not 1 to 1. It is ${na} ${F(A)} to ${nb} ${F(B)}.`]] : [[c * W / V, 'Check which volume goes with which solution.']], s: [`${c} M × ${fx(V / 1000, 5)} L = ${sf(n, 4)} mol ${F(B)}`, `${sf(n, 4)} × ${fr(`${na} mol ${F(A)}`, `${nb} mol ${F(B)}`)} = ${sf(n * na / nb, 4)} mol ${F(A)}`, `${fr(sf(n * na / nb, 4) + ' mol', fx(W / 1000, 5) + ' L')} = ${ans(a, 'M')}`] };
});
add('equilibrium', 'solubility-product', 'Ks', 'Solubility product', '15.1', 'K<sub>sp</sub> = ion concentrations, each raised to its coefficient', () => {
  const [f, n, I, J] = pick([['MX', 1, 'M', 'X'], ['MX2', 2, 'M', 'X']]), m = R(1.1, 9.8, 1), e = n > 1 ? pick([-8, -9, -11]) : pick([-8, -9, -10, -13]), K = m * 10 ** e;
  const a = n > 1 ? Math.cbrt(K / 4) : Math.sqrt(K);
  return { q: `A salt with the formula <b>${F(f)}</b> has K<sub>sp</sub> = <b>${m} × 10${sup(e)}</b>. What is its molar solubility?`, a, tol: 0.015, u: 'M', h: `Each formula unit makes 1 ${I} ion and ${n} ${F(J)} ion${n > 1 ? 's' : ''}.`, w: n > 1 ? [[Math.sqrt(K), 'This salt makes three ions, so K = 4x³.'], [Math.cbrt(K), 'Do not forget the 4 in 4x³.']] : [], s: [n > 1 ? `K<sub>sp</sub> = (x)(2x)${sup(2)} = 4x${sup(3)}` : `K<sub>sp</sub> = (x)(x) = x${sup(2)}`, n > 1 ? `x = ∛${fr(`${m} × 10${sup(e)}`, 4)}` : `x = √(${m} × 10${sup(e)})`, ans(a, 'M')] };
});

/* ================= CELLS, RATES, DECAY ================= */
add('rates', 'cell-potential', 'Ec', 'Cell potential', '16.3', 'E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>', () => {
  const E = [['Mg', '2+', -2.37], ['Al', '3+', -1.66], ['Zn', '2+', -0.76], ['Fe', '2+', -0.45], ['Ni', '2+', -0.26], ['Pb', '2+', -0.13], ['Cu', '2+', 0.34], ['Ag', '+', 0.80]]; let x, y; do { x = pick(E); y = pick(E); } while (Math.abs(x[2] - y[2]) < 0.1);
  const [c, d] = x[2] > y[2] ? [x, y] : [y, x], a = c[2] - d[2], w = t => `${t[0]}${sup(t[1])}/${t[0]} = <b>${fx(t[2], 2)} V</b>`;
  return { q: `A galvanic cell is made from these two half-cells. What is E°<sub>cell</sub>?<br>${w(x)}<br>${w(y)}`, a, abs: 0.011, u: 'V', h: 'The half-cell with the higher potential is the cathode.', w: [[-a, 'A galvanic cell has a positive voltage. Swap the two.'], [c[2] + d[2], 'Subtract the anode value. Watch the signs.']], s: [`${c[0]} is higher, so it is the cathode. ${d[0]} is the anode.`, `${fx(c[2], 2)} − (${fx(d[2], 2)})`, `<b>${fx(a, 2)} V</b>`] };
});
add('rates', 'electrolysis', 'El', 'Electroplating', '16.7', 'charge = current × time &nbsp; 1 mol e⁻ = 96,485 C', () => {
  const [m, n] = pick([['Ag', 1], ['Cu', 2], ['Ni', 2], ['Zn', 2], ['Au', 3], ['Cr', 3]]), I = R(1, 12, 1), t = R(10, 90), q = I * t * 60, a = q / 96485 / n * MASS[m];
  return { q: `A current of <b>${I} A</b> runs for <b>${t} min</b> through a solution of ${m}${sup(n > 1 ? String(n) + '+' : '+')}. How many grams of ${m} plate out?`, a, tol: 0.012, u: 'g', h: 'amps × seconds = coulombs. Then go to moles of electrons.', w: [[a / 60, 'Change minutes to seconds.'], ...(n > 1 ? [[a * n, `It takes ${n} electrons to make each ${m} atom.`]] : [])], s: [`${I} A × ${t * 60} s = ${sf(q, 4)} C`, `${sf(q, 4)} C × ${fr('1 mol e⁻', '96,485 C')} × ${fr(`1 mol ${m}`, `${n} mol e⁻`)} × ${fr(MASS[m].toFixed(2) + ' g', '1 mol')}`, ans(a, 'g')] };
});
add('rates', 'reaction-rate', 'Ra', 'Reaction rates', '17.1', 'average rate = −Δ[reactant] ÷ Δtime', () => {
  const c1 = R(0.8, 2, 3), c2 = num(c1 * (0.3 + Math.random() * 0.5), 3), t1 = R(0, 40), t2 = num(t1 + R(20, 200), 0), a = (c1 - c2) / (t2 - t1);
  return { q: `[A] drops from <b>${c1} M</b> at ${t1} s to <b>${c2} M</b> at ${t2} s in the reaction A → B. What is the average rate?`, a, u: 'M/s', h: 'Divide the change in concentration by the change in time. Rates are positive.', w: [[-a, 'Rates are reported as positive numbers.'], ...(t1 > 0 ? [[(c1 - c2) / t2, 'Use the change in time, not the final time.']] : [])], s: [`rate = −${fr(`${c2} − ${c1}`, `${t2} − ${t1}`)} = ${fr(fx(c1 - c2, 3) + ' M', (t2 - t1) + ' s')}`, ans(a, 'M/s')] };
});
add('rates', 'rate-laws', 'Rl', 'Rate laws', '17.3', 'rate = k[A]<sup>m</sup>[B]<sup>n</sup>', () => {
  if (flip()) { const o = pick([0, 1, 2]), k = pick([2, 3]), c = R(0.1, 0.4, 2), r = R(1.1, 4.9, 2), r2 = r * k ** o; return { q: `[B] is held constant.<br>Trial 1: [A] = <b>${c} M</b>, rate = <b>${r} × 10${sup(-3)} M/s</b><br>Trial 2: [A] = <b>${fx(c * k, 2)} M</b>, rate = <b>${sci(r2 / 1000)} M/s</b><br>What is the order in A?`, c: ['Zero order', 'First order', 'Second order'], ci: o, h: 'Compare how much [A] changed with how much the rate changed.', s: [`[A] was multiplied by ${k}. The rate ${o ? 'was multiplied by ' + k ** o : 'did not change'}.`, `${k}${sup(o)} = ${k ** o}, so it is <b>${['zero', 'first', 'second'][o]} order</b> in A.`] }; }
  const m = pick([1, 2]), n = pick([1, 2]), k = R(0.1, 5, 2), A = R(0.1, 0.9, 2), B = R(0.1, 0.9, 2), a = k * A ** m * B ** n, x = p => p > 1 ? sup(p) : '';
  return { q: `rate = k[A]${x(m)}[B]${x(n)}, with k = <b>${k}</b>. What is the rate when [A] = <b>${A} M</b> and [B] = <b>${B} M</b>?`, a, tol: 0.015, u: 'M/s', h: 'Apply the exponents first, then multiply.', w: m + n > 2 ? [[k * A * B, 'Do not forget the exponents.']] : [], s: [`rate = (${k})(${A})${x(m)}(${B})${x(n)}`, ans(a, 'M/s')] };
});
add('rates', 'first-order', 'Fo', 'First-order reactions', '17.4', 'ln[A]<sub>t</sub> = ln[A]<sub>0</sub> − kt &nbsp; t<sub>½</sub> = 0.693 ÷ k', () => {
  const k = R(0.01, 0.09, 4);
  if (flip()) { const inv = flip(), a = 0.693 / k; if (inv) return { q: `A first-order reaction has k = <b>${k} s⁻¹</b>. What is its half-life?`, a, tol: 0.012, u: 's', h: 'Divide 0.693 by k.', w: [[k / 0.693, 'Divide 0.693 by k, not the other way around.']], s: [`t<sub>½</sub> = ${fr('0.693', String(k) + ' s⁻¹')}`, ans(a, 's')] };
    const h = R(8, 90, 1); return { q: `A first-order reaction has a half-life of <b>${h} s</b>. What is k?`, a: 0.693 / h, tol: 0.012, u: 's⁻¹', h: 'Solve t½ = 0.693/k for k.', s: [`k = ${fr('0.693', String(h) + ' s')}`, ans(0.693 / h, 's⁻¹')] }; }
  const c = R(0.5, 2, 2), t = R(8, 40), a = c * Math.exp(-k * t); return { q: `A first-order reaction has k = <b>${k} s⁻¹</b>. If [A] starts at <b>${c} M</b>, what is [A] after <b>${t} s</b>?`, a, tol: 0.012, u: 'M', h: 'Rewrite it as [A] = [A]₀ × e^(−kt).', w: [[c - k * t, 'This is first order, so use the natural log or e.'], [c * Math.exp(k * t), 'The concentration should go down. Check the sign.']], s: [`kt = (${k})(${t}) = ${sf(k * t)}`, `[A] = ${c} × e${sup('-' + sf(k * t))}`, ans(a, 'M')] };
});
add('rates', 'half-life', 'Hl', 'Radioactive half-life', '20.3', 'amount left = start × (½)<sup>n</sup>, with n = time ÷ half-life', () => {
  const [n, h, u] = pick([['iodine-131', 8.02, 'days'], ['carbon-14', 5730, 'years'], ['cobalt-60', 5.27, 'years'], ['technetium-99m', 6.01, 'hours'], ['phosphorus-32', 14.3, 'days'], ['radon-222', 3.82, 'days']]), m = R(10, 200, 1), k = pick([2, 3, 4, 5]), T = +(k * h).toPrecision(4), i = pick([0, 1, 2]);
  if (i === 0) { const a = m / 2 ** k; return { q: `The half-life of ${n} is <b>${h} ${u}</b>. How much of a <b>${m} mg</b> sample is left after <b>${T} ${u}</b>?`, a, tol: 0.012, u: 'mg', h: 'How many half-lives is that?', w: [[m - a, 'That is how much decayed. The question asks what is left.'], [m / k / 2, 'Cut the amount in half once for each half-life.']], s: [`n = ${fr(T, h)} = ${k} half-lives`, `${m} mg × (½)${sup(k)}`, ans(a, 'mg')] }; }
  if (i === 1) return { q: `The half-life of ${n} is <b>${h} ${u}</b>. How long until only <b>1/${2 ** k}</b> of a sample is left?`, a: k * h, u, h: `How many times do you cut 1 in half to get 1/${2 ** k}?`, w: [[2 ** k * h, 'Count how many times it was cut in half.']], s: [`1/${2 ** k} = (½)${sup(k)}, so ${k} half-lives have passed.`, `${k} × ${h} ${u}`, ans(k * h, u, 4)] };
  const t = num(h * (0.4 + Math.random() * 2.4), h > 100 ? 0 : 1), a = m * 0.5 ** (t / h); return { q: `The half-life of ${n} is <b>${h} ${u}</b>. How much of a <b>${m} mg</b> sample is left after <b>${t} ${u}</b>?`, a, tol: 0.012, u: 'mg', h: 'The number of half-lives does not have to be whole.', w: [[m - a, 'That is how much decayed. The question asks what is left.']], s: [`n = ${fr(t, h)} = ${sf(t / h)} half-lives`, `${m} mg × (½)${sup(sf(t / h))}`, ans(a, 'mg')] };
});

/* ---------- reading and checking answers ---------- */
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUBS = '₀₁₂₃₄₅₆₇₈₉';
// Reads 6.02e23, 6.02 x 10^23, 6.02*10^23, 1,250 or 12.5 g. Returns {v, text, exp} or null.
function readNumber(t) {
  t = t.trim().replace(/[−–—⁻]/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => SUPS.indexOf(c)).replace(/,/g, '');
  const m = t.match(/^([+-]?(?:\d+\.?\d*|\.\d+))\s*(?:(?:[x×*·]\s*10\s*(?:\^|\*\*)?\s*\(?\s*|[eE]\s*)([+-]?\d+)\)?)?\s*([a-zA-Z%°µ(].*)?$/);
  if (!m) return null;
  return { v: +(m[1] + (m[2] ? 'e' + +m[2] : '')), text: m[1], exp: m[2] !== undefined };
}
// Returns {ok, msg}. ok is null when the answer cannot be read.
function check(p, given) {
  if (p.c) return { ok: given === p.ci, msg: '' };
  if (p.co) {
    const g = given.map(x => Number(x)); if (g.some(x => !Number.isInteger(x) || x < 1)) return { ok: null, msg: 'Fill in every box with a whole number.' };
    if (g.every((x, i) => x === p.co[i])) return { ok: true };
    const r = g[0] / p.co[0]; if (g.every((x, i) => Math.abs(x / p.co[i] - r) < 1e-9)) return { ok: false, msg: 'It is balanced, but not with the smallest whole numbers.' };
    const d = {}; g.forEach((n, i) => { const a = atoms(p.sp[i]); for (const e in a) d[e] = (d[e] || 0) + a[e] * n * (i < p.nr ? 1 : -1); });
    return { ok: false, msg: `Not balanced yet. Check ${Object.keys(d).filter(e => d[e]).join(', ')}.` };
  }
  if (p.f) {
    const t = given.replace(/[₀-₉]/g, c => SUBS.indexOf(c)).replace(/\s/g, ''), a = atoms(t), b = atoms(p.f);
    if (!a) return { ok: null, msg: 'Type a formula such as C2H6. Capital letters matter.' };
    const same = Object.keys({ ...a, ...b }).every(k => a[k] === b[k]); if (same) return { ok: true };
    const k0 = Object.keys(b)[0], r = a[k0] / b[k0]; if (Object.keys({ ...a, ...b }).every(k => Math.abs(a[k] / b[k] - r) < 1e-9)) return { ok: false, msg: 'The ratio is right, but the subscripts are not. Check the size of the formula.' };
    return { ok: false, msg: '' };
  }
  const n = readNumber(given); if (!n) return { ok: null, msg: 'Type a number, such as 12.5 or 6.02e23.' };
  if (p.sig !== undefined) {
    const norm = s => s.replace(/^\+/, '').replace(/^(-?)0+(?=\d)/, '$1').replace(/^(-?)\./, '$10.').replace(/\.$/, '');
    if (!n.exp && norm(n.text) === norm(p.sig)) return { ok: true };
    if (n.exp && Math.abs(n.v - p.a) <= Math.abs(p.a) * 1e-9 && n.text.replace(/[-+.]/g, '').replace(/^0+/, '').length === p.sig.replace(/[-.]/g, '').replace(/^0+/, '').length) return { ok: true };
    return { ok: false, msg: Math.abs(n.v - p.a) <= Math.abs(p.a) * 0.06 ? 'The math is close. Check your rounding and sig figs.' : '' };
  }
  const near = (x, a) => Math.abs(x - a) <= (p.abs !== undefined ? p.abs : Math.abs(a) * (p.tol !== undefined ? p.tol : 0.01)) + Math.abs(a) * 1e-9;
  if (near(p.sign ? Math.abs(n.v) : n.v, p.a)) {
    const m = Math.abs(parseFloat(n.text));
    if (p.form === 'sci' && !(n.exp && m >= 1 && m < 10)) return { ok: false, msg: 'The value is right, but scientific notation has one nonzero digit before the decimal point, then × 10 to a power.' };
    if (p.form === 'std' && n.exp) return { ok: false, msg: 'The value is right, but write it out without a power of 10.' };
    return { ok: true };
  }
  for (const [v, msg] of p.w || []) if (Number.isFinite(v) && !near(v, p.a) && Math.abs(n.v - v) <= Math.abs(v) * 0.012 + 1e-12) return { ok: false, msg };
  if (near(-n.v, p.a)) return { ok: false, msg: 'Check the sign.' };
  if (n.v && p.a && n.v / p.a > 0) { const l = Math.log10(n.v / p.a), k = Math.round(l); if (k && Math.abs(l - k) < 0.006) return { ok: false, msg: 'The digits are right, but the decimal point is off. Check your unit conversions and powers of 10.' }; }
  if (Math.abs(n.v - p.a) < Math.abs(p.a) * 0.03) return { ok: false, msg: 'Very close. Do not round until the last step.' };
  return { ok: false, msg: '' };
}
if (typeof module !== 'undefined') module.exports = { TOPICS, UNITS, check, atoms, mm, MASS, BAL, EQ, REV, eq, readNumber };
