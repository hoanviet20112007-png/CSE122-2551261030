# ex07 — "DoubleRich" Promotion Two-Column Card

## Description

A Vietnamese promotional flyer for DoubleRich shampoo rendered as a centered `860px` card with a red header, pink slogan band, and a Flexbox two-column body separated by a vertical divider. The exercise practises nested blocks, Flexbox two-column layout, pseudo-element square markers (`::before`), and responsive stacking.

- `<article class="khung-km">` wraps `<header>`, `.dai-phu` (`"TỎA SÁNG CÙNG DOUBLE RICH"`), and `.phan-than`.
- `.phan-than` uses `display: flex; gap: 0` with `flex: 1` on `.cot-trai` and `.cot-phai`, separated by `border-right: 1px solid #e9e9e9` on `.cot-trai`.
- `.cot-trai` contains the floated product image (`images/DoubleRich.jpg`), `"Sản phẩm khuyến mãi"`, and `"Đối tượng tham gia"`.
- `.cot-phai` contains `"Cách thức nhận giải"`.
- `.muc-chinh::before` draws a small red square bullet before each section heading.
- `@media (max-width: 768px)` switches `.phan-than` to `flex-direction: column`, replaces the vertical divider with a horizontal one, and scales the product image.

## Installation & Run

```bash
git clone https://github.com/hoanviet20112007-png/CSE122-2551261030.git
cd CSE122-2551261030/ex07
```

Open `index.html` in Chrome or Edge. No dependency, no build step, works offline.

## Usage

1. Load the page — the promotional card renders centered with two side-by-side columns, no interaction is required.
2. Verify `images/DoubleRich.jpg` floats at the top-right of the left column alongside `"Sản phẩm khuyến mãi"` and `"Đối tượng tham gia"`, while `"Cách thức nhận giải"` sits in the right column.
3. Resize the window below `768px`: the two columns stack vertically.

## Screenshot

![ex07 result](images/ket-qua.png)

*Figure: ex07 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Nguyễn Việt Hoàn
- **Student ID:** 2551261030
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/hoanviet20112007-png
