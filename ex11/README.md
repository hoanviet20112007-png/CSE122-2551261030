# ex11 — "Thư viện ảnh Việt Nam" Photo Gallery

## Description

A dark-themed Vietnamese landmark photo gallery rendered as a centered `1000px` 3-column CSS Grid. The exercise practises semantic `<figure>` and `<figcaption>` elements, CSS Grid `repeat(3, 1fr)`, `object-fit: cover` image cropping, CSS variables, and responsive breakpoints.

- `<main class="thu-vien">` wraps `<header class="thu-vien-header">` and `<div class="luoi-anh">`.
- `.luoi-anh` displays 6 `<figure>` cards (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`, `Fansipan`, `Đồng bằng sông Cửu Long`, `Động Phong Nha`) with `figcaption` labels.
- Colours are declared once in `:root`: `--bg` (`#0f172a`), `--card` (`#1e293b`), `--text` (`#e2e8f0`), `--muted` (`#94a3b8`).
- `@media (max-width: 700px)` switches the grid to 2 columns, and `@media (max-width: 480px)` switches it to 1 column.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex11
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the 6-photo gallery renders on a `#0f172a` dark background, no interaction is required.
2. Resize the window below `700px` (2 columns) and `480px` (1 column) to verify responsive grid behavior.

## Screenshot

![ex11 result](images/ket-qua.png)

*Figure: ex11 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
