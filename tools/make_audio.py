#!/usr/bin/env python3
"""Make recorded audio for every text in the app.

    node tools/extract_texts.js
    pip install edge-tts
    python tools/make_audio.py

Writes audio/*.mp3 (normal and slow) and audio/manifest.json. Existing files are skipped, so you can
re-run it after adding content. The app uses these files when they exist and falls back to the
browser voice for anything missing.

Note: edge-tts chooses its own stress. The stress marks in the app are not sent to it. After you run
check_stress.py, listen to any flagged word to make sure the audio agrees with the mark.
"""
import argparse, asyncio, hashlib, json, math, os, struct, sys, wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'audio')


def plain(s):
    import re
    return re.sub(r'([аеёиоуыэюя])\+', r'\1', s.replace('\u0301', ''), flags=re.I)


def fname(key, slow, ext):
    return hashlib.sha1(key.encode('utf-8')).hexdigest()[:12] + ('_s' if slow else '') + '.' + ext


async def edge(text, path, voice, rate):
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy') or None   # needed behind a proxy, ignored otherwise
    await edge_tts.Communicate(text, voice, rate=rate, proxy=proxy).save(path)


def fake(text, path, *_):
    """Short tone, for testing the app without network access."""
    n = 8000 * 3 // 10
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000)
        w.writeframes(b''.join(struct.pack('<h', int(8000 * math.sin(i / 8))) for i in range(n)))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voice', default='ru-RU-SvetlanaNeural', help='or ru-RU-DmitryNeural')
    ap.add_argument('--slow-rate', default='-35%')
    ap.add_argument('--engine', choices=['edge', 'fake'], default='edge')
    ap.add_argument('--jobs', type=int, default=5)
    ap.add_argument('--texts', default=os.path.join(ROOT, 'tools', 'texts.json'))
    ap.add_argument('--limit', type=int, default=0)
    a = ap.parse_args()
    texts = json.load(open(a.texts, encoding='utf-8'))
    if a.limit: texts = texts[:a.limit]
    os.makedirs(OUT, exist_ok=True)
    mpath = os.path.join(OUT, 'manifest.json')
    man = json.load(open(mpath, encoding='utf-8')) if os.path.exists(mpath) else {}
    ext = 'wav' if a.engine == 'fake' else 'mp3'
    sem = asyncio.Semaphore(a.jobs)
    failed, done = [], 0

    async def one(t, slow):
        nonlocal done
        f = fname(t['key'], slow, ext); p = os.path.join(OUT, f)
        if os.path.exists(p) and os.path.getsize(p) > 0: return f
        async with sem:
            for attempt in range(5):
                try:
                    if a.engine == 'fake': fake(plain(t['text']), p)
                    else: await edge(plain(t['text']), p, a.voice, a.slow_rate if slow else '+0%')
                    done += 1
                    if done % 25 == 0: print(done, 'files made...', flush=True)
                    return f
                except Exception as e:
                    err = e
                    if os.path.exists(p) and os.path.getsize(p) == 0: os.remove(p)
                    await asyncio.sleep(2 * (attempt + 1))
            failed.append((t['text'], str(err))); return None

    def save():
        json.dump(man, open(mpath, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)

    async def both(t):
        n, s = await asyncio.gather(one(t, False), one(t, True))
        if n:
            man[t['key']] = {'n': n, **({'s': s} if s else {})}
            if len(man) % 40 == 0: save()
    await asyncio.gather(*[both(t) for t in texts])
    json.dump(man, open(mpath, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    print(f'{len(man)} entries in manifest, {done} new files, {len(failed)} failed')
    for t, e in failed[:10]: print('FAILED:', t, e)
    sys.exit(1 if failed else 0)

asyncio.run(main())
