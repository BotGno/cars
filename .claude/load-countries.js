// Reads the files in cars-data/ for the two data checks.
const fs = require('node:fs');
const path = require('node:path');

// The file of each continent, and the name of the list inside it.
const files = {
    'africa': 'africa',
    'asia': 'asia',
    'europe': 'europe',
    'north-america': 'northAmerica',
    'oceania': 'oceania',
    'south-america': 'southAmerica'
};

function loadContinent(continent) {
    const file = path.join(__dirname, '..', 'cars-data', `${continent}.js`);
    const code = fs.readFileSync(file, 'utf8');
    // The files are made for a browser, so they have no exports. This runs one and hands back its list.
    return new Function(`${code}\nreturn ${files[continent]};`)();
}

module.exports = { continents: Object.keys(files), loadContinent };
