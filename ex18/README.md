# ex18 — "Bông điên điển – Món ngon mùa nước nổi" Article & Sidebar

## Description

A Vietnamese culinary feature page about *Bông điên điển* rendered as a centered `900px` layout with a 2:1 CSS Grid article section and a Southern specialties sidebar (`<aside>`). The exercise practises semantic landmarks (`main`, `section`, `aside`), CSS Grid (`2fr 1fr`), CSS variables, and `prefers-color-scheme: dark` support.

- `<main>` wraps `<h1>` (`"Bông điên điển"` with `<span>` subtitle `"Món ngon mùa nước nổi"` in `--accent-orange`), `<section class="cot-bai">`, and `<aside>`.
- `.cot-bai` uses `display: grid; grid-template-columns: 2fr 1fr; gap: 24px` to place two paragraphs beside `images/Diendien.jpg`.
- `<aside>` lists 7 Southern Vietnamese specialties (`"Hương vị miền Nam"`) inside a green-bordered (`--aside-border`) box.
- Colours are declared in `:root` with automatic dark mode overrides via `@media (prefers-color-scheme: dark)`.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex18
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the article and Southern specialties sidebar render centered, no interaction is required.
2. Verify the `2fr 1fr` grid places the text beside `images/Diendien.jpg` and the `<aside>` list below.

## Screenshot

![ex18 result](images/ket-qua.png)

*Figure: ex18 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
