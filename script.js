(() => {
  const words = [
    "ordinateur","javascript","programmation","réseau","algorithme","données","sécurité","serveur","client",
    "clé","fonction","variable","objet","classe","héritage","interface","asynchrone","performance","optimisation",
    "débogage","compilation","serveur","socket","protocole","internet","connexion","système","fichier","base",
    "utilisateur","authentification","cryptographie","application","interface","design","responsive","terminal",
    "commande","script","hébergement","cloud","déploiement","version","contrôle","git","branch","merge","commit",
    "test","unitaires","cohérence","latence","bande","passante"
  ];
  let timer = 60;
  let score = 0;
  let precision = 0; 
  let started = false;
  let intervalId = null;
  let currentWord = "";
  let startTime = null;
  let accepting = false; // pour éviter double traitement

  const scoreEl = document.getElementById("score");
  const timerEl = document.getElementById("timer");
  const wpmEl = document.getElementById("wpm");
  const accEl = document.getElementById("accuracy");
  const progressBar = document.getElementById("progressBar");
  const currentWordEl = document.getElementById("currentWord");
  const input = document.getElementById("wordInput");
  const startBtn = document.getElementById("startBtn");
  const resetBtn = document.getElementById("resetBtn");
  const resultOverlay = document.getElementById("resultOverlay");
  const finalScore = document.getElementById("finalScore");
  const finalWPM = document.getElementById("finalWPM");
  const finalAccuracy = document.getElementById("finalAccuracy");
  const playAgain = document.getElementById("playAgain");
  const modeBadge = document.getElementById("modeBadge");

  function pickWord() {
    const idx = Math.floor(Math.random() * words.length);
    currentWord = words[idx];
    currentWordEl.textContent = currentWord;
    input.value = "";
    input.focus();
    clearFeedback();
    accepting = false;
  }

  function clearFeedback() {
    currentWordEl.classList.remove("correct", "wrong");
  }

  function flashFeedback(type) {
    clearFeedback();
    currentWordEl.classList.add(type);
    setTimeout(() => {
      currentWordEl.classList.remove(type);
    }, 400);
  }

  function resetGame() {
    clearInterval(intervalId);
    timer = 60;
    score = 0;
    precision = 0;
    started = false;
    currentWord = "";
    accepting = false;
    updateDisplay();
    currentWordEl.textContent = 'Cliquez sur "Commencer" pour jouer !';
    input.disabled = true;
    modeBadge.textContent = "Prêt";
    progressBar.style.width = "0%";
    resultOverlay.classList.add("hidden");
    clearFeedback();
  }

  function updateDisplay() {
    scoreEl.textContent = score;
    timerEl.textContent = timer + "s";
    const elapsedSeconds = 60 - timer;
    const minutes = elapsedSeconds / 60 || 1/60;
    const wpm = Math.round(score / minutes);
    wpmEl.textContent = isFinite(wpm) ? wpm : 0;
    accEl.textContent = precision + "%";
    const percent = ((60 - timer) / 60) * 100;
    progressBar.style.width = percent + "%";
  }

  function tick() {
    if (timer <= 0) {
      endGame();
      return;
    }
    timer--;
    updateDisplay();
  }

  function startGame() {
    if (started) return;
    started = true;
    startTime = Date.now();
    modeBadge.textContent = "En cours";
    pickWord();
    input.disabled = false;
    input.focus();
    intervalId = setInterval(tick, 1000);
  }

  function endGame() {
    clearInterval(intervalId);
    input.disabled = true;
    modeBadge.textContent = "Terminé";
    updateDisplay();
    finalScore.textContent = score;
    finalWPM.textContent = wpmEl.textContent;
    finalAccuracy.textContent = accEl.textContent;
    resultOverlay.classList.remove("hidden");
  }

  function adjustPrecision(delta) {
    precision = Math.min(100, Math.max(0, precision + delta));
  }

  input.addEventListener("input", (e) => {
    if (!started) return;
    const val = e.target.value;
    if (val.length === currentWord.length && val !== currentWord) {
      adjustPrecision(-1);
      flashFeedback("wrong");
      input.value = "";
      updateDisplay();
      return;
    }
    if (val === currentWord && !accepting) {
      accepting = true;
      score++;
      adjustPrecision(2);
      flashFeedback("correct");
      updateDisplay();
      setTimeout(() => {
        pickWord();
        updateDisplay();
      }, 300);
    }
  });

  input.addEventListener("keydown", (e) => {
    if (!started) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      const val = input.value.trim();
      if (val === "") return;
      // si déjà traité via input auto, on ignore
      if (val === currentWord && accepting) return;
      if (val === currentWord) {
        score++;
        adjustPrecision(2);
        flashFeedback("correct");
      } else {
        adjustPrecision(-1);
        flashFeedback("wrong");
      }
      pickWord();
      updateDisplay();
    }
  });

  startBtn.addEventListener("click", () => {
    resetGame();
    startGame();
  });
  resetBtn.addEventListener("click", resetGame);
  playAgain.addEventListener("click", () => {
    resetGame();
    startGame();
  });

  resetGame();
})();
