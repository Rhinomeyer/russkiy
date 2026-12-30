# Content tools

These run on your own computer. The app itself never needs them: without them it uses the browser voice and your hand-written stress marks.

You need Node 18 or newer and Python 3.9 or newer. Run everything from the repository folder.

## 1. Check the content

```bash
node tools/validate_content.js
```

Finds missing or misplaced stress marks, clozes that are not in their sentence, duplicate notes and bad drill data. Run it after every edit to `content.js`.

## 2. Verify the stress marks (do this first)

```bash
node tools/extract_texts.js
pip install ruaccent
python tools/check_stress.py
```

RUAccent downloads its model from Hugging Face the first time. The script writes `tools/stress_report.txt`, which lists every word where the model disagrees with your marks, and `tools/stress_fixes.json`.

The model can be wrong too. For each difference, look the word up in Wiktionary. Delete the lines you do not agree with from `stress_fixes.json`, then:

```bash
node tools/apply_stress_fixes.js --dry-run
node tools/apply_stress_fixes.js
node tools/validate_content.js
```

Anything that cannot be replaced automatically (for example a sentence built from two data lists) is listed, and you edit it by hand.

## 3. Make recorded audio

```bash
node tools/extract_texts.js
pip install edge-tts
python tools/make_audio.py                  # voice Svetlana
python tools/make_audio.py --voice ru-RU-DmitryNeural   # a different voice, delete audio/ first
```

This makes a normal and a slow file for about 520 texts (roughly 10 to 20 MB) in `audio/`, plus `audio/manifest.json`. Existing files are skipped, so you can run it again after adding content. Commit and push `audio/`. On your phone, open Settings and tap "Save audio for offline".

The edge-tts voice chooses its own stress and ignores the marks in the app. After step 2, listen to any word where the audio and the mark disagree.

## 4. Add more content with Claude

Give `tools/claude_batch_prompt.txt` to Claude, validate the answer with `node tools/validate_content.js --batch batch.json`, paste the rows into `content.js`, then repeat steps 2 and 3. Do not trust a model's stress marks until step 2 has checked them.

## 5. Check whether you were understood (optional)

On the Shadowing page, record a take and tap "Download take". Then:

```bash
pip install faster-whisper
python tools/intelligibility.py take.webm "Здра+вствуйте!"
```

It prints what Whisper heard and which words were missed. This tells you whether the words came out clearly enough to be understood. It does not score individual sounds.

## Self-tests

```bash
python tools/check_stress.py --selftest
python tools/intelligibility.py --selftest
```

## Vocabulary pipeline (core words by frequency)

Adds single words, ranked by how common they are in spoken Russian, as review cards next to the phrases. New cards alternate three phrases, then two words.

```bash
# 1. get the list (OpenSubtitles 2018, conversational) and rank the lemmas
curl -O https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/ru/ru_50k.txt
pip install pymorphy3 pymorphy3-dicts-ru ruaccent
node tools/extract_texts.js                       # so words the app already teaches are skipped
python tools/freq_candidates.py --list ru_50k.txt --top 700           # writes tools/freq_candidates.json
# add --skip 700 --top 700 for the next batch of ranks

# 2. choose and gloss: add one line per word to tools/vocab_glosses.txt
#    lemma|English|part of speech|optional stressed Russian
#    Skip names, crime words, swearing and anything you would not say to her family.

# 3. build, check, record
node tools/build_words.js                         # writes words.js and flags missing stress or glosses
node tools/validate_content.js
node tools/extract_texts.js && python tools/make_audio.py
```

Notes
- The list comes from film and series subtitles, so the top ranks are heavy on crime, war and swearing. That is why step 2 is by hand.
- Stress is proposed by RUAccent for the dictionary form. It is a model, so check any word you are unsure of in Wiktionary. Two were wrong in the first batch (перед, рада) and were set by hand.
- English glosses are written by Claude and not independently verified. Report any that look wrong.
