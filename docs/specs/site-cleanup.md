# Site cleanup

## Why
The pages were built at different times, so the menus, titles and spacing don't match. The CSS is full
of leftovers, which makes it hard for the team to change anything.

## What it should do
- [ ] The home, about, login and register pages have the same menu, tab title style and footer.
- [ ] The menu has Home, About the project, Login and Register. Every link in it works.
- [ ] The site is called AutoLegacy everywhere, including the browser tabs.
- [ ] The dark background, the purple, the big title and the typed-out lines are still there.
- [ ] The big empty gaps on the home page and under the footer are gone.
- [ ] Login and register look the same: one centred box, with the same fields and button.
- [ ] 20 particles float up once when a page opens, then they are removed.
- [ ] Visitors who turned off animations on their device see no particles.
- [ ] No page scrolls sideways, on a phone or on a computer.

## Not included
- New text for the about page. It's still in progress.
- How login and register work, including the password check. It's still in progress.
- The cars, news and contact pages. Each one goes back in the menu when it's built.

## Decisions
- Styles use classes with clear names, like `.site-nav` and `.form-card`. Styles nobody uses get deleted.
- Font Awesome loads only on the home page, because only the continent buttons use its icons.
- Text keeps its old fonts, sizes, colours and shadows. On phones the menu and the continent names are
  smaller, so they fit.
- Pages load their styles and scripts with a number, like `styles.css?v=3`. Browsers kept mixing new pages with old styles, and
  a new number makes them load the new file.
- The home page layout is in `dials.md`.
- The work happens on the `new-style` branch, so this spec doesn't have its own branch.

## Open questions
None.
