// Build app/www for the Android app from the trip page (../index.html, made by dc-map/build.mjs).
// Run from app/: node build-www.mjs, then npx cap sync android.
// The page is one self-contained file (Leaflet, data and photos inlined); only map tiles need the network.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const www = path.join(here, 'www');
fs.rmSync(www, { recursive: true, force: true }); // generated output only
fs.mkdirSync(www, { recursive: true });

let t = fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8');
// Inside the app a target=_blank link does nothing; a top-level link to another site is handed
// to Android, which opens Google Maps or the browser (same fix as the September app).
const n = t.split('target="_blank"').length - 1;
if (!n) throw new Error('index.html has no target="_blank" links: did the page change?');
t = t.split('target="_blank"').join('target="_top"');
fs.writeFileSync(path.join(www, 'index.html'), t);
console.log(`www built: ${www} (${n} link targets switched)`);
