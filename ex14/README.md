# ex14 — "6 Kỳ quan thiên nhiên Việt Nam" Card Grid

## Description

A Vietnamese natural wonders showcase rendered as a centered `1000px` 3-column × 2-row CSS Grid. The exercise practises rendering DOM cards from a JavaScript array of objects, CSS Grid layout, image accent borders, CSS variables, and responsive breakpoints.

- `<main class="khung-trang">` wraps `<header>` (`#2E7D32` background, `#FFEB3B` centered title), `<p class="dan-nhap">` (italic `#1b5e20` lead with bottom divider `#e0e6df`), and `<div class="luoi-ky-quan" id="luoi-ky-quan">`.
- `js/script.js` stores the 6 natural wonders in `kyQuanList` and renders each `<article class="the">` card into `#luoi-ky-quan`.
- Each `.the` card has a `150px` tall `object-fit: cover` image with a `3px solid #2E7D32` bottom border, numbered heading (`1.`–`6.`), and description.
- Colours are declared once in `:root`: `--green-primary`, `--green-dark`, `--yellow-title`, `--border-light`, `--page-bg`, `--card-bg`, `--text-body`.
- `@media (max-width: 768px)` switches the grid to 2 columns, and `@media (max-width: 520px)` switches it to 1 column.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex14
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the 6 natural wonder cards render in a 3×2 grid, no interaction is required.
2. Verify each card displays its photo with a green bottom border, numbered title (`1.` to `6.`), and description.
3. Resize the window below `768px` (2 columns) and `520px` (1 column) to verify responsive grid behavior.

## Screenshot

![ex14 result](images/ket-qua.png)

*Figure: ex14 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
