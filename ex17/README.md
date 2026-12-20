# ex17 — "Đăng ký tài khoản" Client-Side Form Validation

## Description

A Vietnamese account registration form rendered as a centered `560px` card (`#FFFFFF`, `#fed7aa` border) on a warm cream background (`#fff7ed`). The exercise practises client-side validation with JavaScript, regular-expression email checking, password confirmation matching, and real-time visual feedback.

- `<form class="the-dk" novalidate>` contains four fields: `Họ và tên` (min 2 chars), `Email` (standard email regex), `Mật khẩu` (min 6 chars), and `Xác nhận mật khẩu` (non-empty and matching password).
- Invalid inputs receive `.loi` (`2px solid #dc2626`, `#fef2f2` background) with a red `✗` reason message; valid inputs receive `.ok` (`2px solid #16a34a`, `#ffffff` background) with `✓ Hợp lệ`.
- Validation runs on every `input` event as well as on `submit`.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex17
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Type into any of the four fields to see live green (`✓ Hợp lệ`) or red (`✗ ...`) validation feedback.
2. Click **Đăng ký** to validate all fields at once and display the confirmation message when all inputs are valid.

## Screenshot

![ex17 result](images/ket-qua.png)

*Figure: ex17 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
