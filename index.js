// Home page only: the continent buttons, the country cards and the car window.

// To add a car, copy a model. "page" is the last part of its Wikipedia address.
const brandsByCountry = {
    germany: [
        {
            name: 'BMW',
            models: [
                {
                    name: '3 Series',
                    years: '1975 to today',
                    page: 'BMW_3_Series',
                    generations: [
                        { name: 'E21', years: '1975 to 1983', page: 'BMW_3_Series_(E21)' },
                        { name: 'E30', years: '1982 to 1994', page: 'BMW_3_Series_(E30)' },
                        { name: 'E36', years: '1990 to 2000', page: 'BMW_3_Series_(E36)' },
                        { name: 'E46', years: '1997 to 2006', page: 'BMW_3_Series_(E46)' },
                        { name: 'E90', years: '2004 to 2013', page: 'BMW_3_Series_(E90)' },
                        { name: 'F30', years: '2011 to 2018', page: 'BMW_3_Series_(F30)' },
                        { name: 'G20', years: '2018 to 2026', page: 'BMW_3_Series_(G20)' }
                    ]
                }
            ]
        },
        {
            name: 'Volkswagen',
            models: [
                {
                    name: 'Golf',
                    years: '1974 to today',
                    page: 'Volkswagen_Golf',
                    generations: [
                        { name: 'Mk1', years: '1974 to 1983', page: 'Volkswagen_Golf_Mk1' },
                        { name: 'Mk2', years: '1983 to 1992', page: 'Volkswagen_Golf_Mk2' },
                        { name: 'Mk3', years: '1991 to 1998', page: 'Volkswagen_Golf_Mk3' },
                        { name: 'Mk4', years: '1997 to 2006', page: 'Volkswagen_Golf_Mk4' },
                        { name: 'Mk5', years: '2003 to 2009', page: 'Volkswagen_Golf_Mk5' },
                        { name: 'Mk6', years: '2008 to 2013', page: 'Volkswagen_Golf_Mk6' },
                        { name: 'Mk7', years: '2012 to 2020', page: 'Volkswagen_Golf_Mk7' },
                        { name: 'Mk8', years: '2019 to today', page: 'Volkswagen_Golf_Mk8' }
                    ]
                }
            ]
        },
        {
            name: 'Porsche',
            models: [
                {
                    name: '911',
                    years: '1964 to today',
                    page: 'Porsche_911',
                    generations: [
                        { name: 'Classic', years: '1964 to 1989', page: 'Porsche_911_(classic)' },
                        { name: '930 Turbo', years: '1975 to 1989', page: 'Porsche_911_(930)' },
                        { name: '964', years: '1989 to 1993', page: 'Porsche_911_(964)' },
                        { name: '993', years: '1994 to 1998', page: 'Porsche_911_(993)' },
                        { name: '996', years: '1997 to 2004', page: 'Porsche_911_(996)' },
                        { name: '997', years: '2004 to 2013', page: 'Porsche_911_(997)' },
                        { name: '991', years: '2011 to 2019', page: 'Porsche_911_(991)' },
                        { name: '992', years: '2019 to today', page: 'Porsche_911_(992)' }
                    ]
                }
            ]
        }
    ]
};

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function createButton(className, text) {
    const button = createElement('button', className, text);
    button.type = 'button';
    return button;
}

// ---------- Continents ----------

const continentButtons = document.querySelectorAll('.continent-btn');
const comingSoon = document.getElementById('coming-soon');

function showContinent(button) {
    continentButtons.forEach(other => other.classList.toggle('active', other === button));

    const display = document.getElementById(`${button.dataset.continent}-display`);
    document.querySelectorAll('.countries-display').forEach(other => {
        other.classList.toggle('active', other === display);
    });

    comingSoon.textContent = display ? '' : `${button.textContent.trim()} is coming soon.`;
}

continentButtons.forEach(button => {
    button.addEventListener('click', () => showContinent(button));
});
showContinent(document.querySelector('[data-continent="europe"]'));

// ---------- Countries and their cars ----------

function createCarCard(brand, model) {
    const card = createButton('car-card', '');
    card.append(
        createElement('span', 'car-name', model.name),
        createElement('span', 'car-years', model.years)
    );
    card.addEventListener('click', () => openCarWindow(brand, model));
    return card;
}

function fillCountryCars(container, brands) {
    brands.forEach(brand => {
        const grid = createElement('div', 'countries-grid', '');
        brand.models.forEach(model => grid.append(createCarCard(brand, model)));
        container.append(createElement('h4', 'brand-name', brand.name), grid);
    });
}

document.querySelectorAll('.country-card').forEach(card => {
    const country = card.dataset.country;
    const cars = document.getElementById(`${country}-cars`);

    card.querySelector('.brand-count').textContent = `${brandsByCountry[country].length} brands`;
    fillCountryCars(cars, brandsByCountry[country]);

    card.addEventListener('click', () => {
        cars.hidden = !cars.hidden;
        card.setAttribute('aria-expanded', String(!cars.hidden));
    });
});

// ---------- Car window ----------

const carWindow = document.getElementById('car-window');
const carTitle = document.getElementById('car-window-title');
const carYears = document.getElementById('car-window-years');
const generationButtons = document.getElementById('generation-buttons');
const carStatus = document.getElementById('car-window-status');
const retryButton = document.getElementById('car-window-retry');
const carPhoto = document.getElementById('car-window-photo');
const carSummary = document.getElementById('car-window-summary');
const wikipediaLink = document.getElementById('car-window-link');

// Pages we already loaded, so going back to one doesn't ask Wikipedia again.
const loadedPages = new Map();

// What the window shows now: a title, years and a Wikipedia page.
let currentEntry = null;

// Counts up on every request, so we can tell when an answer is no longer the newest one.
let latestRequest = 0;

async function loadPage(page) {
    if (loadedPages.has(page)) {
        return loadedPages.get(page);
    }
    const address = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page)}`;
    const response = await fetch(address, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
        throw new Error(`Wikipedia answered with ${response.status}`);
    }
    const content = await response.json();
    loadedPages.set(page, content);
    return content;
}

function showPhoto(content, title) {
    if (!content.thumbnail) {
        return;
    }
    carPhoto.src = content.thumbnail.source;
    carPhoto.width = content.thumbnail.width;
    carPhoto.height = content.thumbnail.height;
    carPhoto.alt = title;
    carPhoto.hidden = false;
}

async function showEntry(entry) {
    currentEntry = entry;
    latestRequest += 1;
    const thisRequest = latestRequest;
    carTitle.textContent = entry.title;
    carYears.textContent = entry.years;
    wikipediaLink.href = `https://en.wikipedia.org/wiki/${encodeURIComponent(entry.page)}`;

    // Clear the last car, so its photo never sits next to this car's name.
    carPhoto.hidden = true;
    carPhoto.removeAttribute('src');
    carSummary.textContent = '';
    retryButton.hidden = true;
    carStatus.textContent = 'Loading...';

    try {
        const content = await loadPage(entry.page);
        // The visitor may have clicked again while this was loading.
        if (thisRequest !== latestRequest) {
            return;
        }
        carStatus.textContent = '';
        carSummary.textContent = content.extract;
        showPhoto(content, entry.title);
    } catch (error) {
        if (thisRequest !== latestRequest) {
            return;
        }
        carStatus.textContent = "Couldn't load this right now.";
        retryButton.hidden = false;
    }
}

function createGenerationButton(label, entry) {
    const button = createButton('generation-btn', label);
    button.addEventListener('click', () => {
        selectGenerationButton(button);
        showEntry(entry);
    });
    return button;
}

function selectGenerationButton(selected) {
    generationButtons.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(button === selected));
    });
}

function openCarWindow(brand, model) {
    const modelTitle = `${brand.name} ${model.name}`;
    const overview = { title: modelTitle, years: model.years, page: model.page };
    const overviewButton = createGenerationButton('Overview', overview);

    generationButtons.replaceChildren(overviewButton);
    model.generations.forEach(generation => {
        const entry = {
            title: `${modelTitle} ${generation.name}`,
            years: generation.years,
            page: generation.page
        };
        generationButtons.append(createGenerationButton(generation.name, entry));
    });

    selectGenerationButton(overviewButton);
    carWindow.showModal();
    carWindow.scrollTop = 0;
    showEntry(overview);
}

document.getElementById('car-window-close').addEventListener('click', () => carWindow.close());
retryButton.addEventListener('click', () => showEntry(currentEntry));

carPhoto.addEventListener('error', () => {
    carPhoto.hidden = true;
    carStatus.textContent = "Couldn't load the photo.";
});

// The content fills the whole window, so a click on the dialog itself is a click outside it.
// The press has to start outside too, or selecting text and letting go outside would close it.
let pressStartedOutside = false;
carWindow.addEventListener('pointerdown', event => {
    pressStartedOutside = event.target === carWindow;
});
carWindow.addEventListener('click', event => {
    if (pressStartedOutside && event.target === carWindow) {
        carWindow.close();
    }
});
