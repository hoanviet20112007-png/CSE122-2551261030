# ex16 — "Danh sách việc cần làm" To-do App

## Description

An interactive Vietnamese To-do List web application rendered as a centered `600px` card with a `#6d28d9` purple header. The exercise practises managing a state array in JavaScript, adding and removing DOM elements, toggling completion state (`.done`), and updating the remaining task counter.

- `<article class="ung-dung">` wraps `<header>`, `<form class="thanh-nhap">`, `<ul class="danh-sach">`, and `<footer class="chan-trang">`.
- `<form class="thanh-nhap">` supports both clicking **Thêm** and pressing `Enter` to add a new task and clear the input.
- Clicking a `<li>` row or its `.o-kiem` checkbox toggles `.done` (purple `#6d28d9` box, `line-through`, `#9ca3af` text); clicking `.nut-xoa` (`#fde2e2` / `#b91c1c`) removes the task.
- `<footer class="chan-trang">` (`aria-live="polite"`) automatically updates `"Còn X việc chưa hoàn thành"`.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex16
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Type a task into the input field and press `Enter` or click **Thêm**.
2. Click any task row to toggle its completed state; click **Xoá** to remove it.
3. Observe the footer counter updating automatically after each action.

## Screenshot

![ex16 result](images/ket-qua.png)

*Figure: ex16 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
