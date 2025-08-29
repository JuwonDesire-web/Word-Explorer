// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('results');
const wordDetails = document.getElementById('wordDetails');
const errorMessage = document.getElementById('errorMessage');
const wordTitle = document.getElementById('wordTitle');
const wordPronunciation = document.getElementById('wordPronunciation');
const wordDefinition = document.getElementById('wordDefinition');
const wordExample = document.getElementById('wordExample');
const wordFunFact = document.getElementById('wordFunFact');

// Fun facts for some words (since API doesn't provide fun facts)
const funFacts = {
    "computer": "The first electronic computer, ENIAC, weighed more than 27 tons and occupied about 1,800 square feet!",
    "adventure": "The word 'adventure' comes from the Latin word 'adventurus' meaning 'about to happen'.",
    "science": "The scientific method was first developed by Muslim scientists during the Islamic Golden Age (8th-14th centuries).",
    "imagination": "Albert Einstein once said: 'Imagination is more important than knowledge.'",
    "education": "The oldest university in the world is the University of Bologna, founded in 1088 and still operating today!",
    "technology": "The first computer mouse was made of wood and was invented in 1964 by Douglas Engelbart.",
    "language": "There are approximately 7,000 languages spoken in the world today, but about 40% of them are endangered.",
    "mathematics": "The number zero was invented in India around the 5th century AD and revolutionized mathematics.",
    "creativity": "Studies show that taking regular breaks and daydreaming can actually boost creativity and problem-solving abilities.",
    "discovery": "Many great discoveries happened by accident, including penicillin, microwave ovens, and pacemakers!",
    "internet": "The first message ever sent over the internet was 'LO' - the system crashed before they could complete 'LOGIN'!",
    "robot": "The word 'robot' comes from the Czech word 'robota' meaning 'forced labor' or 'drudgery'.",
    "universe": "The observable universe is about 93 billion light-years in diameter and contains at least 2 trillion galaxies!",
    "energy": "The amount of energy from the sun that hits Earth in one hour is more than the entire world uses in a year!",
    "innovation": "The first computer was so large it filled an entire room, while today's smartphones are millions of times more powerful and fit in your pocket!"
};

async function searchWord() {
    // Trim and remove any newline characters from input
    const searchTerm = searchInput.value.replace(/\n/g, '').trim().toLowerCase();

    hideAllSections();

    if (!searchTerm) {
        showWelcomeMessage();
        return;
    }

    showLoading();

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchTerm}`);
        if (!response.ok) {
            throw new Error('Word not found');
        }
        const data = await response.json();

        // Extract relevant data from API response
        const word = data[0].word;
        const phonetics = data[0].phonetics.find(p => p.text) || {};
        const meanings = data[0].meanings[0];
        const definition = meanings.definitions[0].definition;
        // Provide fallback example if missing or empty
        let example = meanings.definitions[0].example;
        if (!example || example.trim() === "") {
            example = "Example not available for this word.";
        }

        displayWordDetails(word, {
            pronunciation: phonetics.text || "",
            definition: definition,
            example: example,
            funFact: funFacts[word.toLowerCase()] || "No fun fact available for this word."
        });
    } catch (error) {
        showErrorMessage();
    }
}

function displayWordDetails(word, data) {
    wordTitle.textContent = word.charAt(0).toUpperCase() + word.slice(1);
    wordPronunciation.textContent = data.pronunciation;
    wordDefinition.textContent = data.definition;
    wordExample.textContent = data.example;
    wordFunFact.textContent = data.funFact;

    hideAllSections();
    wordDetails.style.display = 'block';

    wordDetails.classList.add('fadeIn');
    wordDetails.scrollIntoView({ behavior: 'smooth' });
}

function showWelcomeMessage() {
    hideAllSections();
    resultsContainer.style.display = 'block';
}

function showErrorMessage() {
    hideAllSections();
    errorMessage.style.display = 'block';
    errorMessage.scrollIntoView({ behavior: 'smooth' });
}

function showLoading() {
    hideAllSections();
    resultsContainer.innerHTML = '<div class="loading" style="margin: 40px auto;"></div>';
    resultsContainer.style.display = 'block';
}

function hideAllSections() {
    resultsContainer.style.display = 'none';
    wordDetails.style.display = 'none';
    errorMessage.style.display = 'none';
    resultsContainer.innerHTML = `
        <div class="welcome-message">
            <h2>Welcome to Juwon's Word Explorer!</h2>
            <p>Type any word in the search bar above to discover its meaning, pronunciation, and examples.</p>
            <p>Try searching for words like: "computer", "adventure", "science", or "imagination"</p>
        </div>
    `;
}

searchBtn.addEventListener('click', searchWord);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWord();
    }
});

const wotdWord = document.getElementById('wotdWord');
const wotdPronunciation = document.getElementById('wotdPronunciation');
const wotdDefinition = document.getElementById('wotdDefinition');
const wotdExample = document.getElementById('wotdExample');
const wotdFunFact = document.getElementById('wotdFunFact');

// List of words for Word of the Day
const wordOfTheDayList = [
    "computer",
    "adventure",
    "science",
    "imagination",
    "education",
    "technology",
    "language",
    "mathematics",
    "creativity",
    "discovery",
    "internet",
    "robot",
    "universe",
    "energy",
    "innovation"
];

// Function to get Word of the Day based on date
function getWordOfTheDay() {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    const index = dayOfYear % wordOfTheDayList.length;
    return wordOfTheDayList[index];
}

// Fetch and display Word of the Day
async function displayWordOfTheDay() {
    const word = getWordOfTheDay();
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!response.ok) {
            throw new Error('Word not found');
        }
        const data = await response.json();

        const phonetics = data[0].phonetics.find(p => p.text) || {};
        const meanings = data[0].meanings[0];
        const definition = meanings.definitions[0].definition;
        let example = meanings.definitions[0].example;
        if (!example || example.trim() === "") {
            example = "Example not available for this word.";
        }

        wotdWord.textContent = word.charAt(0).toUpperCase() + word.slice(1);
        wotdPronunciation.textContent = phonetics.text || "";
        wotdDefinition.textContent = definition;
        wotdExample.textContent = example;
        wotdFunFact.textContent = funFacts[word.toLowerCase()] || "No fun fact available for this word.";
    } catch (error) {
        wotdWord.textContent = "Word of the Day";
        wotdDefinition.textContent = "Unable to load word of the day.";
        wotdPronunciation.textContent = "";
        wotdExample.textContent = "";
        wotdFunFact.textContent = "";
    }
}

window.addEventListener('load', () => {
    searchInput.focus();
    hideAllSections();
    displayWordOfTheDay();
});
