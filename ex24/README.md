# ex24 — 3-Tier Pricing Table (Pure CSS)

## Description

Course exercise "Bài 24": a responsive 3-tier course pricing table built with
pure HTML5, CSS Grid, and Flexbox (no Bootstrap).

- `.luoi-gia` arranges three equal-height `<article class="plan">` cards in a
  3-column grid (`repeat(3, 1fr)`): **Starter** (`0 đ`), **Pro** (`499 k/tháng`,
  includes **Bootstrap 6**), and **Team** (`1.2 tr/tháng`).
- The highlighted middle card (`.plan.hot`) uses a `2px solid #4f46e5` border,
  `transform: translateY(var(--hot-offset))` (`-10px` on desktop, `0px` at
  `<= 768px`), indigo drop shadow `rgba(79, 70, 229, 0.22)`, and a solid
  `#4f46e5` button.
- Each card uses column Flexbox with `.quyen-loi { flex: 1; }`, `aria-labelledby`
  linked to its heading, and matching `id` anchors (`#starter`, `#pro`, `#team`)
  so all three CTA buttons align evenly and resolve cleanly.
- All three cards (including `.plan.hot`) lift by `-4px` on hover via CSS
  transitions when `(hover: hover)` matches.
- Responsive breakpoints at `768px` (stacks to 1 column and resets
  `--hot-offset` to `0px`) and `480px`, plus dark mode (`color-scheme: dark`)
  and reduced-motion support.

## Directory

```
ex24/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex24
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Open `index.html` to compare the three plans, hover over any card (including the
highlighted Pro plan) for the lift animation, and resize below `768px` to verify
the stacked layout.

## Screenshot

![ex24 result](docs/ket-qua.png)

*Figure: ex24 pricing table rendered in Chrome (desktop light mode).*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **University:** Thuy Loi University (TLU)
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
