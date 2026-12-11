// Rail trip planner for the trip map: DC Metro and the SEPTA subway, from transit.json (gtfs-prep.py).
// A Metro leg = walk to a station, ride (with any line changes), walk from the station.
// Ride minutes are the scheduled times between stations in the agency GTFS; waiting is the system's
// average wait (half the midday headway) and each line change adds the system's transfer minutes.
// Search: Dijkstra over (station, line) states, the method trip planners use on a small network.
import { readFileSync } from 'node:fs';

const km = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 111 * Math.cos(a[0] * Math.PI / 180));

// WMATA names come in capitals with ' METRORAIL STATION' on the end
const KEEP = new Set(['GWU', 'SW', 'NW', 'NE', 'SE', 'UDC', 'AU', 'NIH', 'US', 'U', 'II', 'CUA', 'VT']);
const RENAME = { 'Ronald Reagan Washington National Airport': 'Reagan National Airport', 'Washington Dulles International Airport': 'Dulles Airport', 'Drexel Station at 30th St': '30th St', '15th St/City Hall Station': '15th St/City Hall' };
export function cleanName(n) {
  const c = cleanName0(n);
  return RENAME[c] || c.replace(/ Station$/, '');
}
function cleanName0(n) {
  n = String(n || '').replace(/\s+METRORAIL STATION$/i, '').replace(/\s+METRO STATION$/i, '').replace(/\s+/g, ' ').trim();
  if (n !== n.toUpperCase()) return n;
  return n.replace('/VT', '-VT').split(/(\s|-|\/)/).map(w => KEEP.has(w) ? w : w.replace(/^(\w)(.*)$/, (_, a, b) => a + b.toLowerCase()).replace(/^L'e/, "L'E")).join('').replace('Mcpherson', 'McPherson').replace('Noma-', 'NoMa-');
}

export function loadTransit(file) {
  const T = JSON.parse(readFileSync(file, 'utf8'));
  for (const sys of T.systems) {
    for (const s of sys.stations) s.name = cleanName(s.name);
    sys.st = Object.fromEntries(sys.stations.map(s => [s.id, s]));
    sys.adj = {};
    for (const r of sys.routes) {
      r.name = r.name.replace(/^Metrorail /, '').replace(/ (All Stops|Local)$/, '');
      r.dirs.forEach((d, di) => {
        // where each station sits on the drawn track line
        d.at = []; let from = 0;
        for (const s of d.stations) {
          const ll = sys.st[s].ll; let best = from, bd = Infinity;
          for (let k = from; k < d.shape.length; k++) { const x = km(ll, d.shape[k]); if (x < bd) { bd = x; best = k; } }
          d.at.push(best); from = best;
        }
        for (let i = 0; i < d.stations.length - 1; i++) {
          (sys.adj[d.stations[i]] ||= []).push({ to: d.stations[i + 1], r, d, i, t: Math.max(0.5, d.t[i + 1] - d.t[i]) });
        }
      });
    }
  }
  return T;
}

// station to station: the quickest ride, as segments on one line each
function ride(sys, from, to) {
  const key = (s, r) => s + '|' + (r ? r.id : '');
  const dist = new Map([[key(from, null), 0]]), prev = new Map(), done = new Set();
  const q = [[0, from, null]];
  while (q.length) {
    q.sort((a, b) => a[0] - b[0]);
    const [c, s, r] = q.shift(), k = key(s, r);
    if (done.has(k)) continue; done.add(k);
    if (s === to) {
      const segs = []; let cur = k;
      while (prev.has(cur)) { const p = prev.get(cur); if (p.e) segs.unshift(p.e); cur = p.k; }
      // merge consecutive edges on the same line and direction
      const out = [];
      for (const e of segs) {
        const last = out[out.length - 1];
        if (last && last.r === e.r && last.d === e.d && last.j === e.i) { last.j = e.i + 1; last.t += e.t; }
        else out.push({ r: e.r, d: e.d, i: e.i, j: e.i + 1, t: e.t });
      }
      return { min: c, segs: out };
    }
    for (const e of sys.adj[s] || []) {
      const nc = c + e.t + (r && r !== e.r ? sys.transfer : 0), nk = key(e.to, e.r);
      if (nc < (dist.get(nk) ?? Infinity)) { dist.set(nk, nc); prev.set(nk, { k, e }); q.push([nc, e.to, e.r]); }
    }
  }
  return null;
}

// a, b: [lat, lon]. walk(a, b) -> Promise<{min, line}> (street walking route). Returns the best plan or null.
export async function planRail(T, a, b, walk, maxWalkKm = 1.6) {
  const cands = [];
  for (const sys of T.systems) {
    const near = p => sys.stations.map(s => ({ s, d: km(p, s.ll) })).filter(x => x.d <= maxWalkKm).sort((x, y) => x.d - y.d).slice(0, 4);
    const A = near(a), B = near(b);
    for (const x of A) for (const y of B) {
      if (x.s.id === y.s.id) continue;
      const r = ride(sys, x.s.id, y.s.id);
      if (!r) continue;
      const est = (x.d + y.d) * 1.3 / 0.08 + sys.wait + r.min; // r.min already counts the line changes
      cands.push({ sys, x: x.s, y: y.s, r, est });
    }
  }
  cands.sort((p, q) => p.est - q.est);
  let best = null;
  for (const c of cands.slice(0, 3)) {
    const w1 = await walk(a, c.x.ll), w2 = await walk(c.y.ll, b);
    const rideMin = c.r.min;
    const total = Math.round(w1.min + c.sys.wait + rideMin + w2.min);
    if (!best || total < best.total) best = { ...c, w1, w2, total, rideMin: Math.round(rideMin) };
  }
  if (!best) return null;
  const { sys } = best;
  const segs = best.r.segs.map(g => {
    const from = g.d.stations[g.i], to = g.d.stations[g.j];
    // every line that runs from this station to that one in the same direction (Blue or Silver, etc.)
    const lines = sys.routes.filter(r => r.dirs.some(d => { const i = d.stations.indexOf(from), j = d.stations.indexOf(to); return i >= 0 && j > i; })).map(r => r.name);
    return { lines: [...new Set(lines)], color: g.r.color, toward: cleanName(g.d.to), from: sys.st[from].name, to: sys.st[to].name, stops: g.j - g.i, min: Math.round(g.t), fromLl: sys.st[from].ll, toLl: sys.st[to].ll, line: g.d.shape.slice(g.d.at[g.i], g.d.at[g.j] + 1) };
  });
  return { sys: sys.name, walk1: { min: best.w1.min, line: best.w1.line }, walk2: { min: best.w2.min, line: best.w2.line }, wait: sys.wait, transfer: sys.transfer, segs, total: best.total };
}

// one line of text for a plan
export function railText(p) {
  const s = p.segs.map(g => `${g.lines.join(' or ')} ${g.stops} stop${g.stops > 1 ? 's' : ''} toward ${g.toward.replace(/^To /i, '')}, off at ${g.to} (${g.min} min)`).join('; change to ');
  return `${p.sys} about ${p.total} min: walk ${p.walk1.min} min to ${p.segs[0].from}, ${s}; walk ${p.walk2.min} min.`;
}
