#!/usr/bin/env python3
"""Check a recording with Whisper: does it understand what you said?

    pip install faster-whisper
    python tools/intelligibility.py take.webm "Здра+вствуйте!"

Download a take from the Shadowing page ("Download take"). This is an intelligibility check, not a
pronunciation score: if Whisper writes the right words, a Russian listener probably understood them.
A wrong word tells you which word to practise.
"""
import difflib, re, sys


def words(s):
    s = re.sub(r'([аеёиоуыэюя])\+', r'\1', s.replace('\u0301', ''), flags=re.I).lower().replace('ё', 'е')
    return re.findall(r'[а-я0-9]+', s)


def compare(target, heard):
    t, h = words(target), words(heard)
    sm = difflib.SequenceMatcher(None, t, h)
    marks = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            marks += [(w, True, w) for w in t[i1:i2]]
        else:
            tw, hw = t[i1:i2], h[j1:j2]
            for k, w in enumerate(tw):
                marks.append((w, False, hw[k] if k < len(hw) else ''))
    ok = sum(1 for m in marks if m[1])
    return {'score': ok / max(1, len(t)), 'marks': marks, 'heard': ' '.join(h)}


def main():
    if sys.argv[1:2] == ['--selftest']:
        r = compare('Я живу+ в Москве+.', 'я живу в москва')
        assert [m[1] for m in r['marks']] == [True, True, True, False] or [m[1] for m in r['marks']] == [True, True, False, False], r
        assert compare('Приве+т!', 'привет')['score'] == 1.0
        assert compare('мел', 'мель')['score'] == 0.0
        print('selftest ok'); return
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(2)
    from faster_whisper import WhisperModel
    model = WhisperModel('small', compute_type='int8')
    segs, _ = model.transcribe(sys.argv[1], language='ru', beam_size=5)
    heard = ' '.join(s.text for s in segs)
    r = compare(sys.argv[2], heard)
    print('Whisper heard:', heard.strip())
    for w, ok, got in r['marks']:
        print(('  ok   ' if ok else '  MISS ') + w + ('' if ok else f'   (heard: {got or "nothing"})'))
    print(f"Understood: {round(r['score'] * 100)}% of the words")


main()
