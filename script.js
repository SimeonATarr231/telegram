/* App Config */
const COST_PER_WORD = 0.25;
const WORD_LIMIT = 50;

/* DOM Ref */
const messageInput = document.getElementById("messageInput");
const limitWarning = document.getElementById("limitWarning");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const sentenceCount = document.getElementById("sentenceCount");
const costValue = document.getElementById("costValue");
const themeToggle = document.getElementById("themeToggle");

/* Counting Engine */
function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

function countSentences(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  const matches = trimmed.match(/[.!?]+/g);
  return matches ? matches.length : 0;
}

/* Update Engine */
function updateStats() {
  const text = messageInput.value;
  const words = countWords(text);
  const chars = text.length;
  const sentences = countSentences(text);
  const cost = (words * COST_PER_WORD).toFixed(2);

  wordCount.textContent = words;
  charCount.textContent = chars;
  sentenceCount.textContent = sentences;
  costValue.textContent = `$${cost}`;

  if (words >= WORD_LIMIT) {
    messageInput.classList.add("is-limit-reached");
    limitWarning.hidden = false;
  } else {
    messageInput.classList.remove("is-limit-reached");
    limitWarning.hidden = true;
  }
}

/* Limit Enforcement */
function handleInput(event) {
  const words = countWords(messageInput.value);

  if (words > WORD_LIMIT) {
    const allWords = messageInput.value.trim().split(/\s+/);
    const trimmedWords = allWords.slice(0, WORD_LIMIT);
    messageInput.value = trimmedWords.join(" ");
  }

  updateStats();
}

/* Theme Toggle */
function handleThemeToggle() {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  root.setAttribute("data-theme", next);
  themeToggle.textContent = next === "light" ? "☀" : "☾";
}

/* Event Listeners */
messageInput.addEventListener("input", handleInput);
themeToggle.addEventListener("click", handleThemeToggle);

/* Init */
updateStats();
