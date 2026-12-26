# ex30 — Admin Dashboard (Bootstrap 6)

## Description

Course exercise "Bài 30": a full-viewport course admin dashboard (*CSE.TLU Admin*)
built with **Bootstrap 6 (`6.0.0-alpha.2`)**.

- Two-column `.row.g-0.min-vh-100` layout with a fixed `230px` sidebar
  (`aside.sidebar.bg-inverse.fg-white.p-5`, vertical nav with
  `aria-labelledby="sidebar-title"`) and flexible `<main class="col p-7">`.
- Four semantic `<article class="card ...">` KPI stat cards (`.md:col-3`): *Sinh viên* (`128`, `80%`), *Đã nộp*
  (`96`, `75%`), *Chưa nộp* (`32`, `25%`), and *Điểm TB* (`7.8`, `78%`) with
  `6px` `.progress` bars (`role="progressbar"`, `aria-valuenow`).
- Chapter progress card (`ul.list-group.list-group-flush`) listing Chapters 1–4
  with `badge theme-*` status pills.
- Stacks sidebar full-width below `768px`, adds `480px` mobile padding and
  list-item wrapping, explicitly overrides `.sidebar` background in
  `@media (prefers-color-scheme: dark)` (`color-scheme: dark`) so `.fg-white`
  stays legible when Bootstrap 6 flips `.bg-inverse`, and styles `.progress`
  tracks with `--dark-progress-bg`.

## Directory

```
ex30/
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
cd CSE122-2551261030/ex30
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Open `index.html` to view the desktop dashboard layout and resize below `768px`
to verify the stacked sidebar and single-column KPI cards.

## Screenshot

![ex30 result](docs/ket-qua.png)

*Figure: ex30 admin dashboard rendered in Chrome (desktop light mode).*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **University:** Thuy Loi University (TLU)
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
