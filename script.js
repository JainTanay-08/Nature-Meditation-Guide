const locations = {
    default: {
        intro: "Find a comfortable position and gently close your eyes.",
        breathe: "Inhale deeply, feeling the cool air fill your lungs... and exhale slowly.",
        senses: "Imagine the gentle whispers of the wind surrounding you in this peaceful space.",
        closing: "Carry this stillness with you as you return to your day. You are at peace."
    },
    forest: {
        intro: "Step onto the soft, mossy floor of the ancient forest.",
        breathe: "Breathe in the scent of pine and damp earth... exhale all your tension.",
        senses: "Listen to the distant song of a bird and the rustle of leaves high above.",
        closing: "The strength of the trees is now within you. Open your eyes when ready."
    },
    ocean: {
        intro: "Stand where the soft sand meets the rhythmic tide.",
        breathe: "Match your breath to the waves... Inhale as they rise, exhale as they recede.",
        senses: "Feel the warm sun on your skin and the salt spray in the air.",
        closing: "Let the ocean's vastness calm your mind. You are grounded and clear."
    },
    mountain: {
        intro: "Look out from the summit at the world stretched out below.",
        breathe: "Breathe in the crisp, thin mountain air... exhale and let go of the noise.",
        senses: "The silence here is profound. Feel the solid rock beneath your feet.",
        closing: "You have found your peak. Carry this height and clarity with you."
    }
};

const inputSection = document.getElementById('input-section');
const meditationSection = document.getElementById('meditation-section');
const locationInput = document.getElementById('location-input');
const generateBtn = document.getElementById('generate-btn');
const resetBtn = document.getElementById('reset-btn');
const timerDisplay = document.getElementById('timer');
const progressBar = document.getElementById('progress-bar');
const scriptContent = document.getElementById('script-content');
const scriptLocation = document.getElementById('script-location');

let timerInterval;
const MEDITATION_DURATION = 60; // seconds

function getTemplate(input) {
    const loc = input.toLowerCase();
    if (loc.includes('forest') || loc.includes('pine') || loc.includes('wood')) return locations.forest;
    if (loc.includes('ocean') || loc.includes('sea') || loc.includes('beach') || loc.includes('shore')) return locations.ocean;
    if (loc.includes('mountain') || loc.includes('peak') || loc.includes('snow')) return locations.mountain;
    return {
        intro: `Take a deep breath and transport yourself to ${input}.`,
        breathe: "Inhale the unique energy of this place... and release all weight from your shoulders.",
        senses: `Visualize the colors and textures of ${input} blooming in your mind's eye.`,
        closing: "This sanctuary is always within you. Peace is yours."
    };
}

function startMeditation() {
    const location = locationInput.value.trim() || "Nature's Sanctuary";
    const template = getTemplate(location);

    scriptLocation.textContent = location;
    inputSection.classList.add('hidden');
    meditationSection.classList.remove('hidden');

    let timeLeft = MEDITATION_DURATION;
    updateProgress(timeLeft);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateProgress(timeLeft);

        // Update script content based on time
        if (timeLeft > 50) {
            scriptContent.textContent = template.intro;
        } else if (timeLeft > 30) {
            scriptContent.textContent = template.breathe;
        } else if (timeLeft > 10) {
            scriptContent.textContent = template.senses;
        } else if (timeLeft > 0) {
            scriptContent.textContent = template.closing;
        } else {
            clearInterval(timerInterval);
            scriptContent.textContent = "Take one final deep breath. Welcome back.";
            timerDisplay.textContent = "Done";
        }
    }, 1000);
}

function updateProgress(time) {
    timerDisplay.textContent = time;
    const percentage = (time / MEDITATION_DURATION) * 100;
    progressBar.style.width = `${percentage}%`;
}

function resetApp() {
    clearInterval(timerInterval);
    locationInput.value = '';
    inputSection.classList.remove('hidden');
    meditationSection.classList.add('hidden');
    timerDisplay.textContent = MEDITATION_DURATION;
    progressBar.style.width = '100%';
    scriptContent.textContent = '';
}

generateBtn.addEventListener('click', startMeditation);
resetBtn.addEventListener('click', resetApp);

locationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startMeditation();
});
