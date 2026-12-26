# All countries

## Why
Only Germany is on the site. Visitors should be able to pick any country in the world, see its cars, and
read about the country's car history even if it never built any.

## What it should do
- [x] Picking a dial shows a button with flag and name for every country on that continent.
- [x] Countries with cars come first, then the ones without. Both groups are in alphabetical order.
- [x] The first country with cars is already picked, so cars still show right away.
- [x] Picking a country shows its cars below. How they look is in `dials.md`.
- [x] A country without cars shows "No cars from <country> yet."
- [x] Every country has an "About <country>" button. It opens the car window with the Wikipedia photo,
      summary and link.
- [x] The Australia dial is called Oceania, so New Zealand and Fiji have a place.
- [x] All 197 countries are there, and each one is on one continent only.
- [x] Every Wikipedia page in the data exists and is about the right thing.
- [x] No page scrolls sideways on a phone, also with 54 country buttons.

## Not included
- Every car ever made. See the limits under Decisions.
- Prices, engines and fuel use.
- A search box.
- The `cars.html`, `news.html` and `contact.html` pages.

## Decisions
- Countries first, then cars. The country list is quick, and it fixes the format before six agents copy it.
- 197 countries: the 193 UN members, plus Vatican City, Palestine, Taiwan and Kosovo.
- Continents follow the UN list, so Russia is in Europe, and Turkey and Cyprus are in Asia.
- 63 countries have cars. The rest get an empty `brands` list, because their cars are foreign brands, were never
  really sold, or have no clear years on Wikipedia.
- At most 5 brands per country and 3 models per brand, best known first. Fewer is fine.
- A brand goes under the country where it started. Volvo is Swedish and Mini is British, whoever owns them now.
- Countries that are gone count as today's country. Lada is under Russia and Trabant is under Germany.
- "About" uses "Automotive industry in <country>". About 46 countries have that page. The others use
  the country's own page.
- Years come from the info box on each Wikipedia page, never from memory.
- A model without pages for its generations gets an empty `generations` list, and then the window shows
  no generation buttons.
- Only passenger cars, with SUVs and pickups. No trucks, buses, motorcycles, race cars or one-off show cars.
- A small brand without a page per model gets one model that points to the brand's page.
- One data file per continent in `cars-data/`, loaded with normal script tags. It's only text, so it stays light.
- We save the lists ourselves: country, flag, brand, model, generation, years and the name of the Wikipedia
  page. The browser gets the text and photo from Wikipedia when a visitor opens a car.
- We don't save the photos. 1,200 of them would be about 65 MB, and each one has its own licence and credit.
- We don't build the lists live from Wikipedia. It would need many requests per visitor, and its lists are
  too messy to show as they are.
- There is no database. The site has no server, so the data is in the `cars-data/` files, and git keeps
  the history.
- Styles use classes, no `style="..."` and no styling by id.
- On phones the country buttons are in a small box that scrolls, or the cars would be too far down.
- Flags stay emoji, because 197 flag images would be heavier. Windows shows letters like "DE" instead.
- Wikipedia blocks fast requests. Agents ask for up to 50 pages at once, wait between requests, and stop
  and wait when they get error 429.

## Tasks

### Part 1: the base, one agent
- [x] **1. Split the data.** Move Germany to `cars-data/europe.js`, make the other five files, and load them in
      `index.html`. Make `check.sh` cover the new folder.
      Check: the home page looks and works the same as before, with no console errors.
- [x] **2. Add all 197 countries** with name, flag, continent, Wikipedia page and an empty `brands` list.
      Needs 1. Check: 54 in Africa, 49 in Asia, 45 in Europe, 23 in North America, 12 in South America,
      14 in Oceania.
- [x] **3. Country buttons and the "About" button** in `index.js`, `index.html` and `styles.css`. Rename the
      Australia dial. Update `dials.md`, which says cars show without picking a country.
      Needs 2. Check: click through all six dials, on computer and phone width.
- [x] **4. Two data checks.** `check.sh` finds missing fields, doubles and countries over the limit.
      A separate `.claude/check-wiki.js` finds Wikipedia pages that don't exist or only list other pages.
      Needs 2. Check: break one entry on purpose and see each check fail.

### Stop: you look at the site and say go

### Part 2: the swarm, six agents at the same time
Each agent collects the `brands` of its own countries in its own file, and one script puts them all in
`cars-data/`. Nobody touches the pages, styles or `index.js`.
All six need 1 to 4. Check for each: both data checks pass, and the agent reports what it wasn't sure about.
- [x] **5. Western and southern Europe:** Germany, France, Italy, UK, Spain and neighbours.
- [x] **6. Northern and eastern Europe:** Sweden, Czech Republic, Romania, Poland, Russia and neighbours.
- [x] **7. East Asia:** Japan, South Korea, North Korea, China, Taiwan, Mongolia.
- [x] **8. The rest of Asia:** India, Iran, Malaysia, Turkey, Vietnam and the others.
- [x] **9. North and South America.**
- [x] **10. Africa and Oceania.**

### Part 3: finish, one agent
- [x] **11. Check everything.** Run both checks on all the data, compare the years of 30 random cars with
      Wikipedia, open every continent, and raise the `?v=` numbers.
      Needs 5 to 10. Check: no console errors, and every box under "What it should do" is ticked.

## Open questions
None.
