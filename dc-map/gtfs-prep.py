"""Turn the transit agencies' GTFS schedules into dc-map/transit.json for the trip map.

GTFS is the schedule format the agencies publish for trip planners. From each feed this keeps, for
every rail line and direction, one full-length weekday midday trip: its stations in order, the
scheduled minutes between them, and the track line (shape) to draw. build.mjs routes Metro legs on it.

Feeds (Mobility Database mirrors of the agencies' own files; ids 1847 and 502):
  WMATA Metrorail  https://storage.googleapis.com/storage/v1/b/mdb-latest/o/us-district-of-columbia-washington-wmata-gtfs-1847.zip?alt=media
  SEPTA (subway lines are in the 'bus' feed)  https://storage.googleapis.com/storage/v1/b/mdb-latest/o/us-pennsylvania-southeastern-pennsylvania-transportation-authority-gtfs-502.zip?alt=media

  python -I gtfs-prep.py <wmata.zip> <septa.zip>
"""
import csv, io, json, math, sys, zipfile
from collections import defaultdict
from pathlib import Path

OUT = Path(__file__).with_name('transit.json')


def table(z, name):
    with z.open(name) as f:
        yield from csv.DictReader(io.TextIOWrapper(f, encoding='utf-8-sig'))


def mins(t):
    h, m, s = map(int, t.split(':'))
    return h * 60 + m + s / 60


def dist(a, b):
    return math.hypot((a[0] - b[0]) * 111.0, (a[1] - b[1]) * 111.0 * math.cos(math.radians(a[0])))


def simplify(pts, tol=0.012):
    """Douglas-Peucker on (lat, lon) in km, keeping the line within about 12 m."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        a, b = pts[i], pts[j]
        best, bi = 0, None
        for k in range(i + 1, j):
            p = pts[k]
            ab = dist(a, b)
            d = dist(a, p) if ab == 0 else abs((b[1] - a[1]) * (a[0] - p[0]) - (a[1] - p[1]) * (b[0] - a[0])) * 111.0 * 111.0 * math.cos(math.radians(a[0])) / (ab * 111.0) if False else point_seg(p, a, b)
            if d > best:
                best, bi = d, k
        if bi is not None and best > tol:
            keep[bi] = True
            stack += [(i, bi), (bi, j)]
    return [p for p, k in zip(pts, keep) if k]


def point_seg(p, a, b):
    # distance in km from p to segment ab, on a local flat projection
    c = math.cos(math.radians(a[0]))
    ax, ay, bx, by, px, py = a[1] * c * 111, a[0] * 111, b[1] * c * 111, b[0] * 111, p[1] * c * 111, p[0] * 111
    dx, dy = bx - ax, by - ay
    L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def feed(path, name, keep_route, weekday_services, wait, transfer, rename=lambda r: r['route_short_name'] or r['route_long_name']):
    z = zipfile.ZipFile(path)
    stops = {r['stop_id']: r for r in table(z, 'stops.txt')}
    # a station = the parent stop if the feed has one, else stops of the same name within 250 m
    station_of, stations = {}, {}
    for sid, r in stops.items():
        par = r.get('parent_station') or ''
        if par and par in stops:
            station_of[sid] = par
    for sid, r in stops.items():
        if sid in station_of or r.get('location_type') == '1':
            continue
        ll = (float(r['stop_lat']), float(r['stop_lon']))
        base = r['stop_name'].split(' - ')[0].replace(' Station', '').strip()
        for st, s in stations.items():
            if s['base'] == base and dist(s['ll'], ll) < 0.25:
                station_of[sid] = st; break
        else:
            stations[sid] = {'base': base, 'll': ll}; station_of[sid] = sid
    routes = {r['route_id']: r for r in table(z, 'routes.txt') if keep_route(r)}
    services = weekday_services(z)
    trips = {}
    for t in table(z, 'trips.txt'):
        if t['route_id'] in routes and t['service_id'] in services:
            trips[t['trip_id']] = t
    seq = defaultdict(list)
    for st in table(z, 'stop_times.txt'):
        if st['trip_id'] in trips:
            seq[st['trip_id']].append((int(st['stop_sequence']), st['stop_id'], st['arrival_time'] or st['departure_time']))
    # one representative trip per route and direction: the most stops, starting 10 AM-3 PM
    best = {}
    for tid, rows in seq.items():
        rows.sort()
        start = mins(rows[0][2])
        if not 600 <= start <= 900:
            continue
        t = trips[tid]
        k = (t['route_id'], t.get('direction_id', '0'))
        if k not in best or len(rows) > len(seq[best[k]]):
            best[k] = tid
    shapes = defaultdict(list)
    need = {trips[tid].get('shape_id') for tid in best.values()}
    for s in table(z, 'shapes.txt'):
        if s['shape_id'] in need:
            shapes[s['shape_id']].append((int(s['shape_pt_sequence']), float(s['shape_pt_lat']), float(s['shape_pt_lon'])))
    used, out_routes = set(), {}
    for (rid, d), tid in sorted(best.items()):
        rows = seq[tid]
        sts, ts = [], []
        for _, sid, tm in rows:
            st = station_of.get(sid, sid)
            if sts and sts[-1] == st:
                continue
            sts.append(st); ts.append(round(mins(tm) - mins(rows[0][2]), 2))
        used.update(sts)
        shp = [(la, lo) for _, la, lo in sorted(shapes.get(trips[tid].get('shape_id'), []))]
        shp = simplify(shp) if shp else []
        r = routes[rid]
        out = out_routes.setdefault(rid, {'id': rid, 'name': rename(r), 'color': '#' + (r.get('route_color') or '888888'), 'dirs': []})
        out['dirs'].append({'to': trips[tid].get('trip_headsign', ''), 'stations': sts, 't': ts, 'shape': [[round(a, 5), round(b, 5)] for a, b in shp]})

    def st_rec(s):
        r = stops.get(s)
        if r and r.get('location_type') == '1':
            return {'id': s, 'name': r['stop_name'].replace(' Metrorail Station', '').replace(' Metro Station', ''), 'll': [round(float(r['stop_lat']), 5), round(float(r['stop_lon']), 5)]}
        info = stations.get(s) or {'base': stops[s]['stop_name'], 'll': (float(stops[s]['stop_lat']), float(stops[s]['stop_lon']))}
        return {'id': s, 'name': info['base'], 'll': [round(info['ll'][0], 5), round(info['ll'][1], 5)]}

    fi = next(table(z, 'feed_info.txt'), {})
    return {'name': name, 'feed': f"{fi.get('feed_publisher_name', '')} GTFS {fi.get('feed_start_date', '')}-{fi.get('feed_end_date', '')}",
            'wait': wait, 'transfer': transfer, 'stations': [st_rec(s) for s in sorted(used)], 'routes': list(out_routes.values())}


def wmata_services(z):
    # WMATA's feed has only calendar_dates: take the services running on its first Tuesday
    by_date = defaultdict(set)
    for r in table(z, 'calendar_dates.txt'):
        if r['exception_type'] == '1':
            by_date[r['date']].add(r['service_id'])
    import datetime
    for d in sorted(by_date):
        if datetime.date(int(d[:4]), int(d[4:6]), int(d[6:])).weekday() == 1:
            return by_date[d]
    raise SystemExit('no Tuesday in the WMATA feed')


def septa_services(z):
    return {r['service_id'] for r in table(z, 'calendar.txt') if r['monday'] == '1'}


wm = feed(sys.argv[1], 'Metro', lambda r: r['route_type'] == '1', wmata_services, wait=5, transfer=5,
          rename=lambda r: (r['route_long_name'] or r['route_short_name']).title().replace(' Line', '') + ' Line')
se = feed(sys.argv[2], 'SEPTA', lambda r: r['route_type'] == '1', septa_services, wait=4, transfer=5,
          rename=lambda r: r['route_long_name'] or r['route_short_name'])
OUT.write_text(json.dumps({'systems': [wm, se]}, separators=(',', ':')))
for s in (wm, se):
    print(s['name'], s['feed'], len(s['stations']), 'stations', [(r['name'], len(r['dirs']), [len(d['stations']) for d in r['dirs']]) for r in s['routes']])
print('wrote', OUT, OUT.stat().st_size, 'bytes')
