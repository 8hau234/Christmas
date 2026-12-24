/* =========================================================
   COZY CHRISTMAS WEBSITE INTERACTIVITY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initFairyLights();
  initSnowfall();
  initTypewriter();
  initLoveLetter();
  initMemoryCards();
  initTreeAndWishes();
  initMusicPlayer();
});

/* ---------------------------------------------------------
   1. FAIRY LIGHTS HEADER
   --------------------------------------------------------- */
function initFairyLights() {
  const container = document.getElementById("fairy-bulbs");
  if (!container) return;

  const colors = ["warm", "red", "gold", "green"];
  const bulbCount = window.innerWidth < 640 ? 14 : 26;

  for (let i = 0; i < bulbCount; i++) {
    const bulb = document.createElement("li");
    bulb.className = `bulb ${colors[i % colors.length]}`;
    bulb.style.animationDelay = `${(i % 5) * 0.45}s`;
    container.appendChild(bulb);
  }
}

/* ---------------------------------------------------------
   2. GENTLE CONTINUOUS SNOWFALL
   --------------------------------------------------------- */
function initSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakeCount = Math.min(90, Math.floor(width / 16));
  const flakes = Array.from({ length: flakeCount }, () => createFlake(width, height, true));

  function createFlake(w, h, randomY = false) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -10,
      radius: Math.random() * 2.6 + 1,
      speedY: Math.random() * 0.8 + 0.35,
      speedX: (Math.random() - 0.5) * 0.45,
      opacity: Math.random() * 0.55 + 0.25,
    };
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function drawSnow() {
    ctx.clearRect(0, 0, width, height);

    for (const flake of flakes) {
      flake.y += flake.speedY;
      flake.x += flake.speedX + Math.sin(flake.y * 0.01) * 0.2;

      if (flake.y > height + 10) {
        Object.assign(flake, createFlake(width, height, false));
      }
      if (flake.x > width + 10) flake.x = -10;
      if (flake.x < -10) flake.x = width + 10;

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 240, ${flake.opacity})`;
      ctx.fill();
    }

    requestAnimationFrame(drawSnow);
  }

  drawSnow();
}

/* ---------------------------------------------------------
   3. HERO TYPEWRITER EFFECT
   --------------------------------------------------------- */
function initTypewriter() {
  const target = document.getElementById("typewriter-text");
  const cursor = document.querySelector(".cursor");
  if (!target) return;

  const fullText = target.dataset.text || "Merry Christmas ❤️";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    target.textContent = fullText;
    if (cursor) cursor.classList.add("done");
    return;
  }

  let index = 0;
  function typeNext() {
    if (index < fullText.length) {
      target.textContent += fullText[index];
      index += 1;
      setTimeout(typeNext, 65);
    } else if (cursor) {
      setTimeout(() => cursor.classList.add("done"), 1400);
    }
  }

  setTimeout(typeNext, 350);
}

/* ---------------------------------------------------------
   4. INTERACTIVE LOVE LETTER ENVELOPE
   --------------------------------------------------------- */
function initLoveLetter() {
  const envelope = document.getElementById("envelope");
  const toggleBtn = document.getElementById("toggle-letter-btn");
  const letterPaper = envelope?.querySelector(".letter-paper");
  if (!envelope || !toggleBtn) return;

  function setEnvelopeState(isOpen) {
    envelope.classList.toggle("open", isOpen);
    envelope.setAttribute("aria-expanded", String(isOpen));
    if (letterPaper) letterPaper.setAttribute("aria-hidden", String(!isOpen));
    toggleBtn.textContent = isOpen ? "Close Envelope" : "Open Envelope";
  }

  function toggleEnvelope() {
    setEnvelopeState(!envelope.classList.contains("open"));
  }

  envelope.addEventListener("click", toggleEnvelope);
  toggleBtn.addEventListener("click", toggleEnvelope);

  envelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleEnvelope();
    }
  });
}

/* ---------------------------------------------------------
   5. 'WHY I LOVE YOU' FLIP CARDS
   --------------------------------------------------------- */
function initMemoryCards() {
  const cards = document.querySelectorAll(".memory-card");

  cards.forEach((card) => {
    function toggleFlip() {
      const flipped = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(flipped));
    }

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFlip();
      }
    });
  });
}

/* ---------------------------------------------------------
   6. INTERACTIVE CHRISTMAS TREE & SPARKLE WISH MAKER
   --------------------------------------------------------- */
function initTreeAndWishes() {
  const treeBtn = document.getElementById("tree-btn");
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const wishOutput = document.getElementById("wish-output");
  const sparkleCanvas = document.getElementById("sparkle-canvas");
  if (!treeBtn || !wishForm || !sparkleCanvas) return;

  const ctx = sparkleCanvas.getContext("2d");
  let particles = [];
  let animating = false;

  function resizeSparkleCanvas() {
    const parent = sparkleCanvas.parentElement;
    if (!parent) return;
    sparkleCanvas.width = parent.clientWidth;
    sparkleCanvas.height = parent.clientHeight;
  }

  resizeSparkleCanvas();
  window.addEventListener("resize", resizeSparkleCanvas);

  function spawnSparkles(originX, originY, count = 55) {
    const colors = ["#ffd95e", "#ff5c6c", "#fff5db", "#64e8a8", "#f2c14e"];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.8;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.018 + 0.012,
      });
    }

    if (!animating) {
      animating = true;
      animateSparkles();
    }
  }

  function animateSparkles() {
    ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

    particles = particles.filter((p) => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08; // gentle gravity
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (particles.length > 0) {
      requestAnimationFrame(animateSparkles);
    } else {
      animating = false;
      ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
    }
  }

  function lightUpTree(withMessage = "") {
    treeBtn.classList.add("lit");
    treeBtn.setAttribute("aria-pressed", "true");

    const rect = treeBtn.getBoundingClientRect();
    const canvasRect = sparkleCanvas.getBoundingClientRect();
    const originX = rect.left - canvasRect.left + rect.width / 2;
    const originY = rect.top - canvasRect.top + rect.height * 0.35;

    spawnSparkles(originX, originY, 65);

    if (withMessage) {
      wishOutput.textContent = `✨ Wish sent to the stars: "${withMessage}" ❤️`;
    } else if (!wishOutput.textContent) {
      wishOutput.textContent = "✨ Our Christmas tree is glowing just for you! ❤️";
    }
  }

  treeBtn.addEventListener("click", () => {
    const isAlreadyLit = treeBtn.classList.contains("lit");
    if (isAlreadyLit) {
      // Still burst a celebratory sparkle when tapped again!
      lightUpTree();
    } else {
      lightUpTree();
    }
  });

  wishForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const wishText = wishInput.value.trim();
    lightUpTree(wishText);
    wishInput.value = "";
  });
}

/* ---------------------------------------------------------
   7. COZY MUSIC TOGGLE
   --------------------------------------------------------- */
function initMusicPlayer() {
  const audio = document.getElementById("bg-music");
  const btn = document.getElementById("music-toggle");
  const label = btn?.querySelector(".music-label");
  const toast = document.getElementById("music-toast");
  if (!audio || !btn || !label) return;

  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
  }

  btn.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        btn.classList.add("playing");
        btn.setAttribute("aria-pressed", "true");
        label.textContent = "Pause Music";
      } catch {
        showToast("Add your MP3 at assets/cozy-christmas-lofi.mp3 to play music!");
      }
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
      label.textContent = "Play Cozy Music";
    }
  });
}
