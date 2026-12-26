# ex28 — Destination Carousel & Tabs (Bootstrap 6)

## Description

Course exercise "Bài 28": a travel presentation page built with
**Bootstrap 6 (`6.0.0-alpha.2`)** pairing an overlay Carousel with centered Nav
Pills and Tab Content.

- Centered `.container` (`max-width: 900px`) with `<header>` and `<h1>`
  *Khám phá điểm đến*.
- `.carousel.carousel-overlay.slide` (`data-bs-autoplay="true"`,
  `role="region"`, `aria-roledescription="carousel"`) displays three `360px`
  slides (`role="group"`, `aria-roledescription="slide"`, `aria-label`) for
  *Vịnh Hạ Long*, *Hang Sơn Đoòng*, and *Thác Bản Giốc* with utility-built
  semi-transparent captions and `.carousel-overlay-controls`.
- Centered `ul.nav.nav-pills` switches three `.tab-pane` panels
  (*Giới thiệu*, *Lịch trình*, *Chi phí*) using `data-bs-toggle="tab"`.
- Includes `480px` slide height adjustment (`240px`), dark mode
  (`color-scheme: dark`, tab link contrast, and tab surface), and
  reduced-motion support.

## Directory

```
ex28/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex28
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Use the carousel previous/next buttons or slide indicators to browse the three
destinations, and click the pill tabs below to switch between overview,
itinerary, and pricing details.

## Screenshot

![ex28 result](docs/ket-qua.png)

*Figure: ex28 carousel and tabs rendered in Chrome (desktop light mode).*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **University:** Thuy Loi University (TLU)
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
