# Russkiy

A single-page Russian trainer: alphabet mode, lessons, quizzes, slow and normal speech, and pronunciation checking with browser speech recognition.

- Open `index.html` through a web server (GitHub Pages, or `start.sh` / `start.command` / `start.bat` for local use).
- Use Chrome or Edge on desktop, Safari (in a normal tab) on iPhone.
- Progress is saved in the browser.

## Review engine and content

- Spaced repetition uses [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (FSRS-6, MIT license), vendored in `vendor/`. Defaults: 0.90 retention, 365 day cap, 8 new cards a day.
- `content.js` holds the phrasebook. Stress is written as `+` right after the stressed vowel (`Здра+вствуйте`). The app shows it as an accent and strips it before speech and answer checking.
- The stress marks in `content.js` and the word lists are hand-written and have not been checked against a dictionary yet.
