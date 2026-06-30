# Telegram — Western Wire Co.

A vintage telegram composer where every word has a price. Live word,
character, and sentence counts with real-time cost calculation and
a hard 50-word transmission limit.

Built as an original reimagining of the freeCodeCamp Real-Time Text
Counter App project.

## Live Demo

[View Live](https://simeonatarr231.github.io/telegram)

---

## About

Telegram reimagines the classic text counter exercise as a historical
telegraph message form — styled after the era when messages were
billed per word. Typing into the message field updates four live
statistics simultaneously: word count, character count, sentence
count, and total cost at $0.25 per word. Reaching the 50-word limit
blocks further typing and triggers a visual warning.

The project was designed and built from scratch — original concept,
original ruled-paper UI, original design system. The only thing shared
with the freeCodeCamp curriculum is the underlying JavaScript objective:
live text analysis as the user types.

---

## Features

- Live word, character, and sentence counts on every keystroke
- Real-time cost calculation at $0.25 per word
- Hard 50-word transmission limit with input blocking past the cap
- Visual warning state — border and background shift on limit reached
- Ruled-paper background texture for a period-accurate feel
- Full light and dark mode
- Responsive down to mobile

---

## Built With

- HTML5 — semantic form structure
- CSS3 — custom design tokens, repeating gradients, responsive grid
- Vanilla JavaScript — the input event, regex-based text analysis,
  input length enforcement
- Google Fonts — Special Elite, IBM Plex Mono

---

## JavaScript Concepts Practiced

- The input event applied to a textarea
- Regex-based word splitting with \s+
- Regex-based sentence detection with [.!?]+
- String.trim() for accurate empty-state detection
- Array.slice() and Array.join() for limit enforcement
- Number.toFixed() for currency formatting
- Conditional class application based on numeric thresholds
- classList.add() / classList.remove() for warning states

---

## Project Structure
telegram/
├── index.html      — semantic HTML structure
├── style.css       — design tokens, reset, ruled-paper layout
├── script.js       — counting engine, cost calculation, limit enforcement
└── README.md       — project documentation

---

## Local Setup

```bash
git clone https://github.com/SimeonATarr231/telegram.git
cd telegram
```

Open `index.html` in your browser. No build tools or dependencies required.

---

## Designed & Built by [Simeon Aseon Tarr](https://github.com/SimeonATarr231)

© 2025 Tarr. All rights reserved.