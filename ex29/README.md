# ex29 — Student Grades Table & Pagination (Bootstrap 6)

## Description

Course exercise "Bài 29": a responsive student grades table with status badges
and interactive pagination built with **Bootstrap 6 (`6.0.0-alpha.2`)**.

- Card header pairs *Bảng kết quả học tập* (`<h4>`) with the semester badge
  `badge badge-lg theme-primary` (*Học kỳ 2 - 2026*).
- Keyboard-scrollable `.table-responsive` region (`role="region"`,
  `tabindex="0"`) around `.table.table-striped.table-hover.align-middle` with a
  visually hidden `<caption>`, `<thead data-bs-theme="dark">`, six
  `th[scope="col"]` columns, and five student rows (`2251172001`–`2251172005`)
  using `badge theme-success` (*Đạt*) and `badge theme-warning` (*Thi lại*).
- Inline `<script type="module">` handles active-state switching across pages
  `1`–`3` and updates `Trước` / `Sau` disabled states and `aria-current="page"`.
- Includes `480px` padding adjustments, dark mode (`color-scheme: dark`, striped
  table, and pagination link contrast including muted disabled links), and
  reduced-motion support.

## Directory

```
ex29/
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
cd CSE122-2551261030/ex29
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Scroll horizontally on narrow screens (`<= 375px`) to inspect all table columns,
and click **1**, **2**, **3**, **Trước**, or **Sau** to switch pagination state.

## Screenshot

![ex29 result](docs/ket-qua.png)

*Figure: ex29 grades table and pagination rendered in Chrome (desktop light mode).*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **University:** Thuy Loi University (TLU)
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
