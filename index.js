// Home page only: the continent dials, the car rows and the car window.
// The cars themselves are in cars-data.js.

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

// ---------- Continents and their cars ----------

const dialButtons = document.querySelectorAll('.dial-btn');
const countryList = document.getElementById('country-list');
const comingSoon = document.getElementById('coming-soon');

function createCarRow(brand, model) {
    const row = createButton('car-row', '');
    row.append(
        createElement('span', 'car-brand', brand.name),
        createElement('span', 'car-name', model.name),
        createElement('span', 'car-years', model.years)
    );
    row.addEventListener('click', () => openCarWindow(brand, model));
    return row;
}

function createCountry(country) {
    const section = createElement('section', 'country', '');
    section.append(createElement('h2', 'country-name', `${country.flag} ${country.name}`));
    country.brands.forEach(brand => {
        brand.models.forEach(model => section.append(createCarRow(brand, model)));
    });
    return section;
}

function showContinent(button) {
    dialButtons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));

    const found = countries.filter(country => country.continent === button.dataset.continent);
    countryList.replaceChildren(...found.map(createCountry));
    comingSoon.textContent = found.length > 0 ? '' : `${button.textContent.trim()} is coming soon.`;
}

dialButtons.forEach(button => {
    button.addEventListener('click', () => showContinent(button));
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
