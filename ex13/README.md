# ex13 — "Đồng hồ điện tử" Real-Time Digital Clock

## Description

A real-time digital clock (`hh:mm:ss`) rendered with GIF digit images inside a black `#000000` display frame, paired with a time-of-day Vietnamese greeting card. The exercise practises splitting numbers into tens and units digits, mapping them to image assets, updating the DOM every second with `setInterval`, and responsive styling.

- `<main class="khung-bai">` wraps `.khung-dong-ho` (the black clock frame) and `<p class="loi-chao" id="loi-chao">`.
- `.khung-dong-ho` displays 6 digit `<img>` elements (`#gio-chuc`, `#gio-don-vi`, `#phut-chuc`, `#phut-don-vi`, `#giay-chuc`, `#giay-don-vi`) using `images/00.gif`–`images/09.gif`, separated by two blinking `images/haicham.gif` colons.
- `js/script.js` defines `capNhat()`, which reads `new Date()`, splits hours, minutes, and seconds via `Math.floor(n / 10)` and `n % 10`, updates each digit `src`, and sets `#loi-chao` to `"Chào buổi sáng"`, `"Chào buổi chiều"`, or `"Chào buổi tối"`.
- `capNhat()` runs immediately on load and repeats every `1000ms` via `setInterval(capNhat, 1000)`.
- `@media (max-width: 480px)` scales down the digit image height and greeting font size for narrow screens.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex13
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the clock immediately displays the current system time in `hh:mm:ss` format and updates every second.
2. Verify the greeting card below the clock matches the current time of day (`Chào buổi sáng` before 12:00, `Chào buổi chiều` from 12:00–17:59, `Chào buổi tối` from 18:00).
3. Resize the window below `480px`: the digit images and greeting text scale down to fit.

## Screenshot

![ex13 result](images/ket_qua.png)

*Figure: ex13 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
