# ex25 — Bootstrap Travel Page (Navbar & Grid)

## Description

Course exercise "Bài 25": a CSE.TLU Travel landing page built with Bootstrap 6 (`6.0.0-alpha.2`) utility classes — a responsive Drawer navbar, a Hero panel, and three equal-height destination cards on the 12-column grid.

- Bootstrap 6.0.0-alpha.2 CSS and `bootstrap.bundle.min.js` (`type="module"`) are loaded from the jsDelivr CDN.
- `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark" aria-label="Điều hướng chính">` holds `.navbar-brand.fw-bold` on the left and a `<dialog class="drawer drawer-end" id="menu">` containing `.nav.navbar-nav.ms-auto` on the right.
- The hero is `.p-7.mb-7.bg-white.rounded-5.shadow-sm` with `h1.fs-3xl.fw-bold` and `p.fg-3.mb-0`.
- `.row.g-7` divides the 12 columns into three `.md:col-4` cards (`>= 768px`) that stack on smaller screens.
- Each card uses `.card.h-100.shadow-sm` with `aria-labelledby`, `.card-img-top`, `h5.card-title`, `p.card-text.fg-3`, and `a.btn-outline.theme-primary.btn-sm.align-self-start`.
- `css/style.css` sets `.card-img-top { height: var(--card-img-height); object-fit: cover; }` (`180px`, `160px` at `<= 480px`), adds `:focus-visible` outline offsets, dark mode (`color-scheme: dark`), and `prefers-reduced-motion` support.
- `<footer class="bg-black fg-white text-center py-5 mt-7">` closes the page with `© 2026 CSE.TLU - Bootstrap 6`.

## Directory

```
ex25/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   └── ket-qua.png
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex25
```

Open `index.html` in Chrome or Edge. The page needs an internet connection the first time because Bootstrap 6 is fetched from the CDN.

## Usage

1. Load the page and verify the three cards sit in one row of three columns.
2. Narrow the window below `768px`: the cards stack one per row.
3. Narrow below `1024px` (`lg`): press the hamburger button to open the slide-over `<dialog class="drawer">`.
4. Click "Điểm đến" to scroll smoothly to the card grid.

## Screenshot

![ex25 result](images/ket-qua.png)

*Figure: ex25 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **University:** Thuy Loi University (TLU)
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
