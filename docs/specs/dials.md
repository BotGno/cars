# Dials

## Why
The old home page style was good, but the layout felt plain. We tried six looks and picked this one: the
continents become speedometer dials, and a car opens in a card.

## What it should do
- [ ] The home page shows the title, the typed-out lines and six round dials, one per continent.
- [ ] The second line starts typing when the first one is done.
- [ ] Picking a dial swings its needle, lights up its ring and shows that continent's countries below.
- [ ] Europe is picked when the page opens.
- [ ] The picked country shows its name, its flag and its brands. The first brand is already picked.
- [ ] Picking a brand shows its models with their years, and a button for each generation.
- [ ] The country buttons, and what a country without cars shows, are in `all-countries.md`.
- [ ] Clicking a model opens the car window, a card in the middle of the screen. Clicking a generation opens it
      right on that generation.
- [ ] The car window shows the photo on top, then the name, years, generation buttons and text.
- [ ] If a page has no photo, or the photo doesn't load, its empty frame goes away.
- [ ] On phones the dials sit three in a row and the card is almost as wide as the screen.
- [ ] About, login and register use the same title, colours and spacing.
- [ ] Visitors who turned off animations see no swinging, moving cards or particles.

## Not included
- New cars or countries.
- New text for the about page, and how login and register work. Both are still in progress.

## Decisions
- The `cars-data/` folder has a list of countries per continent. The page draws itself from those lists, so
  adding a car means editing one file.
- Brands first, because one long list of up to 15 cars looked plain and was hard to scan. We tried photos, a
  timeline and number plates too.
- On phones the brands are above the models, on more lines when they don't fit on one.
- Cars show right away, because the first country with cars is already picked.
- Photos are 500 pixels wide, about as wide as the car window. Wikipedia's standard 330 looked blurry.
- "What You'll Discover" is only on the about page now.
- The rest of the car window works like `car-window.md` says.

## Open questions
None.
