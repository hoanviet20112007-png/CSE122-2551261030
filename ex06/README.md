# ex06 — "Các món ăn ngon Hà Nội" Table Page

## Description

A Vietnamese Hanoi cuisine showcase rendered as a centered `800px` two-column layout with a dish illustration and an 8-row striped table. The exercise practises semantic HTML tables (`<thead>`, `<tbody>`), alternating row backgrounds, column alignment, and CSS Grid layout.

- `<div class="tieu-de">` centers the `<h1>` heading (`"Các món ăn ngon Hà Nội"`, `#E65100`) and `.bo-cuc` within `max-width: 800px`.
- `.bo-cuc` uses `display: grid; grid-template-columns: 220px 1fr` to place `.cot-anh` (`images/Bat.gif.jpg`) on the left and `.cot-bang` on the right.
- `<table>` uses `border-collapse: collapse` with an `#E65100` `<thead>` header and zebra-striped `<tbody>` rows (`#FFFFFF` odd, `#FDF8EF` even).
- `th:first-child, td:first-child` fixes the `STT` column to `60px` width and centers its text (`text-align: center`).

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex06
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the Hanoi dishes table renders beside the bowl illustration, no interaction is required.
2. Verify the `<h1>` heading is centered in dark orange (`#E65100`) and the `STT` column (`1`–`8`) is centered with `60px` width.
3. Verify all 8 dishes are listed accurately, including `Bánh Gai Ninh Giang` and `Bún Thang Hà Nội`.

## Screenshot

![ex06 result](images/ket-qua%20(1).png)

*Figure: ex06 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
