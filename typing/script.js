const textDisplay = document.getElementById("text-display");
const textInput = document.getElementById("text-input");
const speedDisplay = document.getElementById("speed");
const accuracyDisplay = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart");

const texts = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing fast requires practice and precision.",
  "JavaScript is a powerful programming language.",
  "Stay consistent and keep improving every day."
];

let startTime, timerRunning = false;
let originalText = "";

function startTest() {
  originalText = texts[Math.floor(Math.random() * texts.length)];
  textDisplay.textContent = originalText;
  textInput.value = "";
  speedDisplay.textContent = "Speed: 0 WPM";
  accuracyDisplay.textContent = "Accuracy: 0%";
  timerRunning = false;
}

function updateResults() {
  const typedText = textInput.value;

  if (!timerRunning && typedText.length > 0) {
    startTime = new Date();
    timerRunning = true;
  }

  if (!timerRunning) return;

  const currentTime = new Date();
  const elapsedTime = (currentTime - startTime) / 1000 / 60; // in minutes

  const wordsTyped = typedText.trim().split(/\s+/).filter(Boolean).length;
  const wpm = elapsedTime > 0 ? Math.round(wordsTyped / elapsedTime) : 0;

  // Calculate accuracy only for the typed portion
  let correct = 0;
  const lengthToCompare = Math.min(typedText.length, originalText.length);
  for (let i = 0; i < lengthToCompare; i++) {
    if (typedText[i] === originalText[i]) correct++;
  }

  const accuracy = lengthToCompare > 0
    ? Math.round((correct / lengthToCompare) * 100)
    : 0;

  speedDisplay.textContent = `Speed: ${wpm} WPM`;
  accuracyDisplay.textContent = `Accuracy: ${accuracy}%`;
}


textInput.addEventListener("input", updateResults);
restartBtn.addEventListener("click", startTest);

Window.onload = startTest;
