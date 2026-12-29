// Applies tools/stress_fixes.json ({"old text": "new text"}) to content.js and index.html.
// Only exact quoted strings are replaced. Anything not found is listed so you can edit it by hand.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), fixes = JSON.parse(fs.readFileSync(path.join(__dirname, 'stress_fixes.json'), 'utf8'));
const files = ['content.js', 'index.html'].map(f => [f, fs.readFileSync(path.join(root, f), 'utf8')]);
const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
let applied = 0; const missing = [];
for (const [oldT, newT] of Object.entries(fixes)) {
  let hit = 0;
  for (const f of files) { const parts = f[1].split(q(oldT)); if (parts.length > 1) { hit += parts.length - 1; f[1] = parts.join(q(newT)); } }
  if (hit) applied += hit; else missing.push(oldT);
}
const dry = process.argv.includes('--dry-run');
if (!dry) files.forEach(([f, t]) => fs.writeFileSync(path.join(root, f), t));
console.log(applied + (dry ? ' replacement(s) would be made.' : ' replacement(s) applied.'));
if (missing.length) console.log('Not found verbatim (edit by hand):\n  ' + missing.join('\n  '));
console.log('Now run: node tools/validate_content.js');
