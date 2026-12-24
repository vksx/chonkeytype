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
  "before",
  "below",
  "between",
  "both",
  "call",
  "change",
  "different",
  "down",
  "each",
  "end",
  "every",
  "few",
  "follow",
  "food",
  "form",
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
  "made",
  "mean",
  "men",
  "might",
  "mile",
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
];

const CHONK_WORDS = [
  "absolute",
  "afternoon",
  "algorithm",
  "apartment",
  "appreciate",
  "architect",
  "atmosphere",
  "available",
  "background",
  "backpack",
  "beautiful",
  "beginning",
  "blueberry",
  "blueprint",
  "breakfast",
  "brilliant",
  "butterscotch",
  "calendar",
  "campfire",
  "candidate",
  "cardamom",
  "challenge",
  "character",
  "chocolate",
  "chonkiest",
  "cinnamon",
  "classroom",
  "clockwise",
  "comfortable",
  "community",
  "companion",
  "confident",
  "connection",
  "container",
  "croissant",
  "curiosity",
  "dangerous",
  "dashboard",
  "daydream",
  "delightful",
  "developer",
  "different",
  "difficult",
  "direction",
  "discovery",
  "downtown",
  "education",
  "efficient",
  "elephants",
  "equipment",
  "essential",
  "everything",
  "excellent",
  "experience",
  "fantastic",
  "fireplace",
  "flashlight",
  "footprint",
  "foundation",
  "framework",
  "friendly",
  "gathering",
  "generator",
  "gigantic",
  "graduation",
  "grandparent",
  "grapefruit",
  "groundwork",
  "hamburger",
  "happiness",
  "headphones",
  "hedgehog",
  "highlight",
  "horizon",
  "household",
  "important",
  "incredible",
  "ingredient",
  "instrument",
  "interface",
  "javascript",
  "jellyfish",
  "keyboard",
  "knowledge",
  "landscape",
  "lightning",
  "macaroni",
  "magnitude",
  "marshmallow",
  "mechanical",
  "milestone",
  "momentum",
  "mountains",
  "necessary",
  "newsletter",
  "notebook",
  "oatmeal",
  "occasionally",
  "orchestra",
  "otherwise",
  "pancakes",
  "paragraph",
  "particular",
  "peaceful",
  "pendulum",
  "pineapple",
  "playground",
  "portfolio",
  "practical",
  "production",
  "publisher",
  "question",
  "raindrop",
  "raspberry",
  "rectangle",
  "remember",
  "resolution",
  "restaurant",
  "sandwich",
  "saturday",
  "scattering",
  "screenshot",
  "sculpture",
  "separator",
  "shoulders",
  "signature",
  "skateboard",
  "snowflake",
  "something",
  "sparkling",
  "squirrel",
  "strawberry",
  "structure",
  "sunflower",
  "surprise",
  "telescope",
  "temperature",
  "thunderbolt",
  "tomorrow",
  "traditional",
  "trampoline",
  "umbrella",
  "understand",
  "universe",
  "vegetable",
  "watermelon",
  "wednesday",
  "wonderful",
  "workshop",
  "yesterday",
];

const HISTORY_KEY = "chonkeytypeHistory";
const PBS_KEY = "chonkeytypePBs";
const TOTAL_RUNS_KEY = "chonkeytypeTotalRuns";
const MAX_HISTORY = 500;

const bodyElement = document.body;
const darkModeToggle = document.getElementById("dark-mode-toggle");
const soundToggle = document.getElementById("sound-toggle");
const historyToggle = document.getElementById("history-toggle");
const historyModal = document.getElementById("history-modal");
const historyCloseBtn = document.getElementById("history-close-btn");
const historyClearBtn = document.getElementById("history-clear-btn");
const historyTotalElement = document.getElementById("history-total");
const historyCountElement = document.getElementById("history-count");
const historyCapElement = document.getElementById("history-cap");
const historyBestElement = document.getElementById("history-best");
const historyAvgElement = document.getElementById("history-avg");
const historyChartCanvas = document.getElementById("history-chart");
const historyListElement = document.getElementById("history-list");
const historyEmptyElement = document.getElementById("history-empty");
const historyFilterDuration = document.getElementById("history-filter-duration");
const historyFilterMode = document.getElementById("history-filter-mode");
const historyFilterRange = document.getElementById("history-filter-range");
const quoteDisplayWrapper = document.getElementById("quote-display-wrapper");
const quoteDisplayElement = document.getElementById("quote-display");
const quoteInputElement = document.getElementById("quote-input");
const caretElement = document.getElementById("caret");
const focusWarningElement = document.getElementById("focus-warning");
const capsWarningElement = document.getElementById("caps-warning");
const timerDisplayElement = document.getElementById("timer-display");
const liveWpmElement = document.getElementById("live-wpm");
const timeSettings = document.getElementById("time-settings");
const textModeSettings = document.getElementById("text-mode-settings");
const restartBtn = document.getElementById("restart-btn");
const resultsRestartBtn = document.getElementById("results-restart-btn");
const copyResultBtn = document.getElementById("copy-result-btn");
const copyResultLabel = document.getElementById("copy-result-label");
const wpmChartCanvas = document.getElementById("wpm-chart");
const pbBadgeElement = document.getElementById("pb-badge");
const finalWpmElement = document.getElementById("final-wpm");
const finalRawWpmElement = document.getElementById("final-raw-wpm");
const finalAccuracyElement = document.getElementById("final-accuracy");
const finalTierElement = document.getElementById("final-tier");
const finalCharsElement = document.getElementById("final-chars");
const finalFixedElement = document.getElementById("final-fixed");
const finalTimeElement = document.getElementById("final-time");
const finalModeElement = document.getElementById("final-mode");

let timer;
let caretIdleTimer;
let copyResetTimer;
let clearConfirmTimer;
let blurCueTimer;
let clearConfirmPending = false;
let testActive = false;
let testDuration = 15;
let timeElapsed = 0;
let textMode = "lowercase";
let wordsList = [];
let typedWords = [];
let activeWordIndex = 0;
let wordOffset = 0;
let wpmHistory = [];
let rawWpmHistory = [];
let keystrokeHits = 0;
let keystrokeTotal = 0;
let lastStats = null;
let previousWordLength = 0;
let soundEnabled = false;
let audioCtx = null;
let dailyRng = null;
let normalNeedsCap = true;
let normalWordsUntilPeriod = 0;

const MAX_EXTRA_CHARS = 10;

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
quoteInputElement.addEventListener("focus", () => {
  clearTimeout(blurCueTimer);
  setFocusLostState(false);
});
quoteInputElement.addEventListener("blur", () => {
  clearTimeout(blurCueTimer);
  blurCueTimer = setTimeout(() => {
    if (
      document.activeElement === quoteInputElement ||
      bodyElement.classList.contains("results-visible") ||
      isHistoryOpen()
    ) {
      setFocusLostState(false);
      return;
    }
    setFocusLostState(true);
  }, 120);
});
focusWarningElement.addEventListener("click", () => quoteInputElement.focus());

function setFocusLostState(lost) {
  quoteDisplayWrapper.classList.toggle("unfocused", lost);
  focusWarningElement.hidden = !lost;
}

function updateCapsLockState(event) {
  if (!event || typeof event.getModifierState !== "function") return;
  const capsOn = event.getModifierState("CapsLock");
  capsWarningElement.hidden = !capsOn;
}

document.addEventListener("keyup", updateCapsLockState);
window.addEventListener("blur", () => {
  capsWarningElement.hidden = true;
});

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createSeededRng(seedStr) {
  let a = hashSeed(seedStr);
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getModeLabel(mode) {
  if (mode === "normal") return "Abc.";
  if (mode === "chonks") return "chonks";
  if (mode === "daily") return `daily · ${getTodayKey()}`;
  return "abc";
}

function getModeShortLabel(mode) {
  if (mode === "normal") return "Abc.";
  if (mode === "chonks") return "chonks";
  if (mode === "daily") return "daily";
  return "abc";
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(entries) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(-MAX_HISTORY)));
}

function loadTotalRuns() {
  const raw = localStorage.getItem(TOTAL_RUNS_KEY);
  const parsed = raw !== null ? parseInt(raw, 10) : NaN;
  const savedCount = loadHistory().length;
  if (!Number.isNaN(parsed) && parsed >= 0) {
    return Math.max(parsed, savedCount);
  }
  return savedCount;
}

function saveTotalRuns(total) {
  localStorage.setItem(TOTAL_RUNS_KEY, String(total));
}

function loadPBs() {
  try {
    const raw = localStorage.getItem(PBS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function recordRun(stats) {
  const history = loadHistory();
  const entry = {
    date: getTodayKey(),
    wpm: stats.wpm,
    rawWpm: stats.rawWpm,
    accuracy: stats.accuracy,
    tier: stats.tier,
    duration: testDuration,
    mode: textMode,
  };
  const nextTotalRuns = loadTotalRuns() + 1;
  history.push(entry);
  saveHistory(history);
  saveTotalRuns(nextTotalRuns);

  const pbKey = `${testDuration}-${textMode}`;
  const pbs = loadPBs();
  const previousBest = typeof pbs[pbKey] === "number" ? pbs[pbKey] : null;
  const isNewPB = stats.wpm > 0 && (previousBest === null || stats.wpm > previousBest);

  if (isNewPB) {
    pbs[pbKey] = stats.wpm;
    localStorage.setItem(PBS_KEY, JSON.stringify(pbs));
  }

  return isNewPB;
}

function isHistoryOpen() {
  return !historyModal.hidden;
}

function openHistoryModal() {
  clearConfirmPending = false;
  clearTimeout(blurCueTimer);
  setFocusLostState(false);
  historyClearBtn.innerText = "clear";
  historyModal.hidden = false;
  renderHistoryModal();
}

function closeHistoryModal() {
  clearConfirmPending = false;
  clearTimeout(clearConfirmTimer);
  historyClearBtn.innerText = "clear";
  historyModal.hidden = true;
  if (!bodyElement.classList.contains("results-visible")) {
    quoteInputElement.focus();
  }
}

function getFilteredHistory() {
  const history = loadHistory();
  const durVal = historyFilterDuration.value;
  const modeVal = historyFilterMode.value;
  const rangeVal = historyFilterRange.value;

  const filtered = history.filter((run) => {
    const durMatch = durVal === "all" || String(run.duration) === durVal;
    const modeMatch = modeVal === "all" || run.mode === modeVal;
    return durMatch && modeMatch;
  });

  if (rangeVal === "all") return filtered;
  const limit = parseInt(rangeVal, 10);
  return Number.isNaN(limit) ? filtered : filtered.slice(-limit);
}

function renderHistoryModal() {
  const allHistory = loadHistory();
  const totalRuns = loadTotalRuns();
  const history = getFilteredHistory();
  const count = history.length;

  historyTotalElement.innerText = String(totalRuns);
  historyCountElement.innerText = String(count);
  historyCapElement.innerText =
    count < allHistory.length
      ? `of ${allHistory.length} saved`
      : totalRuns > allHistory.length
        ? `/ ${MAX_HISTORY} max`
        : "";

  if (count === 0) {
    historyBestElement.innerText = "0";
    historyAvgElement.innerText = "0";
    historyListElement.innerHTML = "";
    historyEmptyElement.innerText =
      allHistory.length === 0
        ? "No runs yet. Finish a test to start tracking your progress."
        : "No runs match the selected filters.";
    historyEmptyElement.hidden = false;
    drawLineChart(historyChartCanvas, [], { xLabels: false });
    return;
  }

  const best = Math.max(...history.map((r) => r.wpm));
  const avg = Math.round(history.reduce((sum, r) => sum + r.wpm, 0) / count);

  historyBestElement.innerText = String(best);
  historyAvgElement.innerText = String(avg);
  historyEmptyElement.hidden = true;

  historyListElement.innerHTML = "";
  history
    .slice()
    .reverse()
    .forEach((run) => {
      const li = document.createElement("li");
      li.className = "history-row";

      const wpmSpan = document.createElement("span");
      wpmSpan.className = "history-wpm";
      wpmSpan.textContent = `${run.wpm} wpm`;

      const accSpan = document.createElement("span");
      accSpan.className = "history-acc";
      accSpan.textContent = `${run.accuracy}%`;

      const metaSpan = document.createElement("span");
      metaSpan.className = "history-meta";
      metaSpan.textContent = `${run.duration}s · ${getModeShortLabel(run.mode)} · ${run.tier}`;

      const dateSpan = document.createElement("span");
      dateSpan.className = "history-date";
      dateSpan.textContent = run.date;

      li.append(wpmSpan, accSpan, metaSpan, dateSpan);
      historyListElement.appendChild(li);
    });

  requestAnimationFrame(() => {
    drawLineChart(
      historyChartCanvas,
      history.map((r) => r.wpm),
      { xLabels: false },
    );
  });
}

document.addEventListener("keydown", (event) => {
  updateCapsLockState(event);

  if (isHistoryOpen()) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeHistoryModal();
    }
    return;
  }

  if (testActive && event.key === "Backspace") {
    const isMac = navigator.platform.toUpperCase().includes("MAC");
    const modifierKeyPressed = isMac ? event.metaKey : event.ctrlKey;
    if (modifierKeyPressed) {
      event.preventDefault();
      handleWordErase();
      return;
    }
    if (quoteInputElement.value.length === 0) {
      event.preventDefault();
      goToPreviousWord();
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

historyToggle.addEventListener("click", () => openHistoryModal());
historyCloseBtn.addEventListener("click", () => closeHistoryModal());
historyFilterDuration.addEventListener("change", () => renderHistoryModal());
historyFilterMode.addEventListener("change", () => renderHistoryModal());
historyFilterRange.addEventListener("change", () => renderHistoryModal());
historyModal.addEventListener("click", (e) => {
  if (e.target === historyModal) {
    closeHistoryModal();
  }
});
historyClearBtn.addEventListener("click", () => {
  if (!clearConfirmPending) {
    clearConfirmPending = true;
    historyClearBtn.innerText = "confirm?";
    clearTimeout(clearConfirmTimer);
    clearConfirmTimer = setTimeout(() => {
      clearConfirmPending = false;
      historyClearBtn.innerText = "clear";
    }, 3000);
    return;
  }
  localStorage.removeItem(HISTORY_KEY);
  localStorage.removeItem(PBS_KEY);
  localStorage.removeItem(TOTAL_RUNS_KEY);
  clearConfirmPending = false;
  clearTimeout(clearConfirmTimer);
  historyClearBtn.innerText = "clear";
  renderHistoryModal();
});

copyResultBtn.addEventListener("click", () => {
  if (!lastStats) return;
  const modeLabel = getModeLabel(textMode);
  const pbTag = lastStats.isNewPB ? " · NEW PB" : "";
  const summary = `chonkeytype · ${lastStats.wpm} WPM · ${lastStats.accuracy}% acc · ${lastStats.tier}${pbTag} · ${testDuration}s (${modeLabel})`;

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
  moveCaret({ instant: true });
  if (bodyElement.classList.contains("results-visible")) {
    drawLineChart(wpmChartCanvas, wpmHistory, { secondary: rawWpmHistory });
  }
  if (isHistoryOpen()) {
    const history = getFilteredHistory();
    drawLineChart(
      historyChartCanvas,
      history.map((r) => r.wpm),
      { xLabels: false },
    );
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
    drawLineChart(wpmChartCanvas, wpmHistory, { secondary: rawWpmHistory });
  }
  if (isHistoryOpen()) {
    const history = getFilteredHistory();
    drawLineChart(
      historyChartCanvas,
      history.map((r) => r.wpm),
      { xLabels: false },
    );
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

function nextSentenceLength() {
  return Math.floor(Math.random() * 5) + 6;
}

function generateWords(count) {
  const pool =
    textMode === "chonks"
      ? CHONK_WORDS
      : textMode === "daily"
        ? WORDS.concat(CHONK_WORDS.slice(0, 60))
        : WORDS;
  const rng = textMode === "daily" && dailyRng ? dailyRng : Math.random;

  const words = [];
  let lastWord =
    wordsList.length > 0
      ? wordsList[wordsList.length - 1].replace(/\.$/, "").toLowerCase()
      : "";
  for (let i = 0; i < count; i++) {
    let word;
    do {
      word = pool[Math.floor(rng() * pool.length)];
    } while (word === lastWord && pool.length > 1);
    words.push(word);
    lastWord = word;
  }

  if (textMode === "normal") {
    if (normalWordsUntilPeriod <= 0) {
      normalWordsUntilPeriod = nextSentenceLength();
    }

    for (let i = 0; i < words.length; i++) {
      if (normalNeedsCap) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
        normalNeedsCap = false;
      }
      normalWordsUntilPeriod--;
      if (normalWordsUntilPeriod <= 0) {
        words[i] += ".";
        normalNeedsCap = true;
        normalWordsUntilPeriod = nextSentenceLength();
      }
    }
  }
  return words;
}

function createWordElement(word) {
  const wordSpan = document.createElement("span");
  wordSpan.className = "word";

  for (let i = 0; i < word.length; i++) {
    const letterSpan = document.createElement("span");
    letterSpan.className = "letter";
    letterSpan.textContent = word[i];
    wordSpan.appendChild(letterSpan);
  }
  return wordSpan;
}

function getWordElement(index) {
  const visibleIndex = index - wordOffset;
  if (visibleIndex < 0) return null;
  return quoteDisplayElement.children[visibleIndex] || null;
}

function updateWordDisplay(index, { committed = false } = {}) {
  const wordEl = getWordElement(index);
  const targetWord = wordsList[index];
  if (!wordEl || targetWord == null) return;

  const typed = typedWords[index] || "";
  const isCurrent = index === activeWordIndex;

  // Remove any previously appended extra letter spans
  while (wordEl.children.length > targetWord.length) {
    wordEl.removeChild(wordEl.lastChild);
  }

  for (let i = 0; i < targetWord.length; i++) {
    const letterSpan = wordEl.children[i];
    letterSpan.classList.remove("correct", "incorrect", "current");

    if (i < typed.length) {
      if (typed[i] === targetWord[i]) {
        letterSpan.classList.add("correct");
      } else {
        letterSpan.classList.add("incorrect");
      }
    } else if (isCurrent && i === typed.length) {
      letterSpan.classList.add("current");
    }
  }

  // Render extra characters typed past the end of the target word
  for (let i = targetWord.length; i < typed.length; i++) {
    const extraSpan = document.createElement("span");
    extraSpan.className = "letter extra incorrect";
    extraSpan.textContent = typed[i];
    wordEl.appendChild(extraSpan);
  }

  if (committed && typed !== targetWord) {
    wordEl.classList.add("error");
  } else {
    wordEl.classList.remove("error");
  }
}

function appendNewText() {
  const newWords = generateWords(35);
  wordsList.push(...newWords);
  const fragment = document.createDocumentFragment();
  newWords.forEach((word) => fragment.appendChild(createWordElement(word)));
  quoteDisplayElement.appendChild(fragment);
}

function renderNewText() {
  quoteDisplayElement.innerHTML = "";
  wordsList = generateWords(65);
  typedWords = [];
  activeWordIndex = 0;
  wordOffset = 0;

  const fragment = document.createDocumentFragment();
  wordsList.forEach((word) => fragment.appendChild(createWordElement(word)));
  quoteDisplayElement.appendChild(fragment);

  updateWordDisplay(0);
}

function computeStats(elapsedSeconds) {
  let correctChars = 0;
  let incorrectChars = 0;
  let totalChars = 0;
  let correctWordChars = 0;

  // Completed words before the active word
  for (let i = 0; i < activeWordIndex; i++) {
    const targetWord = wordsList[i];
    const typedWord = typedWords[i] || "";
    if (targetWord == null) break;

    for (let j = 0; j < typedWord.length; j++) {
      totalChars++;
      if (j < targetWord.length && typedWord[j] === targetWord[j]) {
        correctChars++;
      } else {
        incorrectChars++;
      }
    }

    // Count the separating space press
    totalChars++;
    if (typedWord === targetWord) {
      correctChars++;
      correctWordChars += targetWord.length + 1;
    } else {
      incorrectChars++;
    }
  }

  // Active in-progress word
  const activeTarget = wordsList[activeWordIndex] || "";
  const activeTyped = typedWords[activeWordIndex] || "";
  for (let j = 0; j < activeTyped.length; j++) {
    totalChars++;
    if (j < activeTarget.length && activeTyped[j] === activeTarget[j]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }
  if (
    activeTyped.length > 0 &&
    (activeTyped === activeTarget || activeTarget.startsWith(activeTyped))
  ) {
    correctWordChars += activeTyped.length;
  }

  const minutes = elapsedSeconds > 0 ? elapsedSeconds / 60 : 0;
  const wpm = minutes > 0 ? Math.round(correctWordChars / 5 / minutes) : 0;
  const rawWpm = minutes > 0 ? Math.round(totalChars / 5 / minutes) : 0;
  const accuracy =
    keystrokeTotal > 0
      ? Math.round((keystrokeHits / keystrokeTotal) * 100)
      : totalChars > 0
        ? Math.round((correctChars / totalChars) * 100)
        : 100;
  const fixed = Math.max(0, keystrokeTotal - keystrokeHits - incorrectChars);

  return {
    wpm,
    rawWpm,
    accuracy,
    fixed,
    tier: getChonkTier(wpm),
    correctChars,
    incorrectChars,
    totalChars,
  };
}

function startTimer() {
  let timeLeft = testDuration;
  timeElapsed = 0;
  wpmHistory = [];
  rawWpmHistory = [];
  timerDisplayElement.innerText = timeLeft;
  liveWpmElement.innerText = "0 wpm";
  testActive = true;
  caretElement.classList.remove("blinking");
  bodyElement.classList.add("test-active");

  timer = setInterval(() => {
    timeLeft--;
    timeElapsed++;
    timerDisplayElement.innerText = timeLeft;

    const currentStats = computeStats(timeElapsed);
    wpmHistory.push(currentStats.wpm);
    rawWpmHistory.push(currentStats.rawWpm);
    liveWpmElement.innerText = `${currentStats.wpm} wpm`;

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

function goToPreviousWord() {
  if (activeWordIndex <= wordOffset) return;

  const prevIndex = activeWordIndex - 1;
  const prevTarget = wordsList[prevIndex];
  const prevTyped = typedWords[prevIndex] || "";

  // Only allow stepping back into the previous word when it had an error
  if (prevTyped === prevTarget) return;

  const leavingIndex = activeWordIndex;
  activeWordIndex = prevIndex;
  updateWordDisplay(leavingIndex);
  updateWordDisplay(activeWordIndex);

  quoteInputElement.value = prevTyped;
  previousWordLength = prevTyped.length;
  moveCaret();
  resetCaretIdleBlink();
}

function handleWordErase() {
  if (quoteInputElement.value.length > 0) {
    typedWords[activeWordIndex] = "";
    quoteInputElement.value = "";
    previousWordLength = 0;
    updateWordDisplay(activeWordIndex);
    moveCaret();
    resetCaretIdleBlink();
    return;
  }

  if (activeWordIndex <= wordOffset) return;

  const prevIndex = activeWordIndex - 1;
  const prevTarget = wordsList[prevIndex];
  const prevTyped = typedWords[prevIndex] || "";
  if (prevTyped === prevTarget) return;

  const leavingIndex = activeWordIndex;
  activeWordIndex = prevIndex;
  typedWords[activeWordIndex] = "";
  quoteInputElement.value = "";
  previousWordLength = 0;
  updateWordDisplay(leavingIndex);
  updateWordDisplay(activeWordIndex);
  moveCaret();
  resetCaretIdleBlink();
}

function canFitExtraChars(wordEl, extraCount) {
  if (!wordEl || wordEl.children.length === 0 || extraCount <= 0) return true;
  const containerRect = quoteDisplayElement.getBoundingClientRect();
  const wordRect = wordEl.getBoundingClientRect();
  const lastRect = wordEl.children[wordEl.children.length - 1].getBoundingClientRect();
  const charWidth = lastRect.width || 19;
  // Leave a small safety margin so flex-wrap doesn't push the active word down a line
  return wordRect.right + charWidth * extraCount + 2 < containerRect.right;
}

function handleInput() {
  let rawValue = quoteInputElement.value.replace(/[\r\n]/g, "");

  // Space commits the current word and advances immediately, even after a mistake
  if (rawValue.includes(" ")) {
    const firstSpaceIndex = rawValue.indexOf(" ");
    const beforeSpace = rawValue.slice(0, firstSpaceIndex);

    // Ignore leading space on an empty word so accidental double-spaces don't skip words
    if (beforeSpace.length === 0) {
      quoteInputElement.value = "";
      previousWordLength = 0;
      return;
    }

    if (!testActive) {
      startTimer();
    }

    const targetWord = wordsList[activeWordIndex] || "";
    const committedWord = beforeSpace.slice(0, targetWord.length + MAX_EXTRA_CHARS);
    typedWords[activeWordIndex] = committedWord;
    updateWordDisplay(activeWordIndex, { committed: true });

    keystrokeTotal++;
    if (committedWord === targetWord) {
      keystrokeHits++;
    }

    playKeySound(committedWord === targetWord ? "space" : "error");

    activeWordIndex++;
    if (activeWordIndex >= wordsList.length - 30) {
      appendNewText();
    }

    typedWords[activeWordIndex] = "";
    quoteInputElement.value = "";
    previousWordLength = 0;
    updateWordDisplay(activeWordIndex);

    const shifted = shiftLines();
    moveCaret({ instant: shifted });
    resetCaretIdleBlink();
    return;
  }

  if (!testActive && rawValue.length === 0) {
    previousWordLength = 0;
    return;
  }

  if (!testActive) {
    startTimer();
  }

  const targetWord = wordsList[activeWordIndex] || "";
  const maxLength = targetWord.length + MAX_EXTRA_CHARS;
  if (rawValue.length > maxLength) {
    rawValue = rawValue.slice(0, maxLength);
  }
  if (
    rawValue.length > previousWordLength &&
    rawValue.length > targetWord.length
  ) {
    const wordEl = getWordElement(activeWordIndex);
    const addedExtras =
      rawValue.length - Math.max(previousWordLength, targetWord.length);
    if (!canFitExtraChars(wordEl, addedExtras)) {
      rawValue = rawValue.slice(0, Math.max(previousWordLength, targetWord.length));
    }
  }
  if (rawValue !== quoteInputElement.value) {
    quoteInputElement.value = rawValue;
  }

  typedWords[activeWordIndex] = rawValue;
  updateWordDisplay(activeWordIndex);

  if (rawValue.length > previousWordLength) {
    let lastCorrect = true;
    for (let idx = previousWordLength; idx < rawValue.length; idx++) {
      keystrokeTotal++;
      const isCorrect =
        idx < targetWord.length && rawValue[idx] === targetWord[idx];
      if (isCorrect) {
        keystrokeHits++;
      }
      lastCorrect = isCorrect;
    }
    playKeySound(lastCorrect ? "normal" : "error");
  }
  previousWordLength = rawValue.length;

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
  return computeStats(testDuration);
}

function displayFinalStats(stats) {
  finalWpmElement.innerText = stats.wpm;
  finalRawWpmElement.innerText = stats.rawWpm;
  finalAccuracyElement.innerText = `${stats.accuracy}%`;
  finalTierElement.innerText = stats.tier;
  finalCharsElement.innerText = `${stats.correctChars}/${stats.incorrectChars}`;
  finalFixedElement.innerText = String(stats.fixed);
  finalTimeElement.innerText = `${testDuration}s`;
  finalModeElement.innerText = getModeLabel(textMode);
  pbBadgeElement.hidden = !stats.isNewPB;
}

function drawLineChart(canvas, history, options = {}) {
  if (!canvas || !canvas.parentElement) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  const dpr = window.devicePixelRatio || 1;
  const width = rect.width;
  const height = rect.height;

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const styles = getComputedStyle(bodyElement);
  const accentColor = styles.getPropertyValue("--accent-color").trim() || "#d97706";
  const accentSoft = styles.getPropertyValue("--accent-soft").trim() || "rgba(217,119,6,0.14)";
  const mutedColor = styles.getPropertyValue("--muted-color").trim() || "#9e9182";
  const gridColor = styles.getPropertyValue("--grid-color").trim() || "rgba(0,0,0,0.08)";

  const showXLabels = options.xLabels !== false;
  const secondary = Array.isArray(options.secondary) ? options.secondary : [];
  const data = history.length > 0 ? history : [0];
  const combinedMax = Math.max(...data, ...(secondary.length > 0 ? secondary : [0]));
  const maxVal = Math.max(20, Math.ceil(combinedMax / 20) * 20);

  const padLeft = 36;
  const padRight = 14;
  const padTop = 14;
  const padBottom = showXLabels ? 26 : 12;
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

  if (showXLabels) {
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
  }

  if (history.length === 0) return;

  const getX = (i) =>
    data.length === 1
      ? padLeft + plotW / 2
      : padLeft + (i / (data.length - 1)) * plotW;
  const getY = (val) => padTop + plotH - (val / maxVal) * plotH;

  // Optional secondary series (e.g. raw WPM dashed line)
  if (secondary.length > 1) {
    ctx.save();
    ctx.beginPath();
    secondary.forEach((val, i) => {
      const x = getX(i);
      const y = getY(val);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = mutedColor;
    ctx.lineWidth = 1.75;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  // Soft area fill under line
  if (data.length > 1) {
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
  }

  // Data points (skip dots on dense series so long trends stay clean)
  if (data.length <= 60) {
    ctx.fillStyle = accentColor;
    data.forEach((val, i) => {
      const x = getX(i);
      const y = getY(val);
      ctx.beginPath();
      ctx.arc(x, y, 2.75, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

function endTest() {
  clearInterval(timer);
  clearTimeout(caretIdleTimer);
  clearTimeout(blurCueTimer);
  testActive = false;
  setFocusLostState(false);
  quoteInputElement.disabled = true;
  bodyElement.classList.remove("test-active");
  bodyElement.classList.add("results-visible");

  lastStats = calculateFinalStats();
  lastStats.isNewPB = recordRun(lastStats);
  displayFinalStats(lastStats);
  copyResultLabel.innerText = "Copy result";
  quoteInputElement.blur();
  caretElement.classList.add("blinking");

  requestAnimationFrame(() =>
    drawLineChart(wpmChartCanvas, wpmHistory, { secondary: rawWpmHistory }),
  );
}

function startNewTest() {
  clearInterval(timer);
  clearTimeout(caretIdleTimer);
  clearTimeout(blurCueTimer);
  testActive = false;
  setFocusLostState(false);
  timeElapsed = 0;
  wpmHistory = [];
  rawWpmHistory = [];
  keystrokeHits = 0;
  keystrokeTotal = 0;
  lastStats = null;
  previousWordLength = 0;
  dailyRng =
    textMode === "daily" ? createSeededRng(`chonkeytype-${getTodayKey()}`) : null;
  quoteInputElement.disabled = false;
  quoteInputElement.value = "";
  bodyElement.classList.remove("test-active");
  bodyElement.classList.remove("results-visible");

  timerDisplayElement.innerText = testDuration;
  liveWpmElement.innerText = "0 wpm";
  normalNeedsCap = true;
  normalWordsUntilPeriod = nextSentenceLength();
  wordsList = [];

  renderNewText();
  caretElement.classList.add("blinking");
  moveCaret({ instant: true });
  quoteInputElement.focus();
}

function shiftLines() {
  const currentWordEl = getWordElement(activeWordIndex);
  if (!currentWordEl) return false;

  const computedStyle = window.getComputedStyle(quoteDisplayElement);
  const lineHeight = parseFloat(computedStyle.lineHeight);
  if (isNaN(lineHeight)) return false;

  if (currentWordEl.offsetTop >= lineHeight * 1.5) {
    const wordEls = Array.from(quoteDisplayElement.children);
    const firstWordOfSecondLineIndex = wordEls.findIndex(
      (wordEl) => wordEl.offsetTop >= lineHeight * 0.5,
    );

    if (firstWordOfSecondLineIndex > 0) {
      for (let i = 0; i < firstWordOfSecondLineIndex; i++) {
        quoteDisplayElement.removeChild(wordEls[i]);
      }
      wordOffset += firstWordOfSecondLineIndex;
      return true;
    }
  }
  return false;
}

function moveCaret({ instant = false } = {}) {
  const wordEl = getWordElement(activeWordIndex);
  if (!wordEl || wordEl.children.length === 0) {
    caretElement.style.opacity = "0";
    return;
  }

  const typed = typedWords[activeWordIndex] || "";
  const atEnd = typed.length >= wordEl.children.length;
  const targetLetter = atEnd
    ? wordEl.children[wordEl.children.length - 1]
    : wordEl.children[typed.length];

  const letterRect = targetLetter.getBoundingClientRect();
  const containerRect =
    quoteDisplayElement.parentElement.getBoundingClientRect();
  const caretHeight =
    parseFloat(window.getComputedStyle(caretElement).height) || 36;
  const caretWidth =
    parseFloat(window.getComputedStyle(caretElement).width) || 3;

  const top =
    letterRect.top - containerRect.top + (letterRect.height - caretHeight) / 2;
  const left =
    (atEnd ? letterRect.right : letterRect.left) -
    containerRect.left -
    caretWidth / 2;

  if (instant) {
    caretElement.classList.add("no-transition");
  }
  caretElement.style.transform = `translate(${left}px, ${top}px)`;
  caretElement.style.opacity = "1";
  if (instant) {
    void caretElement.offsetHeight;
    caretElement.classList.remove("no-transition");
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
