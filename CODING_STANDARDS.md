# Coding standards
Applies to new code and to code you change. Existing code gets fixed as we touch it.

## General
- Plain HTML, CSS and JavaScript. No frameworks, build step or npm packages.
- Write code a beginner can follow: clear names, small functions, comments that explain why.
- Delete dead code instead of commenting it out. Git keeps the old version.
- Never use a comment in place of a fix. No "TODO", "workaround" or "in a real app this would..."
  left in finished code. Fix it, or say clearly in chat that it isn't done.
- The site name is **AutoLegacy**. Replace "AutoStory", "Autohistory" and "AL" when you see them.

## HTML
- Nav and footer are copied into every page: change one, change all.
- Close every tag, and use each `id` once per page.
- Things you click are a `<button>` or `<a>`, never a `<div>`. Images need `alt` text.
- No `style="..."` or `onclick="..."` in HTML. Use `styles.css` and `addEventListener`.

## CSS
- Class names in `kebab-case`: `.country-card`.
- One block per selector. Search `styles.css` before adding a new one.
- Colours used more than once become variables in `:root`.
- When you change a stylesheet or script, raise its `?v=` number on every page that loads it. Otherwise browsers
  can show the new page with the old file.

## JavaScript
- `const` by default, `let` if it changes, never `var`. Names in `camelCase`.
- `script.js` holds code shared by all pages. Code for one page goes in its own file
  (`cars.js`), loaded only there.
- In `script.js`, check that an element exists before using it.
- Load each script once per page. Never add a listener inside another click listener.
- Put outside content (Wikipedia, user input) in with `textContent`, not `innerHTML`.
- Handle failed requests: show the visitor a short message.

## Speed
Must run smoothly on a weak PC:
- Animate only `transform` and `opacity`. No endless background effects or big blurs;
  respect `prefers-reduced-motion`.
- Images: WebP/AVIF, no larger than shown, lazy-loaded below the first screen.
- Load outside content only when the visitor asks for it, such as on a click.
