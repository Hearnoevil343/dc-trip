#!/usr/bin/env node
// Builds ../index.html (the trip map and phone app page) from places.mjs:
// the Dec 17-23 plan day by day (numbered, one colour a day, timed), the book list,
// where you have been, what you missed, ideas by theme, and the Monday train-day options.
// Coordinates and photos from Wikipedia, else Nominatim (DC area), else explicit [lat, lon];
// walk and drive routes from OSRM; everything cached in cache.json and img/, embedded in one file
// with Leaflet inlined, so the page needs the network only for map tiles.
//   node build.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { TRIP, HOTEL, DCA, DAYS, BOOK, BEEN, MISSED, IDEAS, MON_OPTIONS } from './places.mjs';
import { loadTransit, planRail } from './transit.mjs';

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, '..', 'index.html');
const CACHE_FILE = join(DIR, 'cache.json'), IMG = join(DIR, 'img');
mkdirSync(IMG, { recursive: true });
const cache = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, 'utf8')) : {};
cache.geo ||= {}; cache.wiki ||= {}; cache.route ||= {};
const save = () => writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 1));
const UA = { 'User-Agent': 'personal-trip-map-builder/1.0' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const warn = [];

// ---------- gather every place into one list
const all = [];
const row = r => Array.isArray(r) ? { name: r[0], wiki: r[1], addr: r[2], blurb: r[3], status: r[4] || '' } : r;
const add = (layer, r, extra = {}) => { const p = { layer, ...row(r), ...extra }; all.push(p); return p; };
const hotel = add('base', HOTEL), dca = add('base', DCA);
for (const d of DAYS) d.stops.forEach((s, i) => add('day', s, { day: d.key, n: i + 1 }));
BEEN.forEach(r => add('been', r));
MISSED.forEach(r => add('missed', r));
IDEAS.forEach(g => g.spots.forEach(r => add('idea', r, { group: g.name })));
MON_OPTIONS.forEach(r => add('monopt', r));

// ---------- Wikipedia: coordinates + thumbnail, 40 titles a call
const titles = [...new Set(all.filter(p => p.wiki && !cache.wiki[p.wiki]).map(p => p.wiki))];
for (let i = 0; i < titles.length; i += 40) {
  const batch = titles.slice(i, i + 40);
  const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=coordinates|pageimages&colimit=max&piprop=thumbnail&pithumbsize=260&pilimit=max&titles=' + encodeURIComponent(batch.join('|'));
  const j = await (await fetch(url, { headers: UA })).json();
  const map = {};
  for (const t of batch) map[t] = t;
  for (const n of j.query.normalized || []) for (const k in map) if (map[k] === n.from) map[k] = n.to;
  for (const r of j.query.redirects || []) for (const k in map) if (map[k] === r.from) map[k] = r.to;
  const pages = Object.fromEntries((j.query.pages || []).map(p => [p.title, p]));
  for (const t of batch) {
    const p = pages[map[t]];
    if (!p || p.missing) { console.error('WIKI MISSING: ' + t); cache.wiki[t] = { missing: true }; continue; }
    const c = p.coordinates && p.coordinates[0];
    cache.wiki[t] = { title: p.title, ll: c ? [+c.lat.toFixed(5), +c.lon.toFixed(5)] : null, thumb: p.thumbnail ? p.thumbnail.source : null };
  }
  save();
}

// ---------- Nominatim for rows without Wikipedia coordinates (bounded to the DC area)
async function geocode(q) {
  if (cache.geo[q]) return cache.geo[q];
  const url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&viewbox=-77.70,39.25,-76.70,38.55&bounded=1&q=' + encodeURIComponent(q);
  const j = await (await fetch(url, { headers: UA })).json();
  await sleep(1100);
  if (!j.length) return null;
  cache.geo[q] = [+(+j[0].lat).toFixed(5), +(+j[0].lon).toFixed(5)];
  console.log(`geocoded ${q} -> ${cache.geo[q]} (${j[0].display_name.slice(0, 60)})`);
  save();
  return cache.geo[q];
}
const failed = [];
for (const p of all) {
  if (p.same) continue;
  const w = p.wiki && cache.wiki[p.wiki];
  if (Array.isArray(p.addr)) p.ll = p.addr;
  else if (w && w.ll) p.ll = w.ll;
  else if (p.addr) p.ll = await geocode(p.addr);
  if (!p.ll) failed.push(p.name + ' [' + (p.addr || p.wiki) + ']');
  p.thumbUrl = w && w.thumb;
}
// a stop marked same: '<key>' is a return to an earlier stop (or 'hotel'): same pin, no new marker
for (const p of all.filter(x => x.same)) {
  const src = p.same === 'hotel' ? hotel : p.same === 'dca' ? dca : all.find(x => x.key === p.same);
  if (!src) { failed.push(p.name + ' [same: ' + p.same + ']'); continue; }
  p.ll = src.ll; p.thumbUrl = null; p.sameName = src.name.split(' (')[0];
}
if (failed.length) { console.error('NO COORDINATES:\n  ' + failed.join('\n  ')); process.exit(1); }

// ---------- photos: download, shrink to 300x200 JPEG (PIL), embed
const files = [];
for (const p of all) {
  if (!p.thumbUrl || /logo|seal/i.test(p.thumbUrl)) continue; // a logo is not a photo
  p.imgFile = join(IMG, p.thumbUrl.split('/').pop().replace(/[^\w.-]/g, '_').slice(-80));
  if (!existsSync(p.imgFile)) {
    const r = await fetch(p.thumbUrl, { headers: UA });
    if (!r.ok) { console.error('photo failed ' + p.name + ' ' + r.status); p.imgFile = null; continue; }
    writeFileSync(p.imgFile, Buffer.from(await r.arrayBuffer()));
    await sleep(150);
  }
  if (!existsSync(p.imgFile + '.small.jpg')) files.push(p.imgFile);
}
if (files.length) {
  execFileSync('python', ['-c', `import sys
from PIL import Image, ImageOps
for f in sys.argv[1:]:
    im = Image.open(f).convert('RGB')
    ImageOps.fit(im, (300, 200), Image.LANCZOS).save(f + '.small.jpg', 'JPEG', quality=72)
`, ...files]);
  console.log(`made ${files.length} small photos`);
}
for (const p of all) if (p.imgFile && existsSync(p.imgFile + '.small.jpg')) p.img = 'data:image/jpeg;base64,' + readFileSync(p.imgFile + '.small.jpg').toString('base64');

// ---------- routes: walk (OSRM foot) and car (OSRM driving); Metro and Amtrak drawn straight and dashed
async function route(mode, a, b) {
  const key = `${mode}:${a}:${b}`;
  if (cache.route[key]) return cache.route[key];
  const base = mode === 'car' ? 'https://router.project-osrm.org/route/v1/driving/' : 'https://routing.openstreetmap.de/routed-foot/route/v1/driving/';
  const j = await (await fetch(`${base}${a[1]},${a[0]};${b[1]},${b[0]}?overview=simplified&geometries=geojson`, { headers: UA })).json();
  if (j.code !== 'Ok') { console.error(`route ${mode} failed ${key}: ${j.code}`); return { line: [a, b] }; }
  const r = j.routes[0];
  cache.route[key] = { line: r.geometry.coordinates.map(([lo, la]) => [+la.toFixed(5), +lo.toFixed(5)]), min: Math.round(r.duration / 60), km: +(r.distance / 1000).toFixed(1) };
  save(); await sleep(300);
  return cache.route[key];
}
const km = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 86.5);
const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const span = t => { if (!t) return null; const [a, b] = t.split('-'); return { a: toMin(a), b: toMin(b || a) }; };
const legs = [], stations = {}, compare = [];
const T = loadTransit(join(DIR, 'transit.json'));
const walk = async (a, b) => { if (km(a, b) < 0.03) return { min: 0, line: [a, b] }; const r = await route('walk', a, b); return { min: r.min ?? Math.round(km(a, b) * 1.3 / 0.08), line: r.line || [a, b] }; };
const short = t => ({ sys: t.sys, w1: t.walk1.min, w2: t.walk2.min, wait: t.wait, total: t.total, segs: t.segs.map(({ line, fromLl, toLl, ...g }) => g) });
for (const d of DAYS) {
  let prev = d.from === 'DCA' ? { ...dca, t: d.fromT } : { ...hotel, t: d.fromT };
  const stops = all.filter(x => x.layer === 'day' && x.day === d.key);
  const hop = async (from, to, mode, home, extra = {}) => {
    if (km(from.ll, to.ll) < 0.05) return { min: 0 };
    if (mode === 'metro') {
      const t = await planRail(T, from.ll, to.ll, walk);
      if (!t) { warn.push(`${d.label}: no Metro or subway route to ${to.name}`); legs.push({ day: d.key, mode, home, line: [from.ll, to.ll] }); return { min: null }; }
      legs.push({ day: d.key, mode: 'walk', sub: true, home, line: t.walk1.line }, { day: d.key, mode: 'walk', sub: true, home, line: t.walk2.line });
      for (const g of t.segs) {
        legs.push({ day: d.key, mode: 'rail', home, color: g.color, line: g.line });
        for (const [n, ll] of [[g.from, g.fromLl], [g.to, g.toLl]]) (stations[d.key + n] ||= { day: d.key, name: n, sys: t.sys, ll, colors: [] }).colors.push(g.color);
      }
      return { min: t.total, transit: short(t) };
    }
    if (mode === 'train') { legs.push({ day: d.key, mode, home, line: [from.ll, to.ll] }); return { min: null }; }
    const r = await route(mode === 'walk' || mode === 'tram' ? 'walk' : 'car', from.ll, to.ll);
    legs.push({ day: d.key, mode, home, line: r.line, min: r.min, km: r.km });
    if (mode === 'bus') return { min: extra.ride ?? r.min, km: r.km };
    if (mode === 'car') { // is the Metro or subway close to as quick? (printed for the planner, not switched)
      const t = await planRail(T, from.ll, to.ll, walk);
      if (t) compare.push(`${d.label}: ${from.name.split(' (')[0]} -> ${to.name.split(' (')[0]}: rideshare ${r.min + 3} min, ${t.sys} ${t.total} min (walks ${t.walk1.min}+${t.walk2.min})`);
    }
    return r;
  };
  for (const p of stops) {
    const r = await hop(prev, p, p.mode, false, p);
    p.legMin = mode2min(p.mode, r.min); p.legKm = r.km; p.transit = r.transit || null;
    // time check: is the gap between the stop before and this one at least the travel time?
    const s0 = span(prev.t), s1 = span(p.t);
    if (s0 && s1 && p.legMin != null) {
      const gap = s1.a - s0.b, need = p.mode === 'car' ? p.legMin + 5 : p.legMin;
      if (gap < need - 3) warn.push(`${d.label}: ${prev.name.split(' (')[0]} ends ${prev.t.split('-').pop()}, ${p.name.split(' (')[0]} starts ${p.t.split('-')[0]}: ${gap} min gap, ${p.mode} needs about ${need}`);
    }
    prev = p;
  }
  if (d.home) { const r = await hop(prev, hotel, d.home, true); d.homeTransit = r.transit || null; d.homeMin = r.min ?? null; }
}
function mode2min(mode, min) { return mode === 'tram' ? null : min ?? null; }

// ---------- nearby: ideas, been and missed within about a 12 min walk of each plan stop (straight line x 1.3, 80 m a minute)
for (const p of all.filter(x => x.layer === 'day' && !x.same)) {
  p.near = all.filter(x => ['idea', 'been', 'missed'].includes(x.layer) && km(p.ll, x.ll) > 0.03)
    .map(x => [Math.max(1, Math.round(km(p.ll, x.ll) * 1.3 / 0.08)), x.name])
    .filter(([m]) => m <= 12).sort((a, b) => a[0] - b[0]).slice(0, 8);
}

// ---------- page
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
const P = all.map(p => ({ id: slug(p.layer + '-' + (p.day ? p.day + '-' + p.n + '-' : '') + p.name), layer: p.layer, name: p.name, blurb: p.blurb, status: p.status || '', ll: p.ll, img: p.img || null, day: p.day || null, n: p.n || null, t: p.t || null, group: p.group || null, city: p.city || null, near: p.near || null, legMin: p.legMin ?? null, legKm: p.legKm ?? null, mode: p.mode || null, same: p.sameName || null, opt: !!p.opt, again: p.again || null, transit: p.transit || null, via: p.via || null }));
const ids = new Set(); for (const p of P) { if (ids.has(p.id)) { console.error('DUPLICATE ID ' + p.id); process.exit(1); } ids.add(p.id); }
const D = DAYS.map(({ stops, ...d }) => d);
const STN = Object.values(stations).map(s => ({ ...s, colors: [...new Set(s.colors)] }));
const ALLSTN = T.systems.flatMap(s => s.stations.map(x => ({ name: x.name, ll: x.ll, sys: s.name })));
const G = IDEAS.map(g => ({ name: g.name, color: g.color, note: g.note || '' }));
const data = `const TRIP=${JSON.stringify(TRIP)};const P=${JSON.stringify(P)};const D=${JSON.stringify(D)};const G=${JSON.stringify(G)};const BOOK=${JSON.stringify(BOOK)};const LEGS=${JSON.stringify(legs)};const STN=${JSON.stringify(STN)};const ALLSTN=${JSON.stringify(ALLSTN)};`;
const lf = f => readFileSync(join(DIR, 'vendor', f), 'utf8');
let html = readFileSync(join(DIR, 'page.html'), 'utf8');
// the layer-switch icons, inlined like the rest (the CSS points at images/ next to it)
const css = lf('leaflet.css').replace(/url\(images\/(layers(?:-2x)?\.png)\)/g, (_, f) => 'url(data:image/png;base64,' + readFileSync(join(DIR, 'vendor', 'images', f)).toString('base64') + ')');
for (const [k, v] of [['/*LEAFLET_CSS*/', css],['/*LEAFLET_JS*/', lf('leaflet.js')], ['/*DATA*/', data]]) {
  if (!html.includes(k)) throw new Error('page.html has no ' + k);
  html = html.replace(k, () => v); // a function, so the $ signs in Leaflet are not read as replace patterns
}
writeFileSync(OUT, html);
console.log(`${P.length} places (${P.filter(p => p.img).length} with photos), ${legs.length} legs. Wrote ${OUT} (${(html.length / 1024).toFixed(0)} KB)`);
// ---------- the written plan, from the same data, so the app and the document cannot disagree
const hm = s => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 && h < 24 ? 'PM' : 'AM'; h = h % 12 || 12; return [h + ':' + String(m).padStart(2, '0'), ap]; };
const fmt = t => { if (!t) return ''; const [a, b] = t.split('-'); const A = hm(a); if (!b) return A.join(' '); const B = hm(b); return A[1] === B[1] ? `${A[0]}-${B[0]} ${B[1]}` : `${A.join(' ')}-${B.join(' ')}`; };
const railMd = x => `${x.sys} about ${x.total} min: ${x.w1 ? `walk ${x.w1} min to` : 'board at'} ${x.segs[0].from}, ` + x.segs.map(g => `${g.lines.join(' or ')} ${g.stops} stop${g.stops > 1 ? 's' : ''} toward ${g.toward} to ${g.to}`).join(', change to ') + (x.w2 ? `, walk ${x.w2} min` : '');
const legTxt = p => p.mode === 'metro' && p.transit ? railMd(p.transit) : p.mode === 'bus' ? `${p.via || 'bus'}, about ${p.legMin} min` : ({ walk: p.legMin ? `${p.legMin} min walk` : 'walk', car: p.legMin ? `rideshare, about ${p.legMin + 3} min` : 'rideshare', tram: 'cemetery tram', train: 'Amtrak' })[p.mode] || '';
const md = [`# ${TRIP.title}`, '', TRIP.who, '',
  'The app (`index.html`, or the Android app) holds the same plan with the map, photos and directions. This file is generated from `dc-map/places.mjs` by `dc-map/build.mjs`: edit the data, not this file.', '',
  '## Keep these whole', '', ...TRIP.protect.map(x => `- ${x}`), '',
  '## Book and buy, in this order', '', '| When | What | How |', '|---|---|---|',
  ...BOOK.map(b => `| ${b.when} | ${b.what} | ${b.how}${b.link ? ` [${b.linkText || 'link'}](${b.link})` : ''} |`), '',
  '## Good to know', '', ...TRIP.know.map(x => `- ${x}`), ''];
for (const d of DAYS) {
  md.push(`## ${d.label}: ${d.theme}`, '', `*${d.move}*`, '');
  if (d.intro) md.push(d.intro, '');
  md.push('| Time | Stop | Getting there | Note |', '|---|---|---|---|');
  for (const p of all.filter(x => x.layer === 'day' && x.day === d.key)) md.push(`| ${fmt(p.t)} | **${p.name}**${p.opt ? ' (optional)' : ''} | ${legTxt(p)} | ${p.blurb}${p.status === 'confirm' ? ' [confirm]' : ''} |`);
  md.push('');
  if (d.notes) md.push('If plans change:', '', ...d.notes.map(x => `- ${x}`), '');
}
md.push('## Not checked', '', ...TRIP.unchecked.map(x => `- ${x}`), '', `Marks: ${TRIP.marks}`, '',
  'Where you have been, what you missed and about 60 ideas by theme are in the app (Been and Ideas tabs). Hours sources: `research/checks-2026-12-11.md`; train fares and the day-choice math: `research/planning-notes-nov10-dec9.md`.', '');
writeFileSync(join(DIR, '..', 'dc-2026-12-itinerary.md'), md.join('\n'));
console.log('Wrote dc-2026-12-itinerary.md');
if (process.argv.includes('--compare')) console.log('RIDESHARE VS RAIL:\n  ' + compare.join('\n  '));
if (warn.length) console.log('TIME CHECK:\n  ' + warn.join('\n  '));
else console.log('TIME CHECK: every gap covers its travel time');
