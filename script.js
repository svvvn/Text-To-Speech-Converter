let speech = new SpeechSynthesisUtterance();
let voices = [];

const voiceSelect = document.querySelector("select");
const textarea = document.querySelector("textarea");
const listenBtn = document.getElementById("listenBtn");
const customAlert = document.getElementById("customAlert");
const rateInput = document.getElementById("rate");
const pitchInput = document.getElementById("pitch");
const modeBtn = document.getElementById("modeBtn");

let speaking = false;

// Populate voices
function populateVoices() {
    voices = window.speechSynthesis.getVoices();

    const arabicVoice =
        voices.find((voice) => voice.lang.startsWith("ar")) || voices[0];

    speech.voice = arabicVoice;
    speech.lang = arabicVoice.lang;

    voiceSelect.innerHTML = "";
    voices.forEach((voice, index) => {
        const option = new Option(`${voice.name} (${voice.lang})`, index);
        voiceSelect.appendChild(option);
    });
}

window.speechSynthesis.onvoiceschanged = populateVoices;

voiceSelect.addEventListener("change", () => {
    speech.voice = voices[voiceSelect.value];
    speech.lang = voices[voiceSelect.value].lang;
});

// Auto resize textarea
textarea.addEventListener("input", () => {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
});

// Alerts
function showAlert(message) {
    customAlert.textContent = message;
    customAlert.classList.remove("hidden");
    customAlert.classList.add("show");
    customAlert.classList.add("shake");
    setTimeout(() => customAlert.classList.remove("shake"), 600);
    setTimeout(() => {
        customAlert.classList.remove("show");
        customAlert.classList.add("hidden");
    }, 3000);
}

// Listen / Stop functionality
listenBtn.addEventListener("click", () => {
    if (speaking) {
        window.speechSynthesis.cancel();
        listenBtn.innerHTML = '<i class="fas fa-headphones"></i> Listen';
        speaking = false;
        return;
    }

    const text = textarea.value.trim();
    if (!text) {
        showAlert("Please enter some text!");
        return;
    }

    speech.text = text;
    speech.rate = parseFloat(rateInput.value);
    speech.pitch = parseFloat(pitchInput.value);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

    listenBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
    speaking = true;

    speech.onend = () => {
        listenBtn.innerHTML = '<i class="fas fa-headphones"></i> Listen';
        speaking = false;
    };
});

// Mode toggle
modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    modeBtn.textContent = document.body.classList.contains("light") ? "ON" : "pm";
});
