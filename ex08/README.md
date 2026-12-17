# ex08 — "Ai? Cái gì? Ở đâu? ..." Portal Page

## Description

A Vietnamese multi-section portal page rendered as a centered `960px` layout with a sidebar category menu and anchor-linked content sections. The exercise practises semantic landmarks (`header`, `nav`, `main`, `section`, `article`), in-page anchor navigation (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`, `#top`), and article card layouts.

- `<div class="khung-trang">` wraps `<header>` and `.bo-cuc` (sidebar `<nav>` + `<main>`).
- `<nav aria-label="Chuyên mục">` lists anchor links to each `<section class="chuyen-muc">` in `<main>`.
- Each `<section>` contains `<h2 class="thanh-tieu-de">`, `<article class="bai-viet">` items with text and thumbnails, and a `<p class="cuoi-muc"><a href="#top">Về đầu trang</a></p>` back-to-top link.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex08
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the portal renders with the category menu on the left and articles on the right.
2. Click any category link in `<nav>` (including `#du-lich`) to jump to its corresponding `<section>`.
3. Click `"Về đầu trang"` at the end of a section to return to `#top`.

## Screenshot

![ex08 result](images/ket-qua%20(1).png)

*Figure: ex08 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
