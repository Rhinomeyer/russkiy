#!/usr/bin/env python3
"""Step 1 of the vocabulary pipeline: turn a raw frequency list into ranked, filtered lemma candidates.

  python tools/freq_candidates.py --list ru_50k.txt --top 700 --out tools/freq_candidates.json

Input is the FrequencyWords list (word<space>count, OpenSubtitles 2018, so it is spoken, conversational Russian).
It keeps one entry per dictionary form (lemma), adds up the counts of all its forms, drops names, places,
slang, archaic words, participles and anything already taught in the app, and proposes a stress mark.
Stress comes from RUAccent and is only a proposal: it is checked again by check_stress.py and by you.
Needs: pip install pymorphy3 pymorphy3-dicts-ru ruaccent
"""
import argparse, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import pymorphy3

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
KEEP = {'NOUN', 'VERB', 'INFN', 'ADJF', 'ADVB', 'NUMR', 'NPRO', 'PRED', 'PREP', 'CONJ', 'PRCL', 'INTJ', 'COMP'}
DROP_GRAM = {'Name', 'Surn', 'Patr', 'Geox', 'Orgn', 'Abbr', 'Slng', 'Arch', 'Vulg', 'Erro', 'Dist', 'Infr', 'Trad'}
BAD = set('''бля блять блядь сука суки хуй хуев хер пизда пиздец ебать ёбаный ебаный дерьмо говно жопа мудак ублюдок
сволочь урод твою гавно шлюха проститутка'''.split())
MIN_STRESS = re.compile('[аеёиоуыэюя]', re.I)

def pos_label(tag):
    p = tag.POS
    if p == 'NOUN': return 'noun, ' + {'masc': 'masculine', 'femn': 'feminine', 'neut': 'neuter'}.get(next((g for g in ('masc', 'femn', 'neut') if g in tag), ''), '')
    if p in ('VERB', 'INFN'): return 'verb, ' + ('perfective' if 'perf' in tag else 'imperfective')
    return {'ADJF': 'adjective', 'ADVB': 'adverb', 'NUMR': 'number', 'NPRO': 'pronoun', 'PRED': 'predicate',
            'PREP': 'preposition', 'CONJ': 'conjunction', 'PRCL': 'particle', 'INTJ': 'interjection', 'COMP': 'comparative'}.get(p, p)

def known_lemmas(morph):
    """Lemmas of every word already taught, read from the app's own data."""
    texts = json.load(open(os.path.join(ROOT, 'tools', 'texts.json'), encoding='utf-8'))   # node tools/extract_texts.js
    known = set()
    for t in texts:
        for w in re.findall(r'[а-яё]+', re.sub(r'\+', '', t['text'].lower())):
            known.add(morph.parse(w)[0].normal_form)
    return known

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--list', required=True); ap.add_argument('--top', type=int, default=700)
    ap.add_argument('--scan', type=int, default=9000, help='how many raw forms to read')
    ap.add_argument('--out', default=os.path.join(ROOT, 'tools', 'freq_candidates.json'))
    ap.add_argument('--exclude', help='earlier candidates file: its lemmas are skipped (reviewed in a previous batch)')
    ap.add_argument('--rank-start', type=int, default=1)
    ap.add_argument('--no-stress', action='store_true'); ap.add_argument('--skip', type=int, default=0, help='skip this many ranks (to extend an earlier batch)')
    a = ap.parse_args()
    morph = pymorphy3.MorphAnalyzer(); known = known_lemmas(morph)
    agg = {}
    for i, line in enumerate(open(a.list, encoding='utf-8')):
        if i >= a.scan: break
        try: w, c = line.split(); c = int(c)
        except ValueError: continue
        if not re.fullmatch(r'[а-яё]+', w): continue
        parses = morph.parse(w)
        p = next((x for x in parses if x.tag.POS in KEEP and not (DROP_GRAM & set(x.tag.grammemes))), None)
        if not p: continue
        lemma = p.normal_form
        if lemma in BAD or w in BAD or (len(lemma) < 2 and lemma not in 'авикосуя'): continue
        e = agg.setdefault(lemma, {'lemma': lemma, 'count': 0, 'forms': [], 'tag': p.tag})
        e['count'] += c; e['forms'].append((w, c))
    if a.exclude: known |= {c['lemma'] for c in json.load(open(a.exclude, encoding='utf-8'))}
    rows = [e for e in agg.values() if e['lemma'] not in known]
    rows.sort(key=lambda e: -e['count'])
    rows = rows[a.skip:a.skip + a.top]
    acc = None
    if not a.no_stress:
        from ruaccent import RUAccent
        acc = RUAccent(); acc.load(model='small')
    out = []
    for r, e in enumerate(rows, a.rank_start + a.skip):
        st = ''
        if acc:
            raw = acc.process_all(e['lemma'])           # RUAccent puts + BEFORE the stressed vowel
            st = re.sub(r'\+([аеёиоуыэюя])', r'\1+', raw)  # the app puts it AFTER
            if len(MIN_STRESS.findall(e['lemma'])) <= 1 or 'ё' in e['lemma']: st = re.sub(r'\+', '', st)
        out.append({'rank': r, 'lemma': e['lemma'], 'stress': st or e['lemma'], 'pos': pos_label(e['tag']),
                    'count': e['count'], 'forms': [f for f, _ in sorted(e['forms'], key=lambda x: -x[1])[:4]]})
    json.dump(out, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'{len(out)} candidates written to {a.out} ({len(known)} known lemmas excluded, {len(agg)} lemmas seen)')

if __name__ == '__main__': main()
