# ex12 — "Tờ lịch vạn niên" Perpetual Calendar Page

## Description

An interactive Vietnamese perpetual calendar sheet rendered as a centered `420px` card. The exercise practises form handling with JavaScript (`js/script.js`), `Date` calculation for day-of-week display, `aria-live="polite"` updates, visually hidden headings, and responsive form layout.

- `<main class="khung-bai">` wraps a screen-reader-only `<h1>` (`.an-voi-trinh-doc`), the `.to-lich` calendar display, a `#loi-chao` greeting, and `#form-lich`.
- `.to-lich` (`id="ket-qua"`, `aria-live="polite"`) displays the year (`#hien-nam`), month (`#hien-thang`), day (`#hien-ngay`), and weekday (`#hien-thu`).
- `#form-lich` provides three `<input type="number">` fields (`#ngay`, `#thang`, `#nam`) and a submit button (`.btn-in`) to update the calendar sheet.
- `js/script.js` validates the entered date and updates the calendar card and weekday when submitted.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex12
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the calendar defaults to `24/12/2026` (`Thứ Năm`).
2. Enter a day (`Ngày`), month (`Tháng`), and year (`Năm`) into `#form-lich`.
3. Click **In lịch** to update the calendar sheet and weekday display.

## Screenshot

![ex12 result](images/ket-qua.png)

*Figure: ex12 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
