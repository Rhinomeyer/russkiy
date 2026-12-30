// Checks the hand-written content for mistakes. Exit code 1 if anything is wrong.
//   node tools/validate_content.js                 validates content.js and the data in index.html
//   node tools/validate_content.js --batch f.json  also validates a batch of new notes before you paste it in
const fs = require('fs');
const { loadData, allTexts, plain, key } = require('./lib');
const V = 'аеёиоуыэюя', problems = [];
const bad = m => problems.push(m);

function checkText(src, ru) {
  if (/(^|[^аеёиоуыэюя])\+/i.test(ru)) bad(src + ': "+" must come right after a vowel: ' + ru);
  if (/\u0301/.test(ru)) bad(src + ': use "+" for stress, not a combining accent: ' + ru);
  for (const w of ru.replace(/[?!.,;:«»"()]/g, ' ').split(/\s+/).filter(Boolean)) {
    const marks = (w.match(/\+/g) || []).length, p = plain(w);
    if (!/^[а-яё-]+$/i.test(p)) continue;
    for (const part of p.split('-').length > 1 ? w.split('-') : [w]) {
      const pp = plain(part), n = [...pp.toLowerCase()].filter(c => V.includes(c)).length, m = (part.match(/\+/g) || []).length;
      if (n >= 2 && m === 0 && !/ё/i.test(pp)) bad(src + ': no stress mark on "' + part + '" in: ' + ru);
      if (m > 1) bad(src + ': more than one stress mark in "' + part + '"');
      if (n === 1 && m === 1) bad(src + ': one-syllable word should have no mark: "' + part + '"');
    }
  }
}

const D = loadData();
D.NOTES.forEach(n => { checkText('note', n.ru); if (n.cloze && n.ru.indexOf(n.cloze) < 0) bad('cloze not inside its sentence: ' + n.ru); });
const ids = D.NOTES.map(n => plain(n.ru)); ids.forEach((x, i) => { if (ids.indexOf(x) !== i) bad('duplicate note: ' + x); });
D.NOTES.forEach(n => { if (!D.CATS.some(c => c.id === n.cat)) bad('unknown category "' + n.cat + '" in: ' + n.ru); if (!(n.tier >= 0 && n.tier <= 5)) bad('tier must be between 0 and 5: ' + n.ru); if (!n.en) bad('missing English: ' + n.ru); });
D.CASEDRILL.forEach(c => { checkText('case', c[1]); if (c[1].indexOf(c[3]) < 0) bad('case answer not in sentence: ' + c[1]); });
D.ASPECT.forEach(c => { checkText('aspect', c[0].replace('___', 'а')); checkText('aspect', c[1]); checkText('aspect', c[2]); if (!['imp', 'perf'].includes(c[3])) bad('aspect answer must be imp or perf: ' + c[0]); });
D.MOTION.forEach(c => { checkText('motion', c[0].replace('___', 'а')); checkText('motion', c[1]); checkText('motion', c[2]); if (![0, 1].includes(c[3])) bad('motion answer must be 0 or 1: ' + c[0]); });
D.OUTPROMPTS.forEach(o => { checkText('prompt', o[0]); checkText('prompt', o[2]); });
D.MINPAIRS.forEach(p => { checkText('pair', p[0]); checkText('pair', p[2]); });
D.UNITS.forEach(u => u.words.forEach(w => checkText('unit ' + u.id, w.ru)));
D.LETTERS.forEach(l => checkText('letter ' + l.ch, l.word));

const bi = process.argv.indexOf('--batch');
if (bi > 0) {
  const batch = JSON.parse(fs.readFileSync(process.argv[bi + 1], 'utf8'));
  batch.forEach(a => {
    if (!Array.isArray(a) || a.length < 4) return bad('batch row must be [category, tier, ru, en, {options}]: ' + JSON.stringify(a));
    checkText('batch', a[2]);
    if (!D.CATS.some(c => c.id === a[0])) bad('batch: unknown category ' + a[0]);
    if (ids.includes(plain(a[2]))) bad('batch: already in content.js: ' + a[2]);
    if (a[4] && a[4].cloze && a[2].indexOf(a[4].cloze) < 0) bad('batch: cloze not inside its sentence: ' + a[2]);
  });
}
if (problems.length) { console.log(problems.join('\n')); console.log('\n' + problems.length + ' problem(s).'); process.exit(1); }
console.log('OK: ' + D.NOTES.length + ' notes, ' + allTexts(D).length + ' texts checked, no problems.');
