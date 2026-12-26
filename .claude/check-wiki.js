// Asks Wikipedia if every page in cars-data/ exists. Needs internet, so check.sh doesn't run it.
// Everything: node .claude/check-wiki.js
// One continent: node .claude/check-wiki.js europe
const { continents, loadContinent } = require('./load-countries.js');

const pagesPerRequest = 50; // the most Wikipedia allows
const pauseSeconds = 2;
const maxTries = 3;

const wait = seconds => new Promise(resolve => setTimeout(resolve, seconds * 1000));

function collectPages(country) {
    const models = country.brands.flatMap(brand => brand.models);
    const generations = models.flatMap(model => model.generations);
    return [country, ...models, ...generations].map(item => item.page);
}

async function askWikipedia(pages) {
    const address = new URL('https://en.wikipedia.org/w/api.php');
    address.search = new URLSearchParams({
        action: 'query',
        titles: pages.join('|'),
        redirects: '1',
        prop: 'pageprops|categories',
        ppprop: 'disambiguation',
        // Pages like "Dodge Charger" that list several cars. Wikipedia doesn't count those as disambiguation.
        clcategories: 'Category:All set index articles',
        cllimit: 'max',
        format: 'json',
        formatversion: '2'
    });

    for (let tries = 1; tries <= maxTries; tries++) {
        const response = await fetch(address, {
            headers: { 'User-Agent': 'static-site-link-check/1.0' },
            signal: AbortSignal.timeout(20000)
        });
        if (response.ok) {
            const content = await response.json();
            if (!content.query) {
                throw new Error(`Wikipedia sent an error: ${JSON.stringify(content.error)}`);
            }
            return content.query;
        }
        if (response.status !== 429) {
            throw new Error(`Wikipedia answered with ${response.status}`);
        }
        const seconds = Number(response.headers.get('retry-after')) || 30;
        console.log(`Wikipedia is busy, waiting ${seconds} seconds.`);
        await wait(seconds);
    }
    throw new Error('Wikipedia keeps saying we ask too much. Try again in a few minutes.');
}

function findProblems(answer) {
    const moved = (answer.redirects || []).map(({ from, to }) => `${from}: sends you to "${to}" instead.`);
    const missing = answer.pages
        .filter(page => page.missing || page.invalid)
        .map(page => `${page.title}: doesn't exist.`);
    const lists = answer.pages
        .filter(page => page.pageprops || page.categories)
        .map(page => `${page.title}: only lists other pages.`);
    return [...moved, ...missing, ...lists];
}

async function main() {
    const chosen = process.argv[2];
    if (chosen && !continents.includes(chosen)) {
        throw new Error(`Pick one of: ${continents.join(', ')}`);
    }
    const countries = (chosen ? [chosen] : continents).flatMap(loadContinent);
    const pages = countries.flatMap(collectPages);
    const problems = [];

    for (let start = 0; start < pages.length; start += pagesPerRequest) {
        if (start > 0) {
            await wait(pauseSeconds);
        }
        const answer = await askWikipedia(pages.slice(start, start + pagesPerRequest));
        problems.push(...findProblems(answer));
    }

    problems.forEach(problem => console.error(problem));
    console.log(`Checked ${pages.length} pages, ${problems.length} with a problem.`);
    process.exitCode = problems.length > 0 ? 1 : 0;
}

main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
