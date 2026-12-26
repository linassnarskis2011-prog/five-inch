'use strict';
// Puts every track in tracks/ into the sim and, if anything changed, makes a new version of it.
// Runs by itself on GitHub when a file in tracks/ changes (see .github/workflows/tracks.yml). Tracks are only ever read as text.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), { createHash } = require('crypto');
const root = path.join(__dirname, '..'), at = (...p) => path.join(root, ...p), sum = b => createHash('sha256').update(b).digest('hex');
const nums = v => String(v).split('.').map(Number), newer = (a, b) => { const x = nums(a), y = nums(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) != (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };

const found = new Map(); fs.mkdirSync(at('tracks'), { recursive: true });
for (const f of fs.readdirSync(at('tracks')).filter(f => /\.xml$/i.test(f)).sort()) {
  const file = at('tracks', f), st = fs.lstatSync(file); if (!st.isFile() || st.size > 200000) { console.log('left out, not a track file:', JSON.stringify(f)); continue; }
  let x = fs.readFileSync(file, 'utf8'); const pk = x.match(/^\s*<track packed="([\w-]+)"\/>\s*$/);
  if (pk) try { x = zlib.inflateRawSync(Buffer.from(pk[1], 'base64url'), { maxOutputLength: 200000 }).toString('utf8'); fs.writeFileSync(file, x); } catch { console.log('left out, cannot be unpacked:', JSON.stringify(f)); continue; }
  const bare = x.replace(/^\uFEFF/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*<\?xml[^>]*\?>/, '').trim(); if (!/^<track[\s>]/.test(bare) || !/<\/track>$/.test(bare)) { console.log('left out, not a track:', JSON.stringify(f)); continue; }
  const name = (bare.match(/^<track\b[^>]*?\sname\s*=\s*(?:"([^"]*)"|'([^']*)')/) || []).slice(1).find(v => v != null) || f, when = (f.match(/\.(\d{8}-\d{4,6})\.xml$/i) || [])[1] || '', key = /^m-[0-9a-f]+\.xml$/.test(f) ? f : name.trim().toLowerCase(), old = found.get(key);
  if (old && old.when > when) { fs.rmSync(file); continue; } if (old) fs.rmSync(at('tracks', old.f)); found.set(key, { f, when, x: bare }); // the same name again: the newest one counts
}
const list = [...found.values()].sort((a, b) => a.when < b.when ? -1 : a.when > b.when ? 1 : a.f < b.f ? -1 : 1).slice(-60).map(({ f, x }) => ({ f, x }));
const base = fs.readFileSync(at('sim.html'), 'utf8'), spot = '/*<shared>*/[]/*</shared>*/', own = (base.match(/<small>(\d+\.\d+)<\/small>/) || [])[1]; if (base.split(spot).length != 2 || !own) throw new Error('sim.html is not the page this expects');
const json = JSON.stringify(list).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').replace(/\*\//g, '*\\/'), key = sum(base + '\n' + json);
let now = null; try { now = JSON.parse(fs.readFileSync(at('latest.json'), 'utf8')); } catch { /* the first one */ }
if (now && now.key == key) { console.log('nothing new,', list.length, 'shared tracks in', now.version); process.exit(0); }
const n = now ? nums(now.version) : [0, 0, 0], v = !now || newer(own + '.0', now.version) ? own + '.0' : `${n[0]}.${n[1]}.${n[2] + 1}`;
const page = Buffer.from(base.replace(spot, () => json).replace(/<small>\d+\.\d+<\/small>/, () => `<small>${v.replace(/\.0$/, '')}</small>`)), file = `five-inch-${v}.html`;
fs.writeFileSync(at(file), page); fs.writeFileSync(at('index.html'), page); fs.writeFileSync(at('latest.json'), JSON.stringify({ version: v, shell: 1, file, size: page.length, sha256: sum(page), key }, null, 1));
const all = fs.readdirSync(root).map(f => (f.match(/^five-inch-(\d+\.\d+\.\d+)\.html$/) || [])[1]).filter(Boolean).sort((a, b) => newer(a, b) ? -1 : 1); for (const o of all.slice(3)) fs.rmSync(at(`five-inch-${o}.html`)); // the two versions before this one stay for a while
console.log('made', v, 'with', list.length, 'shared tracks:', list.map(t => t.f).join(', ') || 'none');
