// =============================================
//  RIDDLE HUNT — App Logic
// =============================================

let currentSet = null;
let riddles = [];
let currentIndex = 0;
let isSubmitting = false;

// ── Init ──────────────────────────────────────
function init() {
  spawnParticles();

  const params = new URLSearchParams(window.location.search);
  const setParam = params.get("set");
  const setKey = parseInt(setParam, 10);

  if (!setParam || !RIDDLE_SETS[setKey]) {
    showScreen("notfound");
    return;
  }

  currentSet = RIDDLE_SETS[setKey];
  riddles = currentSet.riddles;
  currentIndex = 0;

  document.getElementById("set-badge").textContent = currentSet.name;
  showRiddle();
  showScreen("riddle");
}

// ── Show current riddle ───────────────────────
function showRiddle(animate = false) {
  const riddle = riddles[currentIndex];
  const total = riddles.length;

  document.getElementById("riddle-counter").textContent =
    `Riddle ${currentIndex + 1} of ${total}`;

  const progress = ((currentIndex) / total) * 100;
  document.getElementById("progress-bar").style.width = progress + "%";

  const riddleText = document.getElementById("riddle-text");
  riddleText.classList.remove("fade-in");
  void riddleText.offsetWidth; // reflow
  riddleText.textContent = riddle.question;
  riddleText.classList.add("fade-in");

  clearFeedback();
  const inputGroup = document.querySelector(".input-group");
  if (riddle.hideInput) {
    inputGroup.style.display = "none";
    // Add a finish button if not already there
    let finishBtn = document.getElementById("finish-btn");
    if (!finishBtn) {
      finishBtn = document.createElement("button");
      finishBtn.id = "finish-btn";
      finishBtn.className = "submit-btn finish-btn";
      finishBtn.innerHTML = "<span>Finish Quest</span> <span class='btn-arrow'>→</span>";
      finishBtn.onclick = showCongrats;
      inputGroup.parentNode.insertBefore(finishBtn, inputGroup.nextSibling);
    }
    finishBtn.style.display = "flex";
  } else {
    inputGroup.style.display = "flex";
    const finishBtn = document.getElementById("finish-btn");
    if (finishBtn) finishBtn.style.display = "none";
    
    document.getElementById("answer-input").value = "";
    document.getElementById("answer-input").focus();
  }
}

// ── Check answer ──────────────────────────────
function checkAnswer() {
  if (isSubmitting) return;

  const input = document.getElementById("answer-input");
  const rawValue = input.value.trim().toLowerCase();
  const correctAnswer = riddles[currentIndex].answer.trim().toLowerCase();

  if (!rawValue) {
    showFeedback("Please enter an answer!", "neutral");
    shakeInput();
    return;
  }

  // Lock button briefly
  isSubmitting = true;
  const btn = document.getElementById("submit-btn");
  btn.disabled = true;

  // Flexible matching: includes check
  const isCorrect =
    rawValue === correctAnswer ||
    correctAnswer.includes(rawValue) ||
    rawValue.includes(correctAnswer);

  if (isCorrect) {
    showFeedback("✓ Correct! Well done!", "correct");
    document.getElementById("progress-bar").style.width =
      (((currentIndex + 1) / riddles.length) * 100) + "%";

    setTimeout(() => {
      currentIndex++;
      if (currentIndex >= riddles.length) {
        showCongrats();
      } else {
        showRiddle(true);
        isSubmitting = false;
        btn.disabled = false;
      }
    }, 900);
  } else {
    showFeedback("✗ Not quite — try again!", "wrong");
    shakeInput();
    setTimeout(() => {
      isSubmitting = false;
      btn.disabled = false;
      input.focus();
    }, 700);
  }
}

// ── Feedback ──────────────────────────────────
function showFeedback(message, type) {
  const el = document.getElementById("feedback");
  el.textContent = message;
  el.className = "feedback " + type;
}

function clearFeedback() {
  const el = document.getElementById("feedback");
  el.textContent = "";
  el.className = "feedback";
}

function shakeInput() {
  const input = document.getElementById("answer-input");
  input.classList.remove("shake");
  void input.offsetWidth;
  input.classList.add("shake");
}

// ── Congrats screen ───────────────────────────
function showCongrats() {
  document.getElementById("congrats-message").textContent =
    currentSet.congrats || "You've solved all the riddles. Incredible!";
  showScreen("congrats");
  launchConfetti();
}

// ── Restart ───────────────────────────────────
function restartGame() {
  currentIndex = 0;
  document.getElementById("set-badge").textContent = currentSet.name;
  document.getElementById("progress-bar").style.width = "0%";
  showRiddle();
  showScreen("riddle");
  isSubmitting = false;
  document.getElementById("submit-btn").disabled = false;
}

// ── Screen management ─────────────────────────
function showScreen(name) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach(s => {
    s.hidden = true;
    s.classList.remove("active");
  });
  const target = document.getElementById("screen-" + name);
  target.hidden = false;
  void target.offsetWidth;
  target.classList.add("active");
}

// ── Enter key support ─────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("answer-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkAnswer();
  });
  init();
});

// ── Particles ─────────────────────────────────
function spawnParticles() {
  const container = document.getElementById("particles");
  const symbols = ["✦", "◆", "✧", "❖", "⬡", "◇", "✶"];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDelay = (Math.random() * 12) + "s";
    p.style.animationDuration = (10 + Math.random() * 14) + "s";
    p.style.fontSize = (10 + Math.random() * 14) + "px";
    p.style.opacity = (0.05 + Math.random() * 0.15).toString();
    container.appendChild(p);
  }
}

// ── Confetti ──────────────────────────────────
function launchConfetti() {
  const container = document.getElementById("confetti-burst");
  container.innerHTML = "";
  const colors = ["#d4a843", "#c0392b", "#2980b9", "#27ae60", "#8e44ad", "#e67e22"];
  for (let i = 0; i < 48; i++) {
    const c = document.createElement("span");
    c.className = "confetti-piece";
    c.style.left = (30 + Math.random() * 40) + "%";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDelay = (Math.random() * 0.6) + "s";
    c.style.animationDuration = (0.8 + Math.random() * 0.8) + "s";
    c.style.width = (4 + Math.random() * 6) + "px";
    c.style.height = (4 + Math.random() * 10) + "px";
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(c);
  }
}
