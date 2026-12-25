// Finds mistakes in cars-data/ without using the internet. check.sh runs this.
const { continents, loadContinent } = require('./load-countries.js');

// These come from docs/specs/all-countries.md.
const countryTotal = 197;
const maxBrands = 5;
const maxModels = 3;

const problems = [];
const seenCountries = new Set();
const seenPages = new Set();

function checkText(item, fields, where) {
    fields.forEach(field => {
        if (typeof item[field] !== 'string' || item[field].trim() === '') {
            problems.push(`${where}: "${field}" is missing or empty.`);
        }
    });
}

function checkList(item, field, where) {
    if (Array.isArray(item[field])) {
        return item[field];
    }
    problems.push(`${where}: "${field}" has to be a list. Use [] when there are none.`);
    return [];
}

function checkPage(page, where) {
    if (typeof page !== 'string') {
        return; // checkText already reported it
    }
    if (/\s|%|:\/\/|^wiki\//.test(page)) {
        problems.push(`${where}: write the page like "BMW_3_Series", not "${page}".`);
    }
    if (seenPages.has(page)) {
        problems.push(`${where}: the page "${page}" is used twice.`);
    }
    seenPages.add(page);
}

function checkYears(years, where) {
    if (typeof years !== 'string') {
        return; // checkText already reported it
    }
    const match = years.match(/^(\d{4})(?: to (\d{4}|today))?$/);
    if (!match) {
        problems.push(`${where}: write years like "1975 to 1983", "1975 to today" or "1975", not "${years}".`);
    } else if (match[2] && match[2] !== 'today' && match[2] <= match[1]) {
        problems.push(`${where}: "${years}" ends before it starts, or in the same year.`);
    }
}

function checkModel(model, where) {
    checkText(model, ['name', 'years', 'page'], where);
    checkYears(model.years, where);
    checkPage(model.page, where);

    checkList(model, 'generations', where).forEach(generation => {
        const generationWhere = `${where} ${generation.name}`;
        checkText(generation, ['name', 'years', 'page'], generationWhere);
        checkYears(generation.years, generationWhere);
        checkPage(generation.page, generationWhere);
    });
}

function checkBrands(country) {
    const brands = checkList(country, 'brands', country.name);
    if (brands.length > maxBrands) {
        problems.push(`${country.name}: has ${brands.length} brands, the limit is ${maxBrands}.`);
    }
    if (new Set(brands.map(brand => brand.name)).size < brands.length) {
        problems.push(`${country.name}: has the same brand twice.`);
    }
    brands.forEach(brand => {
        const where = `${country.name}, ${brand.name}`;
        checkText(brand, ['name'], where);
        const models = checkList(brand, 'models', where);
        if (models.length === 0 || models.length > maxModels) {
            problems.push(`${where}: has ${models.length} models, it needs 1 to ${maxModels}.`);
        }
        models.forEach(model => checkModel(model, `${where} ${model.name}`));
    });
}

function checkCountry(country, continent) {
    checkText(country, ['name', 'flag', 'continent', 'page'], country.name);
    checkPage(country.page, country.name);
    if (country.continent !== continent) {
        problems.push(`${country.name}: is in ${continent}.js but says "${country.continent}".`);
    }
    if (seenCountries.has(country.name)) {
        problems.push(`${country.name}: is on the site twice.`);
    }
    seenCountries.add(country.name);
    checkBrands(country);
}

continents.forEach(continent => {
    const countries = loadContinent(continent);
    countries.forEach((country, index) => {
        checkCountry(country, continent);
        if (index > 0 && country.name.localeCompare(countries[index - 1].name, 'en') < 0) {
            problems.push(`${country.name}: move it up, ${continent}.js is in alphabetical order.`);
        }
    });
});

if (seenCountries.size !== countryTotal) {
    problems.push(`There are ${seenCountries.size} countries, there should be ${countryTotal}.`);
}

problems.forEach(problem => console.error(problem));
process.exitCode = problems.length > 0 ? 1 : 0;
