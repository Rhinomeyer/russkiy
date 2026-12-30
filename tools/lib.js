// Shared loader: evaluates the data in content.js and the DATA section of index.html in a sandbox.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');

const plain = s => String(s).replace(/\u0301/g, '').replace(/([аеёиоуыэюя])\+/gi, '$1');
const key = t => plain(t).toLowerCase().replace(/\s+/g, ' ').trim();   // must match akey() in index.html

function loadData() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const a = html.indexOf('/* ============================ DATA'), b = html.indexOf('/* ============================ STATE');
  if (a < 0 || b < 0) throw new Error('Could not find the DATA section in index.html');
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8') + '\n' + (fs.existsSync(path.join(ROOT, 'words.js')) ? fs.readFileSync(path.join(ROOT, 'words.js'), 'utf8') : '') + '\n' + html.slice(a, b) +
    '\n;this.out={NOTES,CATS,MINPAIRS,SCEN,SCENPH,GUIDE,CASEDRILL,ASPECT,MOTION,OUTPROMPTS,PLAN,LETTERS,UNITS};', ctx);
  return ctx.out;
}

// Every string the app can speak or show with stress marks, with where it comes from.
function allTexts(D) {
  const out = [], add = (t, src) => { if (t && /[а-яё]/i.test(t)) out.push({ text: t, src }); };
  D.NOTES.forEach(n => add(n.ru, 'note'));
  D.UNITS.forEach(u => u.words.forEach(w => add(w.ru, 'unit:' + u.id)));
  D.LETTERS.forEach(l => add(l.word, 'letter'));
  D.MINPAIRS.forEach(p => { add(p[0], 'pair'); add(p[2], 'pair'); });
  D.SCENPH.forEach(p => { add(p[0], 'scen'); add(p[1], 'scen'); });
  D.CASEDRILL.forEach(c => add(c[1], 'case'));
  D.ASPECT.forEach(c => { add(c[0].replace('___', c[3] === 'imp' ? c[1] : c[2]), 'aspect'); });
  D.MOTION.forEach(c => { add(c[0].replace('___', c[3] === 0 ? c[1] : c[2]), 'motion'); });
  D.OUTPROMPTS.forEach(o => { add(o[0], 'prompt'); add(o[2], 'prompt'); });
  // single words (stress tap and word cards speak these)
  const words = new Set();
  out.slice().forEach(o => o.text.split(/\s+/).forEach(w => { w = w.replace(/[^а-яёА-ЯЁ+]/g, ''); if (w) words.add(w.toLowerCase()); }));
  words.forEach(w => add(w, 'word'));
  return out;
}
module.exports = { ROOT, plain, key, loadData, allTexts };
