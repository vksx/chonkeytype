const WORDS = [
  "a",
  "about",
  "all",
  "also",
  "and",
  "as",
  "at",
  "be",
  "because",
  "but",
  "by",
  "can",
  "come",
  "could",
  "day",
  "do",
  "even",
  "find",
  "first",
  "for",
  "from",
  "get",
  "give",
  "go",
  "have",
  "he",
  "her",
  "here",
  "him",
  "his",
  "how",
  "i",
  "if",
  "in",
  "into",
  "it",
  "its",
  "just",
  "know",
  "like",
  "look",
  "make",
  "man",
  "many",
  "me",
  "more",
  "my",
  "new",
  "no",
  "not",
  "now",
  "of",
  "on",
  "one",
  "only",
  "or",
  "other",
  "our",
  "out",
  "people",
  "say",
  "see",
  "she",
  "so",
  "some",
  "take",
  "tell",
  "than",
  "that",
  "the",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "thing",
  "think",
  "this",
  "those",
  "time",
  "to",
  "two",
  "up",
  "use",
  "very",
  "want",
  "way",
  "we",
  "well",
  "what",
  "when",
  "which",
  "who",
  "will",
  "with",
  "would",
  "year",
  "you",
  "your",
  "after",
  "again",
  "air",
  "along",
  "another",
  "any",
  "around",
  "away",
  "back",
  "because",
  "before",
  "below",
  "between",
  "both",
  "call",
  "change",
  "come",
  "day",
  "different",
  "down",
  "each",
  "end",
  "even",
  "every",
  "few",
  "find",
  "follow",
  "food",
  "form",
  "get",
  "go",
  "good",
  "great",
  "group",
  "hand",
  "help",
  "high",
  "home",
  "house",
  "important",
  "keep",
  "kind",
  "land",
  "large",
  "last",
  "learn",
  "leave",
  "left",
  "let",
  "life",
  "light",
  "line",
  "little",
  "live",
  "long",
  "look",
  "made",
  "make",
  "man",
  "many",
  "mean",
  "men",
  "might",
  "mile",
  "more",
  "most",
  "mother",
  "move",
  "much",
  "must",
  "name",
  "near",
  "need",
  "never",
  "next",
  "night",
  "number",
  "often",
  "old",
  "once",
  "open",
  "own",
  "page",
  "paper",
  "part",
  "picture",
  "place",
  "plant",
  "play",
  "point",
  "put",
  "question",
  "quick",
  "quite",
  "read",
  "right",
  "river",
  "run",
  "same",
  "saw",
  "school",
  "sea",
  "second",
  "seem",
  "sentence",
  "set",
  "should",
  "show",
  "side",
  "small",
  "something",
  "sometimes",
  "song",
  "soon",
  "sound",
  "spell",
  "start",
  "state",
  "still",
  "story",
  "study",
  "sun",
  "talk",
  "tell",
  "thought",
  "three",
  "through",
  "together",
  "too",
  "top",
  "tree",
  "try",
  "turn",
  "us",
  "walk",
  "want",
  "watch",
  "water",
  "white",
  "while",
  "why",
  "without",
  "word",
  "work",
  "world",
  "write",
  "year",
];

const bodyElement = document.body;
const darkModeToggle = document.getElementById("dark-mode-toggle");
const quoteDisplayElement = document.getElementById("quote-display");
const quoteInputElement = document.getElementById("quote-input");
const caretElement = document.getElementById("caret");
const timerDisplayElement = document.getElementById("timer-display");
const timeSettings = document.getElementById("time-settings");
const textModeSettings = document.getElementById("text-mode-settings");
const resultsScreen = document.getElementById("results-screen");
const finalWpmElement = document.getElementById("final-wpm");
const finalRawWpmElement = document.getElementById("final-raw-wpm");
const finalAccuracyElement = document.getElementById("final-accuracy");

let timer;
let testActive = false;
let testDuration = 15;
let textMode = "lowercase";
let errors = 0;
let totalTyped = 0;
let currentQuote = "";
let charIndexOffset = 0;
const WORD_LIST_KEY = "customWordList";
function loadWordList() {
  const saved = localStorage.getItem(WORD_LIST_KEY);
  return saved ? JSON.parse(saved) : null;
}
function saveWordList(words) {
  localStorage.setItem(WORD_LIST_KEY, JSON.stringify(words));
}

quoteInputElement.addEventListener("input", handleInput);

document.addEventListener("keydown", (event) => {
  if (testActive && event.key === "Backspace") {
    const isMac = navigator.platform.toUpperCase().includes("MAC");
    const modifierKeyPressed = isMac ? event.metaKey : event.ctrlKey;
    if (modifierKeyPressed) {
      event.preventDefault();
      handleWordErase();
      return;
    }
  }

  if (event.key === "Enter") {
    event.preventDefault();
    startNewTest();
    return;
  }

  if (!testActive) {
    quoteInputElement.focus();
  }
});

quoteDisplayElement.addEventListener("click", () => quoteInputElement.focus());

timeSettings.addEventListener("click", (e) => {
  if (e.target.classList.contains("option-btn")) {
    if (e.target.dataset.time === "custom") {
      const input = document.getElementById("custom-duration");
      testDuration = parseInt(input.value) || 15;
    } else {
      testDuration = parseInt(e.target.dataset.time);
    }
    timeSettings.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");
    startNewTest();
  }
});
    startNewTest();
  }
});

darkModeToggle.addEventListener("click", () => {
  const currentTheme = bodyElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  bodyElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

textModeSettings.addEventListener("click", (e) => {
  if (e.target.classList.contains("option-btn")) {
    textMode = e.target.dataset.mode;
    textModeSettings.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");
    startNewTest();
  }
});

function generateWords(count) {
  const words = [];
  for (let i = 0; i < count; i++) {
    words.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
  }

  let text = words.join(" ");

  if (textMode === "normal") {
    text = text.charAt(0).toUpperCase() + text.slice(1);
    const wordArr = text.split(" ");
    let sentenceLength = 0;
    const minSentence = 6;
    const maxSentence = 10;
    let nextSentence =
      Math.floor(Math.random() * (maxSentence - minSentence + 1)) + minSentence;

    for (let i = 0; i < wordArr.length - 1; i++) {
      sentenceLength++;
      if (sentenceLength >= nextSentence) {
        wordArr[i] += ".";
        if (wordArr[i + 1]) {
          wordArr[i + 1] =
            wordArr[i + 1].charAt(0).toUpperCase() + wordArr[i + 1].slice(1);
        }
        sentenceLength = 0;
        nextSentence =
          Math.floor(Math.random() * (maxSentence - minSentence + 1)) +
          minSentence;
      }
    }
    text = wordArr.join(" ");
  }
  return text;
}

function appendNewText() {
  const newWords = generateWords(25);
  const textToAppend = " " + newWords;
  currentQuote += textToAppend;

  textToAppend.split("").forEach((character) => {
    const characterSpan = document.createElement("span");
    characterSpan.innerText = character;
    quoteDisplayElement.appendChild(characterSpan);
  });
}

function renderNewText() {
  quoteDisplayElement.innerHTML = "";
  currentQuote = generateWords(40);
  currentQuote.split("").forEach((character) => {
    const characterSpan = document.createElement("span");
    characterSpan.innerText = character;
    quoteDisplayElement.appendChild(characterSpan);
  });
  if (quoteDisplayElement.firstChild) {
    quoteDisplayElement.firstChild.classList.add("current");
  }
}

function startTimer() {
  let timeLeft = testDuration;
  timerDisplayElement.innerText = timeLeft;
  testActive = true;
  caretElement.classList.remove("blinking");
  bodyElement.classList.add("test-active");

  timer = setInterval(() => {
    timeLeft--;
    timerDisplayElement.innerText = timeLeft;
    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function handleWordErase() {
  const value = quoteInputElement.value;
  const quoteSpans = quoteDisplayElement.querySelectorAll("span");

  if (value.length === 0) {
    return;
  }

  let lastCharIndex = value.length - 1;
  while (lastCharIndex >= 0 && value[lastCharIndex] === " ") {
    lastCharIndex--;
  }

  if (lastCharIndex < 0) {
    quoteInputElement.value = "";
    handleInput();
    return;
  }

  const wordEndIndex = lastCharIndex;
  let wordStartIndex = value.lastIndexOf(" ", wordEndIndex);
  wordStartIndex = wordStartIndex === -1 ? 0 : wordStartIndex + 1;

  let isLastWordCorrect = true;
  for (let i = wordStartIndex; i <= wordEndIndex; i++) {
    const visibleIndex = i - charIndexOffset;
    if (
      visibleIndex < 0 ||
      !quoteSpans[visibleIndex] ||
      !quoteSpans[visibleIndex].classList.contains("correct")
    ) {
      isLastWordCorrect = false;
      break;
    }
  }

  quoteInputElement.value = isLastWordCorrect
    ? value.substring(0, wordEndIndex + 1)
    : value.substring(0, wordStartIndex);
  handleInput();
}

function handleInput() {
  if (!testActive) {
    startTimer();
  }

  const quoteArray = quoteDisplayElement.querySelectorAll("span");
  const inputArray = quoteInputElement.value.split("");
  totalTyped = inputArray.length;
  errors = 0;

  quoteArray.forEach((characterSpan, index) => {
    const absoluteIndex = index + charIndexOffset;
    const character = inputArray[absoluteIndex];
    characterSpan.classList.remove("correct", "incorrect", "current");

    if (character == null) {
      // Not yet typed
    } else if (character === characterSpan.innerText) {
      characterSpan.classList.add("correct");
    } else {
      characterSpan.classList.add("incorrect");
      errors++;
    }
  });

  const currentVisibleIndex = totalTyped - charIndexOffset;
  if (currentVisibleIndex < quoteArray.length) {
    quoteArray[currentVisibleIndex].classList.add("current");
  }

  shiftLines();

  if (totalTyped > charIndexOffset + quoteArray.length - 200) {
    appendNewText();
  }

  moveCaret();
}

function calculateFinalStats() {
  const typedValue = quoteInputElement.value;
  const quoteWords = currentQuote.split(" ");
  const typedWords = typedValue.split(" ");

  let correctCharsCount = 0;

  for (let i = 0; i < typedWords.length; i++) {
    if (typedWords[i] === quoteWords[i]) {
      correctCharsCount += quoteWords[i].length + 1;
    }
  }

  if (correctCharsCount > 0) {
    correctCharsCount--;
  }

  const wpm = Math.round(correctCharsCount / 5 / (testDuration / 60));
  const rawWpm = Math.round(typedValue.length / 5 / (testDuration / 60));
  const accuracy =
    totalTyped > 0
      ? Math.round(((totalTyped - errors) / totalTyped) * 100)
      : 100;

  return { wpm, rawWpm, accuracy };
}

function displayFinalStats(stats) {
  finalWpmElement.innerText = stats.wpm;
  finalRawWpmElement.innerText = stats.rawWpm;
  finalAccuracyElement.innerText = `${stats.accuracy}%`;
}

function endTest() {
  clearInterval(timer);
  testActive = false;
  quoteInputElement.disabled = true;
  bodyElement.classList.remove("test-active");
  bodyElement.classList.add("results-visible");

  const stats = calculateFinalStats();
  displayFinalStats(stats);
  quoteInputElement.blur();
  caretElement.classList.add("blinking");
}

function startNewTest() {
  clearInterval(timer);
  testActive = false;
  quoteInputElement.disabled = false;
  quoteInputElement.value = "";
  bodyElement.classList.remove("test-active");
  bodyElement.classList.remove("results-visible");

  timerDisplayElement.innerText = testDuration;
  errors = 0;
  totalTyped = 0;
  charIndexOffset = 0;

  renderNewText();
  caretElement.classList.add("blinking");
  moveCaret();
  quoteInputElement.focus();
}

function shiftLines() {
  const currentSpan = quoteDisplayElement.querySelector(".current");
  if (!currentSpan) return;

  const computedStyle = window.getComputedStyle(quoteDisplayElement);
  const lineHeight = parseFloat(computedStyle.lineHeight);
  if (isNaN(lineHeight)) return;

  if (currentSpan.offsetTop >= 2 * lineHeight) {
    const quoteSpans = Array.from(quoteDisplayElement.querySelectorAll("span"));
    const firstSpanOfSecondLineIndex = quoteSpans.findIndex(
      (span) => span.offsetTop >= lineHeight,
    );
    const firstLineEndIndex = firstSpanOfSecondLineIndex - 1;

    if (firstLineEndIndex !== -1) {
      const spansToRemove = firstLineEndIndex + 1;
      for (let i = 0; i < spansToRemove; i++) {
        quoteDisplayElement.removeChild(quoteSpans[i]);
      }
      charIndexOffset += spansToRemove;
    }
  }
}

function moveCaret() {
  const currentSpan = quoteDisplayElement.querySelector(".current");
  if (currentSpan) {
    const caretRect = currentSpan.getBoundingClientRect();
    const containerRect =
      quoteDisplayElement.parentElement.getBoundingClientRect();

    const top = caretRect.top - containerRect.top;
    const left = caretRect.left - containerRect.left;

    caretElement.style.transform = `translate(${left}px, ${top}px)`;
    caretElement.style.height = `${caretRect.height}px`;
    caretElement.style.opacity = "1";
  } else {
    caretElement.style.opacity = "0";
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  bodyElement.setAttribute("data-theme", savedTheme);
}

initializeTheme();
startNewTest();

/* ----------  Test‑history & simple graph  ---------- */
const HISTORY_KEY = 'chonkeytypeHistory';

function $(sel, par = document) {
  return par.querySelector(sel);
}

function renderHistory() {
  const raw = localStorage.getItem(HISTORY_KEY);
  const history = raw ? JSON.parse(raw) : [];

  const canvas = $('#history-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, width, height);

  if (history.length < 2) return;

  const maxWPM = Math.max(...history.map(r => r.wpm));
  const stepX = width / (history.length - 1);
  const stepY = height / (maxWPM || 1);

  ctx.strokeStyle = '#4a90e2';
  ctx.lineWidth = 2;
  ctx.beginPath();

  history.forEach((entry, i) => {
    const x = i * stepX + stepX / 2;
    const y = height - (entry.wpm * stepY) || height;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function recordRun({ wpm, rawWpm, accuracy }) {
  const entry = {
    date: new Date().toISOString().split('T')[0],
    wpm,
    rawWpm,
    accuracy
  };

  let hist = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  hist.push(entry);
  if (hist.length > 30) hist = hist.slice(-30);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(hist));
  renderHistory();
}

function addHistoryTab() {
  const header = $('header.page-header');
  const historyBtn = document.createElement('button');
  historyBtn.id = 'history-tab';
  historyBtn.className = 'option-btn';
  historyBtn.setAttribute('aria-label', 'View typing history');
  historyBtn.textContent = 'History';
  const darkToggle = $('#dark-mode-toggle');
  header.insertBefore(historyBtn, darkToggle.nextSibling);

  historyBtn.addEventListener('click', () => {
    const modal = document.createElement('div');
    modal.style = `
      position:fixed;top:0;left:0;width:100%;height:100%;
      background:rgba(0,0,0,0.7);display:flex;flex-direction:column;
      z-index:1000;
    `;

    const close = () => { modal.remove(); };
    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.style = 'margin:1rem;background:#fff;padding:.5rem;cursor:pointer;';
    closeBtn.onclick = () => { close(); };
    modal.appendChild(closeBtn);

    const title = document.createElement('h2');
    title.textContent = 'Typing history';
    title.style = 'margin:1rem;color:#fff;';
    modal.appendChild(title);

    const canvas = document.createElement('canvas');
    canvas.id = 'history-canvas';
    canvas.width = 360;
    canvas.height = 120;
    canvas.style = 'margin:1rem auto;';
    modal.appendChild(canvas);

    const list = document.createElement('ul');
    list.style = 'list-none;padding:0 1rem;flex:1;overflow:auto;';
    const raw = localStorage.getItem(HISTORY_KEY);
    const history = raw ? JSON.parse(raw) : [];
    history.forEach(r => {
      const li = document.createElement('li');
      li.style = 'margin:.3rem 0;color:#ddd;';
      li.textContent = `${r.date} – WPM: ${r.wpm} – Accuracy: ${r.accuracy}%`;
      list.appendChild(li);
    });
    modal.appendChild(list);
    document.body.appendChild(modal);
  });

  renderHistory();
}

/* hook it up after every test */
const originalEndTest = window.endTest;
window.endTest = function() {
  clearInterval(timer);
  testActive = false;
  quoteInputElement.disabled = true;
  bodyElement.classList.remove('test-active');
  bodyElement.classList.add('results-visible');

  const stats = calculateFinalStats();
  displayFinalStats(stats);

  recordRun({ wpm: stats.wpm, rawWpm: stats.rawWpm, accuracy: stats.accuracy });

  quoteInputElement.blur();
  caretElement.classList.add('blinking');
};

/* initialise the new tab */
addHistoryTab();
