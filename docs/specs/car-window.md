# Car window

## Why
Clicking Germany does nothing today, and the old car cards are gone. Visitors should be able to pick
a country, see its cars and read about one.

## What it should do
- [ ] Clicking Germany shows its cars below the country cards. Clicking it again hides them.
- [ ] The cars are grouped by brand. Each card shows the model name and the years it was built.
- [ ] Clicking a continent without cars shows "<continent> is coming soon."
- [ ] Clicking a car opens a see-through window with a photo, a short summary and a
      "Read more on Wikipedia" link.
- [ ] The window has a button for each generation. Clicking one switches the photo and text.
- [ ] An "Overview" button goes back to the model itself.
- [ ] The X, the Esc key and a click outside all close the window.
- [ ] If Wikipedia doesn't load, the visitor sees "Couldn't load this right now." and a "Try again"
      button.
- [ ] If only the photo doesn't load, the text stays and the visitor sees "Couldn't load the photo."
- [ ] Switching back to something already loaded doesn't ask Wikipedia again.
- [ ] On phones the window fills almost the whole screen and scrolls inside.
- [ ] The about, login and register pages load without the continent error.

## Not included
- Other countries and brands.
- Prices, engine lists and fuel use from the old cards. They had no source.
- The particle and register form bugs.

## Decisions
- Start with the BMW 3 Series, VW Golf and Porsche 911, with 23 generations in total.
- Generations instead of single years, because Wikipedia has a page per generation.
- A short summary instead of the full article. It's lighter, and the link gives Wikipedia credit.
- Nothing loads from Wikipedia until a visitor opens a car.
- No blur behind the window, because blur is slow on weak PCs.
- The years are in our own code and come from the info box on each Wikipedia page, read on
  2026-12-24.
- On phones the nav wraps and the main heading is smaller. They were wider than the screen, which
  shrank the window.
- The code is in `index.js`, because only the home page uses it.

## Open questions
None.
