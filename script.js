
const startButton = document.getElementById("startButton");
const surpriseOverlay = document.getElementById("surpriseOverlay");
const envelopeArea = document.getElementById("envelopeArea");
const openLetterButton = document.getElementById("openLetterButton");
const letterContent = document.getElementById("letterContent");
const closeSurpriseButton = document.getElementById("closeSurpriseButton");

const musicButton = document.getElementById("musicButton");
const lastSurpriseButton = document.getElementById("lastSurpriseButton");
const finalMessage = document.getElementById("finalMessage");

// OPEN THE SURPRISE

startButton.addEventListener("click", function () {
    surpriseOverlay.classList.add("show");
    document.body.style.overflow = "hidden";

    envelopeArea.style.display = "block";
    letterContent.classList.remove("open");
});

// OPEN THE LETTER

openLetterButton.addEventListener("click", function () {
    envelopeArea.style.display = "none";

    letterContent.classList.remove("open");
    void letterContent.offsetWidth;
    letterContent.classList.add("open");
});

// CLOSE THE SURPRISE

closeSurpriseButton.addEventListener("click", function () {
    surpriseOverlay.classList.remove("show");
    document.body.style.overflow = "";
});

// ESCAPE KEY TO CLOSE

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        surpriseOverlay.classList.remove("show");
        document.body.style.overflow = "";
    }
});

// BACKGROUND PIANO MUSIC

let audioContext;
let musicTimer = null;
let musicPlaying = false;
let melodyPosition = 0;

const melody = [
    261.63, 329.63, 392.00, 329.63,
    293.66, 349.23, 440.00, 349.23,
    261.63, 329.63, 392.00, 440.00,
    392.00, 349.23, 329.63, 261.63
];

function playPianoNote(frequency) {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    const now = audioContext.currentTime;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.10, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.8);
}

function playNextMelodyNote() {
    playPianoNote(melody[melodyPosition]);

    melodyPosition++;

    if (melodyPosition >= melody.length) {
        melodyPosition = 0;
    }
}

async function startBackgroundMusic() {
    try {
        if (!audioContext) {
            audioContext = new (
                window.AudioContext || window.webkitAudioContext
            )();
        }

        await audioContext.resume();

        if (musicPlaying) return;

        musicPlaying = true;
        musicButton.textContent = "♫ Pause Music";

        playNextMelodyNote();

        musicTimer = setInterval(function () {
            if (musicPlaying) {
                playNextMelodyNote();
            }
        }, 850);

    } catch (error) {
        console.error("Music error:", error);
    }
}

function pauseBackgroundMusic() {
    musicPlaying = false;

    if (musicTimer !== null) {
        clearInterval(musicTimer);
        musicTimer = null;
    }

    musicButton.textContent = "♫ Play Music";
}

musicButton.addEventListener("click", function () {
    if (musicPlaying) {
        pauseBackgroundMusic();
    } else {
        startBackgroundMusic();
    }
});

// FINAL SURPRISE

lastSurpriseButton.addEventListener("click", function () {
    finalMessage.classList.toggle("show");

    if (finalMessage.classList.contains("show")) {
        lastSurpriseButton.textContent = "A Little Message for You ♡";

        setTimeout(function () {
            finalMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);

    } else {
        lastSurpriseButton.textContent = "One Last Surprise... ♡";
    }
});

// PIANO KEYBOARD

const notes = {
    C4: 261.63,
    Cs4: 277.18,
    D4: 293.66,
    Ds4: 311.13,
    E4: 329.63,
    F4: 349.23,
    Fs4: 369.99,
    G4: 392.00,
    Gs4: 415.30,
    A4: 440.00,
    As4: 466.16,
    B4: 493.88
};

document.querySelectorAll("[data-note]").forEach(function (key) {
    key.addEventListener("click", async function () {

        if (!audioContext) {
            audioContext = new (
                window.AudioContext || window.webkitAudioContext
            )();
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        const frequency = notes[key.dataset.note];

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(now);
        oscillator.stop(now + 0.8);
    });
});
