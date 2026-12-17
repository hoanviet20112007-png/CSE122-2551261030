# ex10 — Contact Form with Browser Validation

## Description

A Vietnamese contact form rendered as a centered `660px` card with a two-column CSS Grid layout. The exercise practises HTML5 form controls (`input`, `select`, `textarea`, `checkbox`), native browser validation (`required`, `type="email"`), CSS variables, and responsive stacking.

- `<article class="the-form">` wraps `<header>` and `<form>`.
- `.dong2-cot` uses `display: grid; grid-template-columns: 1fr 1fr; gap: 16px` for the form fields, with `.full-width` spanning both columns for the message, consent checkbox, and action buttons.
- `.consent` uses `display: flex; align-items: center; gap: 10px` so the checkbox sits directly beside its label.
- Colours are declared in `:root`: `--primary` (`#0f766e`) and `--muted-bg` (`#e2e8f0`).
- `@media (max-width: 560px)` collapses `.dong2-cot` to a single column (`1fr`).

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex10
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the contact form renders empty and ready for input.
2. Fill in `Họ và tên`, `Email`, `Số điện thoại`, `Chủ đề`, and `Nội dung`, then click **Gửi liên hệ** (or **Nhập lại** to reset).
3. Resize the window below `560px`: the two-column fields stack into a single column.

## Screenshot

![ex10 result](images/ket-qua%20(1).png)

*Figure: ex10 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
