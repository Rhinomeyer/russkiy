// Writes tools/texts.json: every unique text, once, with its stress-marked form and lookup key.
const fs = require('fs'), path = require('path');
const { loadData, allTexts, key } = require('./lib');
const seen = new Map();
for (const o of allTexts(loadData())) {
  const k = key(o.text), cur = seen.get(k);
  // prefer a marked version over an unmarked one; keep the first source
  if (!cur || (!/\+/.test(cur.text) && /\+/.test(o.text))) seen.set(k, { key: k, text: o.text, src: cur ? cur.src : o.src });
}
const list = [...seen.values()];
fs.writeFileSync(path.join(__dirname, 'texts.json'), JSON.stringify(list, null, 1));
console.log(list.length + ' unique texts written to tools/texts.json');
