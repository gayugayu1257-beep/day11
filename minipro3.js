let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// --- Load data from sessionStorage ---
if (sessionStorage.getItem("startTime")) {
    startTime = Number(sessionStorage.getItem("startTime"));
    elapsedTime = Number(sessionStorage.getItem("elapsedTime"));
    const running = sessionStorage.getItem("running") === "true";

    if (running) {
        startTimer();
    } else {
        updateDisplay(elapsedTime);
    }
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
}

function updateDisplay(ms) {
    timerDisplay.textContent = formatTime(ms);
}

function startTimer() {
    if (sessionStorage.getItem("running") === "true") return; // already running

    sessionStorage.setItem("running", "true");
    startTime = Date.now() - elapsedTime;
    sessionStorage.setItem("startTime", startTime);

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay(elapsedTime);
        sessionStorage.setItem("elapsedTime", elapsedTime);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    sessionStorage.setItem("running", "false");
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    updateDisplay(0);
    sessionStorage.clear();
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);