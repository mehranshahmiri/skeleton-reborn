# Skeleton Reborn

A tiny responsive CSS boilerplate: one file, no build step, no JavaScript.

Skeleton Reborn is a community continuation of [Skeleton](https://github.com/dhg/Skeleton) 2.0.4 by
[Dave Gamache](https://github.com/dhg). It is not affiliated with or endorsed by the original author.
All credit for the design and the idea is his.

## What is new in 3.0

- Flexbox grid, with the same class names as before
- CSS variables for colours, fonts, radius and page width
- Dark mode that follows the device, or set `data-theme="dark"` / `"light"` on `<html>`
- Visible keyboard focus and higher contrast link and button colours
- Fluid heading sizes
- Raleway is self hosted, so no requests go to third parties
- normalize.css replaced by a few lines of reset inside `skeleton.css`

Website: https://mehranshahmiri.github.io/skeleton-reborn/ - documentation: https://mehranshahmiri.github.io/skeleton-reborn/docs/

## New in 3.1

Navbar, auto grid, cards, alerts, badges, accordion, switch, range, progress, popover, blockquote,
keyboard keys, more utilities, a documentation site and a landing page example. All HTML and CSS.

## Getting started

```sh
git clone https://github.com/mehranshahmiri/skeleton-reborn.git
```

```html
<link rel="stylesheet" href="css/skeleton.css">
```

Keep the `fonts/` folder next to `css/`. Open `index.html` to see the elements.

## Upgrading from Skeleton 2

- Remove the `normalize.css` link and the Google Fonts link.
- Primary buttons now use dark text and links are a darker blue, both for contrast.
- `.row` is a flex container. Direct children that are not columns take a full line.

## Theming

```css
:root {
  --accent: #ff7a59;
  --accent-hover: #f0623f;
  --container: 1100px;
}
```

## License

[MIT](LICENSE.md). Copyright 2011-2014 Dave Gamache, 2026 [Mehran Shahmiri](https://mehranshahmiri.com).
Raleway is under the [SIL Open Font License](fonts/OFL.txt).
