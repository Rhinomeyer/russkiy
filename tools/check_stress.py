#!/usr/bin/env python3
"""Compare the hand-written stress marks with RUAccent.

    node tools/extract_texts.js
    pip install ruaccent          # the models download from Hugging Face on first run
    python tools/check_stress.py  # writes tools/stress_report.txt and tools/stress_fixes.json
    # read the report, delete any line from stress_fixes.json you disagree with, then:
    node tools/apply_stress_fixes.js

RUAccent is a model and can be wrong too. Treat a mismatch as "look this word up in Wiktionary",
not as proof. Never accept a change you cannot confirm.
"""
import argparse, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = 'аеёиоуыэюя'


def to_mine(s):
    """RUAccent puts '+' before the vowel; the app puts it after."""
    return re.sub(r'\+([аеёиоуыэюя])', r'\1+', s, flags=re.I)


def tidy(tok):
    """Drop marks on one-syllable words and on ё, as the app does."""
    def part(p):
        letters = re.sub(r'[^а-яё]', '', p.lower())
        n = sum(c in V for c in letters)
        return p.replace('+', '') if (n <= 1 or 'ё' in letters) else p
    return '-'.join(part(p) for p in tok.split('-'))


def plain(s):
    return re.sub(r'([аеёиоуыэюя])\+', r'\1', s.replace('\u0301', ''), flags=re.I)


def compare(items, accent):
    report, fixes = [], {}
    for it in items:
        if it['src'] == 'word': continue          # words are checked inside their sentences
        hand = it['text']
        auto = to_mine(accent(plain(hand)))
        ht, at = hand.split(), auto.split()
        if len(ht) != len(at):
            report.append(f"SKIP (token count differs) {hand!r} vs {auto!r}"); continue
        new, diffs = [], []
        for h, a in zip(ht, at):
            h2, a2 = tidy(h), tidy(a)
            if '+' in h2 and '+' not in a2 and re.search(r'[а-яё]', a2, re.I):
                diffs.append(f'{h}  ->  (model gave no stress, kept as is)'); new.append(h); continue
            if h2 != a2:
                diffs.append(f'{h}  ->  {a2}'); new.append(a2)
            else:
                new.append(h)
        if diffs and new != ht:
            report.append(f"[{it['src']}] {hand}\n    " + '\n    '.join(diffs))
            fixes[hand] = ' '.join(new)
    return report, fixes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--model', default='small', help='small, medium, large or cascade')
    ap.add_argument('--texts', default=os.path.join(ROOT, 'tools', 'texts.json'))
    ap.add_argument('--selftest', action='store_true')
    a = ap.parse_args()
    items = json.load(open(a.texts, encoding='utf-8'))
    if a.selftest:
        # a stand-in for the model, to test the plumbing without downloading anything
        table = {'Привет!': 'Прив+ет!', 'Здравствуйте!': 'Здр+авствуйте!', 'Пока': 'П+ока'}
        items = [i for i in items if i['text'] in ('Приве+т!', 'Здра+вствуйте!', 'Пока+')]
        accent = lambda s: table.get(s, s)
    else:
        from ruaccent import RUAccent
        acc = RUAccent(); acc.load(model=a.model); accent = acc.process_all
    report, fixes = compare(items, accent)
    if a.selftest:
        assert fixes == {'Пока+': 'По+ка'}, fixes
        print('selftest ok'); return 0
    d = os.path.join(ROOT, 'tools')
    open(os.path.join(d, 'stress_report.txt'), 'w', encoding='utf-8').write('\n'.join(report) + '\n')
    json.dump(fixes, open(os.path.join(d, 'stress_fixes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'{len(items)} texts checked, {len(fixes)} differ. See tools/stress_report.txt')
    return 0

sys.exit(main())
