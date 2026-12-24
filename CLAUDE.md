# AutoLegacy
Static car-history site. Shared beginner project, several people push to it.

# How to talk to me
- Talk like a friend who knows code: relaxed, plain words, short sentences, straight to the point.
- In chat, write normal sentences and use commas or periods where you'd put a dash.
  Skip bullet points, tables, headings and bold. Numbered steps and code blocks are fine
  when I have to do or copy something.
- Say it once, then stop. No recap and no list of extras I didn't ask about.
- Still tell me when something failed, is risky or wasn't checked.

# Rules
- Read `CODING_STANDARDS.md` before writing or reviewing any code here. New code rules go there.
- If something I ask for would make the site slow, say so and suggest the lighter version.
- The login (`1` / `1`) is a browser-only demo, not real security.

# Specs
- New features get a spec first; bug fixes and small edits don't.
- One file per feature: `docs/specs/<feature>.md`, from `docs/specs/TEMPLATE.md` (use it instead
  of a skill's own template). Name the branch `<feature>` too, so reviews find the spec.
- This is the issue tracker for skills like `/to-spec`: "publish" means write that file, no labels.
- Build only what the spec says. If the plan changes, update the spec first.

# Checking work
- No `/tdd` here: the site is mostly layout and has no test setup.
- Run `.claude/check.sh` (checks every script), then `python3 -m http.server 8000` and open the pages you
  changed. Done means no console errors.

# Deploy
Every push to `main` goes live, including this file. Work on a branch; no secrets in the repo.

# Next up
- More countries and brands for the car window. The list is at the top of `index.js`.

# Known bugs (delete when fixed)
- Particles never stop and are far too many: the code is in `script.js` twice, and
  `login.html` loads the script twice.
- `register.html` never checks that the passwords match.
- `cars.html`, `news.html` and `contact.html` are linked but don't exist.
