// Home page only: the continent dials, the country buttons, the brands with their models, and the car window.
// The countries and cars themselves are in the cars-data folder, one file per continent.

function createElement(tag, className, text = '') {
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

// Lights up the picked button of a group and turns the others off.
function markPicked(group, picked) {
    group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === picked)));
}

// ---------- Continents, countries and their cars ----------

const countries = [...africa, ...asia, ...europe, ...northAmerica, ...oceania, ...southAmerica];

const dials = document.querySelector('.dials');
const countryButtons = document.getElementById('country-buttons');
const countryView = document.getElementById('country-view');
const countryNote = document.getElementById('country-note');

function createModel(brand, model) {
    const item = createElement('div', 'model');
    const openButton = createButton('model-btn');
    openButton.append(
        createElement('span', 'model-name', model.name),
        createElement('span', 'car-years', model.years)
    );
    openButton.addEventListener('click', () => openModel(brand, model));
    item.append(openButton);

    if (model.generations.length > 0) {
        const list = createElement('div', 'model-generations');
        model.generations.forEach(generation => {
            const button = createButton('model-generation-btn', generation.name);
            button.title = generation.years;
            button.addEventListener('click', () => openModel(brand, model, generation));
            list.append(button);
        });
        item.append(list);
    }
    return item;
}

// The brands of a country next to the models of the picked brand.
function createBrandPanel(brands) {
    const panel = createElement('div', 'brand-panel');
    const brandList = createElement('div', 'brand-list');
    const modelList = createElement('div', 'model-list');

    function showBrand(brand, button) {
        markPicked(brandList, button);
        modelList.replaceChildren(...brand.models.map(model => createModel(brand, model)));
    }

    const buttons = brands.map(brand => {
        const button = createButton('brand-btn', brand.name);
        button.append(createElement('span', 'brand-count', String(brand.models.length)));
        button.addEventListener('click', () => showBrand(brand, button));
        return button;
    });
    brandList.append(...buttons);
    showBrand(brands[0], buttons[0]);
    panel.append(brandList, modelList);
    return panel;
}

function createCountry(country) {
    const section = createElement('section', 'country');
    const header = createElement('div', 'country-header');
    const aboutButton = createButton('small-btn', `About ${country.name}`);
    aboutButton.addEventListener('click', () => openCountry(country));
    header.append(createElement('h2', 'country-name', `${country.flag} ${country.name}`), aboutButton);
    section.append(header);
    if (country.brands.length > 0) {
        section.append(createBrandPanel(country.brands));
    }
    return section;
}

function showCountry(country, button) {
    markPicked(countryButtons, button);
    countryView.replaceChildren(createCountry(country));
    countryNote.textContent = country.brands.length > 0 ? '' : `No cars from ${country.name} yet.`;
}

function createCountryButton(country) {
    const button = createButton('small-btn', `${country.flag} ${country.name}`);
    button.addEventListener('click', () => showCountry(country, button));
    return button;
}

function showContinent(dial) {
    markPicked(dials, dial);

    const found = countries.filter(country => country.continent === dial.dataset.continent);
    const withCars = found.filter(country => country.brands.length > 0);
    const withoutCars = found.filter(country => country.brands.length === 0);
    const sorted = [...withCars, ...withoutCars];
    const buttons = sorted.map(createCountryButton);
    countryButtons.replaceChildren(...buttons);
    countryButtons.scrollTop = 0;
    showCountry(sorted[0], buttons[0]);
}

dials.querySelectorAll('button').forEach(dial => {
    dial.addEventListener('click', () => showContinent(dial));
});
showContinent(document.querySelector('[data-continent="europe"]'));

// ---------- Car window ----------

const carWindow = document.getElementById('car-window');
const carTitle = document.getElementById('car-window-title');
const carYears = document.getElementById('car-window-years');
const generationButtons = document.getElementById('generation-buttons');
const carStatus = document.getElementById('car-window-status');
const retryButton = document.getElementById('car-window-retry');
const photoFrame = document.getElementById('car-window-frame');
const carPhoto = document.getElementById('car-window-photo');
const carSummary = document.getElementById('car-window-summary');
const wikipediaLink = document.getElementById('car-window-link');

// Pages we already loaded, so going back to one doesn't ask Wikipedia again.
const loadedPages = new Map();

// What the window shows now: a title, years and a Wikipedia page.
let currentEntry = null;

// Counts up on every request, so we can tell when an answer is no longer the newest one.
let latestRequest = 0;

// Used when the bigger photo doesn't exist. Empty once we've tried it.
let smallPhoto = '';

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
        photoFrame.hidden = true;
        return;
    }
    // Wikipedia gives a 330 pixel photo, which looks blurry here. The size is part of its address.
    smallPhoto = content.thumbnail.source;
    carPhoto.src = smallPhoto.replace(/\/\d+px-/, '/500px-');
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
    photoFrame.hidden = false;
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
        photoFrame.hidden = true;
        carStatus.textContent = "Couldn't load this right now.";
        retryButton.hidden = false;
    }
}

function createGenerationButton(label, entry) {
    const button = createButton('small-btn', label);
    button.addEventListener('click', () => {
        markPicked(generationButtons, button);
        showEntry(entry);
    });
    return button;
}

function openCarWindow(entry) {
    carWindow.showModal();
    carWindow.scrollTop = 0;
    showEntry(entry);
}

function openCountry(country) {
    // Often a flag or coat of arms, so show all of it instead of filling the frame.
    carPhoto.classList.add('car-window-photo-whole');
    generationButtons.replaceChildren();
    openCarWindow({ title: country.name, years: '', page: country.page });
}

// Starts on the overview, or on a generation when the visitor picked one.
function openModel(brand, model, pickedGeneration) {
    const modelTitle = `${brand.name} ${model.name}`;
    let firstEntry = { title: modelTitle, years: model.years, page: model.page };
    let firstButton = createGenerationButton('Overview', firstEntry);
    const buttons = [firstButton];

    model.generations.forEach(generation => {
        const entry = {
            title: `${modelTitle} ${generation.name}`,
            years: generation.years,
            page: generation.page
        };
        const button = createGenerationButton(generation.name, entry);
        buttons.push(button);
        if (generation === pickedGeneration) {
            firstEntry = entry;
            firstButton = button;
        }
    });

    carPhoto.classList.remove('car-window-photo-whole');
    generationButtons.replaceChildren();
    // Without generations there is nothing to switch to, so the Overview button isn't needed either.
    if (model.generations.length > 0) {
        generationButtons.append(...buttons);
        markPicked(generationButtons, firstButton);
    }
    openCarWindow(firstEntry);
}

document.getElementById('car-window-close').addEventListener('click', () => carWindow.close());
retryButton.addEventListener('click', () => showEntry(currentEntry));

carPhoto.addEventListener('error', () => {
    if (smallPhoto) {
        carPhoto.src = smallPhoto;
        smallPhoto = '';
        return;
    }
    photoFrame.hidden = true;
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
