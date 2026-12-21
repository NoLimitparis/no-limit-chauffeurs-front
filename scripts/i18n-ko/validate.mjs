import fs from 'fs';
import { IntlMessageFormat } from 'intl-messageformat';
const en = JSON.parse(fs.readFileSync('messages/en.json')); const ko = JSON.parse(fs.readFileSync('messages/ko.json'));
let bad = 0, n = 0;
function keys(o, p, out) { for (const [k, v] of Object.entries(o)) { const q = p ? p + '.' + k : k; if (typeof v === 'object') keys(v, q, out); else out[q] = v; } return out; }
const E = keys(en, '', {}), R = keys(ko, '', {});
for (const k of Object.keys(E)) if (!(k in R)) { console.log('missing', k); bad++; }
for (const [k, v] of Object.entries(R)) { n++; try { new IntlMessageFormat(v, 'ko', undefined, { ignoreTag: false }); } catch (e) { console.log('ICU', k, e.message.slice(0, 120)); bad++; } }
const left = Object.entries(R).filter(([k, v]) => /⟦|⟪TODO⟫/.test(v)); left.forEach(([k]) => console.log('marker left', k)); bad += left.length;
console.log('strings', n, 'problems', bad);
