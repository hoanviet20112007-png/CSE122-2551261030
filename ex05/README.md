# ex05 — "Công ty Hoa tươi Nhân Ái" Two-Column Page

## Description

A Vietnamese flower shop introduction page rendered as a centered `750px` two-column layout. The exercise practises CSS Grid two-column layout, semantic HTML landmarks, custom list marker styles, CSS variables, and responsive stacking.

- `<div class="khung-chua">` centers both the `<header>` title and `<main class="bo-cuc-2-cot">` within `max-width: 750px`.
- `<main class="bo-cuc-2-cot">` uses `display: grid; grid-template-columns: 220px 1fr` to place the rose image (`images/rose.gif`) in `.cot-trai` and two `<section>` blocks in `.cot-phai`.
- `.ds-vuong` uses `list-style-type: square` for `"1. Giới thiệu"`, while `.ds-tron` uses `list-style-type: circle` for `"2. Liên hệ"`.
- `<footer class="ban-quyen">` displays the copyright notice.
- Colours are declared once in `:root`: `--mau-hong-dam`, `--mau-hong-nhat`, `--mau-xanh-link`.
- `@media (max-width: 600px)` switches `.bo-cuc-2-cot` to a single column (`1fr`) and centers the rose image.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex05
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the two-column layout renders centered, no interaction is required.
2. Verify the rose image (`images/rose.gif`) appears in the left column and the square/circle lists appear in the right column.
3. Resize the window below `600px`: the two columns stack vertically and the image centers.

## Screenshot

![ex05 result](images/ket-qua.png)

*Figure: ex05 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
