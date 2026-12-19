# ex15 — Pocket Calculator

## Description

An interactive pocket calculator rendered inside a `320px` dark slate body (`#111827`) with a dark-green monospace LCD display (`#022c22` / `#4ade80`). The exercise practises CSS Grid (`repeat(4, 1fr)` with `span 2` for `0`), event delegation, physical keyboard handling, and safe recursive-descent math expression evaluation without `eval()`.

- `<div class="may-tinh">` wraps `.man-hinh` (`.phep-tinh` expression line and `.ket-qua` `34px` result line with `aria-live="polite"`) and `.ban-phim`.
- `.ban-phim` uses `display: grid; grid-template-columns: repeat(4, 1fr)` with `0` spanning 2 columns (`grid-column: span 2`).
- `js/script.js` parses and evaluates `+`, `−`, `×`, `÷`, `%`, and parentheses `()` safely, enforcing `MAX_EXPRESSION_LENGTH` (`60`) and `Number.isFinite()`.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex15
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Click the on-screen buttons or type on your physical keyboard to build an expression.
2. Press `=` or `Enter` to evaluate; press `C`, `Delete`, or `Esc` to clear.

### Keyboard Shortcuts

- `0`–`9`, `.` — enter digits and decimal point
- `+`, `-`, `*`, `/`, `%`, `(`, `)` — enter operators and parentheses
- `Enter` or `=` — evaluate expression
- `Backspace` — delete last character
- `Delete` or `Esc` — clear all (`C`)

## Screenshot

![ex15 result](images/ket-qua%20(1).png)

*Figure: ex15 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
