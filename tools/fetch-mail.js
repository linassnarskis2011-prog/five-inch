'use strict';
// Copies the tracks from the track mailbox into tracks/, so that older apps, which only look here on GitHub, get them too.
// Runs by itself every so often (see .github/workflows/tracks.yml). Tracks are only ever read as text.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), dir = path.join(__dirname, '..', 'tracks');
(async () => {
  let url = ''; try { url = fs.readFileSync(path.join(__dirname, '..', 'mailbox.txt'), 'utf8').trim(); } catch { /* not set up */ }
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,120}\/exec$/.test(url) && !process.env.MAILBOX_TEST) return console.log('no mailbox yet'); if (process.env.MAILBOX_TEST) url = process.env.MAILBOX_TEST;
  let j; try { const r = await fetch(url, { signal: AbortSignal.timeout(40000) }), t = await r.text(); if (!r.ok || t.length > 3e6) throw new Error('HTTP ' + r.status); j = JSON.parse(t); if (j.ok !== true || !Array.isArray(j.tracks)) throw new Error('not a list'); } catch (e) { return console.log('the mailbox did not answer, nothing is changed:', e.message); }
  fs.mkdirSync(dir, { recursive: true }); const keep = new Set();
  // a big track comes in parts: part_<which share>_<number>_<how many>_<its piece>. It counts only when all parts are there, under the id of the first
  const ok = j.tracks.slice(-100).filter(m => m && /^[0-9a-f]{6,40}$/.test(m.id) && /^[\w-]{20,9000}$/.test(m.z) && !/^laps_/.test(m.z)), G = new Map(), L = []; for (const m of ok) { const p = m.z.match(/^part_([0-9a-f]{8})_(\d)_(\d)_([\w-]+)$/); if (!p) { L.push(m); continue; } const k = p[1] + p[3]; if (!G.has(k)) G.set(k, { n: +p[3], got: [] }); G.get(k).got[+p[2]] = { id: m.id, z: p[4] }; }
  for (const { n, got } of G.values()) { const a = Array.from({ length: n }, (_, i) => got[i + 1]); if (n && a.every(Boolean)) L.push({ id: a[0].id, z: a.map(x => x.z).join('') }); }
  for (const m of L) { const f = `m-${m.id}.xml`; let x; try { x = zlib.inflateRawSync(Buffer.from(m.z, 'base64url'), { maxOutputLength: 200000 }).toString('utf8'); } catch { continue; }
    keep.add(f); const p = path.join(dir, f); if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') != x) { fs.writeFileSync(p, x); console.log('in:', f); }
  }
  for (const f of fs.readdirSync(dir)) if (/^m-[0-9a-f]+\.xml$/.test(f) && !keep.has(f)) { fs.rmSync(path.join(dir, f)); console.log('out:', f); }
})();
