// --- GLOBAL VARIABLES ---
let audioBtn = document.getElementById("open-gift-btn");
let bgMusic = document.getElementById("bg-music");
let balloonsPopped = 0;

// --- 1. Fake Loading Screen Password Gate ---
window.onload = () => {
    const loading = document.getElementById("fake-loading");
    const entry = document.getElementById("entry-screen");

    loading.classList.remove("hidden");
    entry.classList.add("hidden");
};

const verifyBtn = document.getElementById("verify-boss-btn");
const passInput = document.getElementById("boss-password");
const passError = document.getElementById("password-error");
const scanSpinner = document.getElementById("scan-spinner");

verifyBtn.addEventListener("click", () => {
    if (passInput.value === "8780") {
        passError.classList.add("hidden");
        verifyBtn.classList.add("hidden");
        passInput.classList.add("hidden");
        scanSpinner.classList.remove("hidden");

        // Scan for 3.5s then let them in
        setTimeout(() => {
            document.getElementById("fake-loading").classList.add("hidden");
            document.getElementById("entry-screen").classList.remove("hidden");
        }, 3500);
    } else {
        passError.classList.remove("hidden", "shake");
        void passError.offsetWidth; // trigger reflow
        passError.classList.add("shake");
        passInput.value = ""; // clear wrong input
    }
});

// Also allow Enter key
passInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") verifyBtn.click();
});

// --- 2. Open Gift / Start App ---
audioBtn.addEventListener("click", () => {
    document.getElementById("entry-screen").classList.add("hidden");
    document.getElementById("entry-screen").classList.remove("section-active");
    document.getElementById("main-content").classList.remove("hidden");

    // Try playing music
    bgMusic.volume = 0.5;
    bgMusic.play().catch(e => console.log("Audio play blocked by browser."));

    // Start the background heart rain
    startHeartRain();

    // Start Hero Typewriter
    startTypewriter();

    // Fire initial confetti
    fireConfetti();
});

// --- 2.5 Music Selector Logic ---
const songSelect = document.getElementById("song-select");
const audioToggleBtn = document.getElementById("audio-toggle-btn");

songSelect.addEventListener("change", (e) => {
    bgMusic.src = e.target.value;
    bgMusic.play().then(() => {
        audioToggleBtn.textContent = "⏸️";
    }).catch(err => console.log("Audio change blocked", err));
});

audioToggleBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        audioToggleBtn.textContent = "⏸️";
    } else {
        bgMusic.pause();
        audioToggleBtn.textContent = "▶️";
    }
});

// --- 3. Heart Rain ---
function startHeartRain() {
    const container = document.getElementById("heart-rain");
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("rain-heart");
        heart.innerHTML = ["💖", "💕", "🌸", "✨", "🎀"][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
        heart.style.fontSize = (Math.random() * 1.5 + 0.5) + "rem";

        container.appendChild(heart);

        // Remove after it falls
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}

// --- 4. Hero Section Typing Animation ---
const phrases = [
    "CEO of Mera Dil💼",
    "No.1 Drama Queen 🎭",
    "Still aging but hottie 🔥",
    "My Permanent Mathano Dukhavo 😂❤️",
    "Queen of Everything ✨"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTextElement = document.getElementById("typing-text");

function startTypewriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typeTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before new phrase
    }

    setTimeout(startTypewriter, typeSpeed);
}

// --- 5. Dual Live Counters ---
const birthDate = new Date("2005-02-25T00:00:00");
const relDate = new Date("2019-12-07T00:00:00");

function updateCounters() {
    const now = new Date();

    document.getElementById("birth-counter").innerHTML = formatTimeDiff(birthDate, now);
    document.getElementById("rel-counter").innerHTML = formatTimeDiff(relDate, now);
}

function formatTimeDiff(start, end) {
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
        months--;
        const temp = new Date(end.getFullYear(), end.getMonth(), 0);
        days += temp.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    const hours = end.getHours();
    const minutes = end.getMinutes();
    const seconds = end.getSeconds();

    function pad(n) { return (n < 10 ? "0" + n : n); }

    return `
    <div class="time-box"><span>${years}</span><label>Years</label></div>
    <div class="time-box"><span>${months}</span><label>Months</label></div>
    <div class="time-box"><span>${days}</span><label>Days</label></div>
    <div class="time-box"><span>${pad(hours)}</span><label>Hours</label></div>
    <div class="time-box"><span>${pad(minutes)}</span><label>Mins</label></div>
    <div class="time-box"><span>${pad(seconds)}</span><label>Secs</label></div>
  `;
}
setInterval(updateCounters, 1000);
updateCounters();

// --- 6. Teddy + Cake Interaction ---
const teddyBtn = document.getElementById("blow-candle-btn");
const candleFlame = document.getElementById("candle-flame");
const wishMsg = document.getElementById("wish-msg");

teddyBtn.addEventListener("click", () => {
    teddyBtn.style.transform = "translateX(-20px) scale(1.1)";

    setTimeout(() => {
        candleFlame.style.animation = "none"; // Stop the frame loop flickering so opacity takes over
        candleFlame.style.opacity = "0";

        fireConfetti();
        setTimeout(() => {
            wishMsg.classList.remove("hidden");
            teddyBtn.style.transform = "translateX(0) scale(1)";
        }, 500);
    }, 200);
});

// --- 7. Spin the Compliment ---
const fullCompliments = [
    "Cutest Human Alive 🌸",
    "Professional Heart Stealer 💘",
    "CEO of Being Adorable 🥰",
    "My Favorite Person 🌍",
    "100% Wife Material 💍",
    "Brain+Beauty Combo 🧠✨"
];
const spinBtn = document.getElementById("spin-btn");
const compCard = document.getElementById("compliment-card");
const wheelInner = document.getElementById("wheel-inner");
let wheelDeg = 0;
let isSpinning = false;

spinBtn.addEventListener("click", () => {
    if (isSpinning) return;
    isSpinning = true;

    compCard.classList.add("hidden");
    compCard.classList.remove("pop-up");

    let extraSpins = (Math.floor(Math.random() * 5) + 5) * 360; // 5 to 9 spins
    let targetIndex = Math.floor(Math.random() * 6);

    // Calculate the exactly required remainder to land on the target slice at 0 deg (top)
    let desiredMod = 360 - (targetIndex * 60);
    if (desiredMod === 360) desiredMod = 0;

    let currentMod = wheelDeg % 360;
    let diff = desiredMod - currentMod;
    if (diff < 0) diff += 360;

    wheelDeg += extraSpins + diff;
    wheelInner.style.transform = `rotate(${wheelDeg}deg)`;

    setTimeout(() => {
        compCard.textContent = fullCompliments[targetIndex];
        compCard.classList.remove("hidden");
        void compCard.offsetWidth; // trigger reflow
        compCard.classList.add("pop-up");
        isSpinning = false;
        fireConfetti();
    }, 3000); // 3 seconds matching the CSS transition
});

// --- 8. Choose Surprise ---
const boxes = document.querySelectorAll(".box-wrapper");
boxes.forEach(box => {
    box.addEventListener("click", () => {
        box.querySelector(".box-icon").classList.add("hidden");
        box.querySelector(".box-label").classList.add("hidden");
        box.querySelector(".box-reveal").classList.remove("hidden");
        box.querySelector(".box-reveal").classList.add("pop-up");
    });
});

// --- 9. Balloon Game ---
const balloonMsgs = [
    "Love you Boss 💖",
    "Alag levelni cutie 🚨",
    "Always mine 👑 ",
    "Drama but worth 🎭",
    "My favorite notification 📱"
];
const balloonSection = document.getElementById("balloon-section");
const balloonContainer = document.getElementById("balloon-container");
const msgDisplay = document.getElementById("balloon-message");

function spawnBalloon() {
    if (balloonsPopped >= 5) return;

    const bLayer = document.createElement("div");
    bLayer.className = "balloon-wrapper";
    bLayer.style.left = (Math.random() * 80 + 10) + "%";
    bLayer.style.animationDuration = (Math.random() * 2 + 3) + "s";
    bLayer.innerHTML = "<div class='balloon'>🎈</div>";

    bLayer.addEventListener("click", (e) => {
        // Pop Logic
        bLayer.innerHTML = "<div class='balloon pop-anim'>💥</div>";

        // Show random message
        msgDisplay.textContent = balloonMsgs[Math.floor(Math.random() * balloonMsgs.length)];
        msgDisplay.classList.remove("hidden", "pop-up");
        void msgDisplay.offsetWidth;
        msgDisplay.classList.add("pop-up");

        setTimeout(() => bLayer.remove(), 200);
        setTimeout(() => msgDisplay.classList.add("hidden"), 2000);

        balloonsPopped++;
        if (balloonsPopped === 5) {
            fireConfetti(); // mini fireworks
        }
    });

    balloonContainer.appendChild(bLayer);

    setTimeout(() => {
        if (document.body.contains(bLayer)) bLayer.remove();
    }, 5000);
}
// Spawn balloons occasionally when user scrolls to section
setInterval(() => {
    const rect = balloonSection.getBoundingClientRect();
    if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
        spawnBalloon();
    }
}, 1500);

// --- 9. AI Personality Scan ---
const startScanBtn = document.getElementById("start-scan-btn");
const scanIdle = document.getElementById("ai-scan-idle");
const scanLoading = document.getElementById("ai-scan-loading");
const scanResults = document.getElementById("ai-scan-results");
const progressBar = document.getElementById("ai-progress-bar");

startScanBtn.addEventListener("click", () => {
    // Hide idle, show loading
    scanIdle.classList.add("hidden");
    scanLoading.classList.remove("hidden");
    scanResults.classList.add("hidden"); // Reset if clicked again

    // Animate fake progress
    let progress = 0;
    progressBar.style.width = "0%";

    const scanInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5; // Jump by 5-20%
        if (progress > 100) progress = 100;

        progressBar.style.width = progress + "%";

        if (progress === 100) {
            clearInterval(scanInterval);
            setTimeout(() => {
                // Hide loading, show results
                scanLoading.classList.add("hidden");
                scanResults.classList.remove("hidden");
                // Reset child animations
                const listItems = scanResults.querySelectorAll("li.pop-up");
                listItems.forEach(li => {
                    li.classList.remove("pop-up");
                    void li.offsetWidth;
                    li.classList.add("pop-up");
                });
            }, 800); // Wait slightly at 100%
        }
    }, 400); // Update every 400ms (approx 2.5s total)
});

// --- 10. How Much Do You Like Me (Press & Hold) ---
const likeBtn = document.getElementById("like-press-btn");
const likeFill = document.getElementById("like-progress-fill");
const likeText = document.getElementById("like-progress-text");
const likeMsg = document.getElementById("like-overflow-msg");

let likeProgress = 0;
let likeInterval = null;
let decayInterval = null;
let isLikeMaxed = false;

function startFilling(e) {
    if (e.type === "touchstart") e.preventDefault(); // prevent unintended scroll
    if (isLikeMaxed) return;

    likeBtn.style.transform = "scale(0.95)";
    clearInterval(decayInterval);

    likeInterval = setInterval(() => {
        likeProgress += 1.5;
        if (likeProgress >= 100) {
            likeProgress = 100;
            triggerOverflow();
        }
        updateLikeBar();
    }, 30);
}

function stopFilling() {
    likeBtn.style.transform = "scale(1)";
    clearInterval(likeInterval);

    if (!isLikeMaxed && likeProgress > 0) {
        decayInterval = setInterval(() => {
            likeProgress -= 1.0;
            if (likeProgress <= 0) {
                likeProgress = 0;
                clearInterval(decayInterval);
            }
            updateLikeBar();
        }, 30);
    }
}

function updateLikeBar() {
    likeFill.style.width = likeProgress + "%";
    likeText.textContent = Math.floor(likeProgress) + "%";
}

function triggerOverflow() {
    clearInterval(likeInterval);
    isLikeMaxed = true;

    likeFill.style.boxShadow = "0 0 20px #ff1493";
    if (navigator.vibrate) navigator.vibrate(200);

    likeMsg.classList.remove("hidden");

    // Custom floating hearts array
    for (let i = 0; i < 8; i++) {
        setTimeout(spawnLikeHeart, i * 150);
    }
    fireConfetti();

    // Auto reset after 4s
    setTimeout(() => {
        likeProgress = 0;
        updateLikeBar();
        likeFill.style.boxShadow = "none";
        likeMsg.classList.add("hidden");
        isLikeMaxed = false;
    }, 4000);
}

function spawnLikeHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = ["💖", "💕", "💞", "💓"][Math.floor(Math.random() * 4)];
    heart.style.position = "absolute";
    heart.style.fontSize = "2.5rem";
    heart.style.left = `calc(50% + ${(Math.random() - 0.5) * 150}px)`; // Spread out
    heart.style.top = "50%";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 1.5s ease-out";
    heart.style.transform = "translate(-50%, -50%) scale(0.5)";
    heart.style.opacity = "1";
    heart.style.zIndex = "100";

    document.getElementById("like-meter-section").appendChild(heart);

    setTimeout(() => {
        heart.style.transform = `translate(-50%, ${-150 - Math.random() * 80}px) scale(1.5)`;
        heart.style.opacity = "0";
    }, 50);

    setTimeout(() => heart.remove(), 1500);
}

likeBtn.addEventListener("mousedown", startFilling);
likeBtn.addEventListener("touchstart", startFilling, { passive: false });

likeBtn.addEventListener("mouseup", stopFilling);
likeBtn.addEventListener("mouseleave", stopFilling);
likeBtn.addEventListener("touchend", stopFilling);
likeBtn.addEventListener("touchcancel", stopFilling);

// --- 11. Final Grand Surprise ---
const finalBtn = document.getElementById("final-btn");
const finalModal = document.getElementById("final-modal");
const fireworksCanvas = document.getElementById("fireworks-canvas");

finalBtn.addEventListener("click", () => {
    finalModal.classList.remove("hidden");
    bgMusic.volume = 1.0;

    // Custom Confetti Rain
    for (let i = 0; i < 3; i++) {
        setTimeout(fireConfetti, i * 500);
    }

    // Custom simple fireworks in canvas
    fireworksCanvas.classList.remove("hidden");
    startCanvasFireworks();
});

// --- Simple Confetti Generator ---
function fireConfetti() {
    const colors = ["#ff69b4", "#ffc0cb", "#ffffff", "#cc0066", "#ffd700"];
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement("div");
        conf.style.position = "fixed";
        conf.style.width = "10px";
        conf.style.height = "10px";
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.left = Math.random() * 100 + "%";
        conf.style.top = "-10px";
        conf.style.zIndex = 10000;
        conf.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
        conf.style.pointerEvents = "none";

        const animName = "fall-confetti-" + i;
        const dur = (Math.random() * 1.5 + 1.5);
        const endY = window.innerHeight;
        const shiftX = (Math.random() - 0.5) * 200;

        conf.animate([
            { transform: `translate3d(0,0,0) rotate(0deg)` },
            { transform: `translate3d(${shiftX}px, ${endY}px, 0) rotate(${360 * dur}deg)` }
        ], {
            duration: dur * 1000,
            easing: "cubic-bezier(.37,0,.63,1)"
        });

        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), dur * 1000);
    }
}

// --- Simple Canvas Fireworks ---
function startCanvasFireworks() {
    const ctx = fireworksCanvas.getContext("2d");
    fireworksCanvas.width = document.body.clientWidth;
    fireworksCanvas.height = window.innerHeight;

    let particles = [];

    function createExplosion(x, y) {
        const colors = ["#ff69b4", "#ffd700", "#ffffff", "#ffc0cb"];
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: x, y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    setInterval(() => {
        createExplosion(
            Math.random() * document.body.clientWidth,
            Math.random() * (window.innerHeight / 2)
        );
    }, 800);

    function animate() {
        ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.life -= 0.02;

            if (p.life <= 0) {
                particles.splice(i, 1);
                i--;
                continue;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${hexToRgb(p.color)}, ${p.life})`;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }
    animate();
}

function hexToRgb(hex) {
    let r = 0, g = 0, b = 0;
    if (hex.length == 7) {
        r = parseInt(hex.substring(1, 3), 16);
        g = parseInt(hex.substring(3, 5), 16);
        b = parseInt(hex.substring(5, 7), 16);
    }
    return r + "," + g + "," + b;
}

// --- Easter Eggs ---
// Key 'B' Boss Mode
document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === 'b') {
        const overlay = document.getElementById("boss-mode-overlay");
        overlay.classList.remove("hidden");

        // Hide slowly after 2s
        setTimeout(() => {
            overlay.style.transition = "opacity 1s";
            overlay.style.opacity = "0";
            setTimeout(() => {
                overlay.classList.add("hidden");
                overlay.style.opacity = "1"; // reset
            }, 1000);
        }, 2000);
    }
});

// Disable Right Click done in HTML, but here's a playful alert override:
document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    alert("No inspecting the magic, Boss! 🚫💅");
});
