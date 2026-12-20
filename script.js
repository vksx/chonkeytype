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
const soundToggle = document.getElementById("sound-toggle");
const quoteDisplayElement = document.getElementById("quote-display");
const quoteInputElement = document.getElementById("quote-input");
const caretElement = document.getElementById("caret");
const timerDisplayElement = document.getElementById("timer-display");
const liveWpmElement = document.getElementById("live-wpm");
const timeSettings = document.getElementById("time-settings");
const textModeSettings = document.getElementById("text-mode-settings");
const restartBtn = document.getElementById("restart-btn");
const resultsRestartBtn = document.getElementById("results-restart-btn");
const copyResultBtn = document.getElementById("copy-result-btn");
const copyResultLabel = document.getElementById("copy-result-label");
const wpmChartCanvas = document.getElementById("wpm-chart");
const finalWpmElement = document.getElementById("final-wpm");
const finalRawWpmElement = document.getElementById("final-raw-wpm");
const finalAccuracyElement = document.getElementById("final-accuracy");
const finalTierElement = document.getElementById("final-tier");
const finalCharsElement = document.getElementById("final-chars");
const finalTimeElement = document.getElementById("final-time");
const finalModeElement = document.getElementById("final-mode");

let timer;
let caretIdleTimer;
let copyResetTimer;
let testActive = false;
let testDuration = 15;
let timeElapsed = 0;
let textMode = "lowercase";
let errors = 0;
let totalTyped = 0;
let currentQuote = "";
let charIndexOffset = 0;
let wpmHistory = [];
let lastStats = null;
let previousInputLength = 0;
let soundEnabled = false;
let audioCtx = null;

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playKeySound(kind = "normal") {
  if (!soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = "lowpass";
  if (kind === "space") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.055);
    filter.frequency.setValueAtTime(420, now);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
  } else if (kind === "error") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.05);
    filter.frequency.setValueAtTime(300, now);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  } else {
    const jitter = (Math.random() - 0.5) * 28;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(215 + jitter, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.04);
    filter.frequency.setValueAtTime(680, now);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  }

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.07);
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

  if (
    !testActive &&
    !bodyElement.classList.contains("results-visible") &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey
  ) {
    quoteInputElement.focus();
  }
});

quoteDisplayElement.addEventListener("click", () => quoteInputElement.focus());

restartBtn.addEventListener("click", () => startNewTest());
resultsRestartBtn.addEventListener("click", () => startNewTest());

copyResultBtn.addEventListener("click", () => {
  if (!lastStats) return;
  const modeLabel = textMode === "normal" ? "Abc." : "abc";
  const summary = `chonkeytype · ${lastStats.wpm} WPM · ${lastStats.accuracy}% acc · ${lastStats.tier} · ${testDuration}s (${modeLabel})`;

  const onCopied = () => {
    clearTimeout(copyResetTimer);
    copyResultLabel.innerText = "Copied!";
    copyResetTimer = setTimeout(() => {
      copyResultLabel.innerText = "Copy result";
    }, 1600);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(summary)
      .then(onCopied)
      .catch(() => fallbackCopy(summary, onCopied));
  } else {
    fallbackCopy(summary, onCopied);
  }
});

function fallbackCopy(text, onDone) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand("copy");
    onDone();
  } finally {
    document.body.removeChild(temp);
  }
}

window.addEventListener("resize", () => {
  moveCaret();
  if (bodyElement.classList.contains("results-visible")) {
    drawWpmChart(wpmHistory);
  }
});

timeSettings.addEventListener("click", (e) => {
  if (e.target.classList.contains("option-btn")) {
    testDuration = parseInt(e.target.dataset.time, 10);
    timeSettings.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");
    startNewTest();
  }
});

darkModeToggle.addEventListener("click", () => {
  const currentTheme = bodyElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  bodyElement.setAttribute("data-theme", newTheme);
  darkModeToggle.setAttribute("aria-checked", String(newTheme === "dark"));
  localStorage.setItem("theme", newTheme);

  if (bodyElement.classList.contains("results-visible")) {
    drawWpmChart(wpmHistory);
  }
});

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  localStorage.setItem("soundEnabled", String(soundEnabled));
  if (soundEnabled) {
    playKeySound("normal");
  }
  if (!bodyElement.classList.contains("results-visible")) {
    quoteInputElement.focus();
  }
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
  let lastWord = "";
  for (let i = 0; i < count; i++) {
    let word;
    do {
      word = WORDS[Math.floor(Math.random() * WORDS.length)];
    } while (word === lastWord && WORDS.length > 1);
    words.push(word);
    lastWord = word;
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

function computeCurrentWpm(elapsedSeconds) {
  if (elapsedSeconds <= 0) return 0;
  const correctChars = Math.max(0, totalTyped - errors);
  return Math.round(correctChars / 5 / (elapsedSeconds / 60));
}

function startTimer() {
  let timeLeft = testDuration;
  timeElapsed = 0;
  wpmHistory = [];
  timerDisplayElement.innerText = timeLeft;
  liveWpmElement.innerText = "0 wpm";
  testActive = true;
  caretElement.classList.remove("blinking");
  bodyElement.classList.add("test-active");

  timer = setInterval(() => {
    timeLeft--;
    timeElapsed++;
    timerDisplayElement.innerText = timeLeft;

    const currentWpm = computeCurrentWpm(timeElapsed);
    wpmHistory.push(currentWpm);
    liveWpmElement.innerText = `${currentWpm} wpm`;

    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function resetCaretIdleBlink() {
  caretElement.classList.remove("blinking");
  clearTimeout(caretIdleTimer);
  caretIdleTimer = setTimeout(() => {
    caretElement.classList.add("blinking");
  }, 500);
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
  if (
    quoteInputElement.value.includes("\n") ||
    quoteInputElement.value.includes("\r")
  ) {
    quoteInputElement.value = quoteInputElement.value.replace(/[\r\n]/g, "");
  }

  if (!testActive && quoteInputElement.value.length === 0) {
    previousInputLength = 0;
    return;
  }

  if (!testActive) {
    startTimer();
  }

  const quoteArray = quoteDisplayElement.querySelectorAll("span");
  const inputArray = quoteInputElement.value.split("");
  const newLength = inputArray.length;
  totalTyped = newLength;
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

  if (newLength > previousInputLength) {
    const lastIdx = newLength - 1;
    const lastChar = inputArray[lastIdx];
    const expectedChar = currentQuote[lastIdx];
    if (lastChar !== expectedChar) {
      playKeySound("error");
    } else if (lastChar === " ") {
      playKeySound("space");
    } else {
      playKeySound("normal");
    }
  }
  previousInputLength = newLength;

  const currentVisibleIndex = totalTyped - charIndexOffset;
  if (currentVisibleIndex < quoteArray.length) {
    quoteArray[currentVisibleIndex].classList.add("current");
  }

  shiftLines();

  if (totalTyped > charIndexOffset + quoteArray.length - 200) {
    appendNewText();
  }

  moveCaret();
  resetCaretIdleBlink();
}

function getChonkTier(wpm) {
  if (wpm < 25) return "smol";
  if (wpm < 45) return "sturdy";
  if (wpm < 65) return "hefty";
  if (wpm < 85) return "unit";
  if (wpm < 110) return "absolute unit";
  return "megachonk";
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
  const correctTyped = Math.max(0, totalTyped - errors);
  const accuracy =
    totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
  const tier = getChonkTier(wpm);

  return {
    wpm,
    rawWpm,
    accuracy,
    tier,
    correctChars: correctTyped,
    incorrectChars: errors,
  };
}

function displayFinalStats(stats) {
  finalWpmElement.innerText = stats.wpm;
  finalRawWpmElement.innerText = stats.rawWpm;
  finalAccuracyElement.innerText = `${stats.accuracy}%`;
  finalTierElement.innerText = stats.tier;
  finalCharsElement.innerText = `${stats.correctChars}/${stats.incorrectChars}`;
  finalTimeElement.innerText = `${testDuration}s`;
  finalModeElement.innerText = textMode === "normal" ? "Abc." : "abc";
}

function drawWpmChart(history) {
  if (!wpmChartCanvas) return;
  const rect = wpmChartCanvas.parentElement.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  const dpr = window.devicePixelRatio || 1;
  const width = rect.width;
  const height = rect.height;

  wpmChartCanvas.width = Math.round(width * dpr);
  wpmChartCanvas.height = Math.round(height * dpr);

  const ctx = wpmChartCanvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const styles = getComputedStyle(bodyElement);
  const accentColor = styles.getPropertyValue("--accent-color").trim() || "#d97706";
  const accentSoft = styles.getPropertyValue("--accent-soft").trim() || "rgba(217,119,6,0.14)";
  const mutedColor = styles.getPropertyValue("--muted-color").trim() || "#9e9182";
  const gridColor = styles.getPropertyValue("--grid-color").trim() || "rgba(0,0,0,0.08)";

  const data = history.length > 0 ? history : [0];
  const maxVal = Math.max(20, Math.ceil(Math.max(...data) / 20) * 20);

  const padLeft = 36;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 26;
  const plotW = Math.max(1, width - padLeft - padRight);
  const plotH = Math.max(1, height - padTop - padBottom);

  ctx.font = '11px "Roboto Mono", monospace';
  ctx.textBaseline = "middle";
  ctx.strokeStyle = gridColor;
  ctx.fillStyle = mutedColor;
  ctx.lineWidth = 1;

  // Horizontal gridlines + Y labels
  const gridSteps = 3;
  for (let i = 0; i <= gridSteps; i++) {
    const val = Math.round((maxVal / gridSteps) * i);
    const y = padTop + plotH - (val / maxVal) * plotH;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();

    ctx.textAlign = "right";
    ctx.fillText(String(val), padLeft - 8, y);
  }

  // X axis start / mid / end labels
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("1s", padLeft, height - padBottom + 8);
  if (data.length > 2) {
    ctx.fillText(
      `${Math.ceil(data.length / 2)}s`,
      padLeft + plotW / 2,
      height - padBottom + 8,
    );
  }
  ctx.textAlign = "right";
  ctx.fillText(`${data.length}s`, width - padRight, height - padBottom + 8);

  const getX = (i) =>
    data.length === 1
      ? padLeft + plotW / 2
      : padLeft + (i / (data.length - 1)) * plotW;
  const getY = (val) => padTop + plotH - (val / maxVal) * plotH;

  // Soft area fill under line
  ctx.beginPath();
  ctx.moveTo(getX(0), padTop + plotH);
  data.forEach((val, i) => ctx.lineTo(getX(i), getY(val)));
  ctx.lineTo(getX(data.length - 1), padTop + plotH);
  ctx.closePath();
  ctx.fillStyle = accentSoft;
  ctx.fill();

  // Main WPM line
  ctx.beginPath();
  data.forEach((val, i) => {
    const x = getX(i);
    const y = getY(val);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  // Data points
  ctx.fillStyle = accentColor;
  data.forEach((val, i) => {
    const x = getX(i);
    const y = getY(val);
    ctx.beginPath();
    ctx.arc(x, y, 2.75, 0, Math.PI * 2);
    ctx.fill();
  });
}

function endTest() {
  clearInterval(timer);
  clearTimeout(caretIdleTimer);
  testActive = false;
  quoteInputElement.disabled = true;
  bodyElement.classList.remove("test-active");
  bodyElement.classList.add("results-visible");

  lastStats = calculateFinalStats();
  displayFinalStats(lastStats);
  copyResultLabel.innerText = "Copy result";
  quoteInputElement.blur();
  caretElement.classList.add("blinking");

  requestAnimationFrame(() => drawWpmChart(wpmHistory));
}

function startNewTest() {
  clearInterval(timer);
  clearTimeout(caretIdleTimer);
  testActive = false;
  timeElapsed = 0;
  wpmHistory = [];
  lastStats = null;
  previousInputLength = 0;
  quoteInputElement.disabled = false;
  quoteInputElement.value = "";
  bodyElement.classList.remove("test-active");
  bodyElement.classList.remove("results-visible");

  timerDisplayElement.innerText = testDuration;
  liveWpmElement.innerText = "0 wpm";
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

    const top = caretRect.top - containerRect.top + 3;
    const left = caretRect.left - containerRect.left - 1;

    caretElement.style.transform = `translate(${left}px, ${top}px)`;
    caretElement.style.height = `${Math.max(18, caretRect.height - 6)}px`;
    caretElement.style.opacity = "1";
  } else {
    caretElement.style.opacity = "0";
  }
}

function initializePreferences() {
  const savedTheme = localStorage.getItem("theme") || "light";
  bodyElement.setAttribute("data-theme", savedTheme);
  darkModeToggle.setAttribute("aria-checked", String(savedTheme === "dark"));

  soundEnabled = localStorage.getItem("soundEnabled") === "true";
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
}

initializePreferences();
startNewTest();
