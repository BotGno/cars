# Dials

## Why
The old home page style was good, but the layout felt plain. We tried six looks and picked this one: the
continents become speedometer dials, and a car slides in from the side.

## What it should do
- [ ] The home page shows the title, the typed-out lines and six round dials, one per continent.
- [ ] The second line starts typing when the first one is done.
- [ ] Picking a dial swings its needle, lights up its ring and shows that continent's countries below.
- [ ] Europe is picked when the page opens.
- [ ] Every country shows its name, its flag and one wide row per model: brand, model name and years.
- [ ] Picking a continent without cars shows "<continent> is coming soon."
- [ ] Clicking a row opens the car window, which slides in from the right.
- [ ] The car window shows the photo on top, then the name, years, generation buttons and text.
- [ ] If a page has no photo, or the photo doesn't load, its empty frame goes away.
- [ ] On phones the dials sit three in a row and the car window fills the screen.
- [ ] About, login and register use the same title, colours and spacing.
- [ ] Visitors who turned off animations see no swinging, sliding or particles.

## Not included
- New cars or countries.
- New text for the about page, and how login and register work. Both are still in progress.

## Decisions
- `cars-data.js` is a list of countries with their name, flag, continent and brands. The page draws itself
  from that list, so adding a country means editing one file.
- Cars show right away. With one country, a click on Germany first was an extra step.
- Photos are 500 pixels wide, about as wide as the car window. Wikipedia's standard 330 looked blurry.
- "What You'll Discover" is only on the about page now.
- The rest of the car window works like `car-window.md` says.

## Open questions
None.
