// ========================================
// ROMANTIC NEW YEAR 2027 WEBSITE
// ========================================

// 🌙 LIGHT / DARK THEME
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "🌙" : "☀️";
});

// ========================================
// 🎵 BACKGROUND MUSIC
// ========================================

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

music.volume = 0.5;

musicToggle.addEventListener("click", async () => {
    try {
        if (music.paused) {
            await music.play();
            musicToggle.textContent = "❚❚";
            musicToggle.setAttribute("aria-label", "Pause background music");
            musicToggle.title = "Pause music";
        } else {
            music.pause();
            musicToggle.textContent = "▶";
            musicToggle.setAttribute("aria-label", "Play background music");
            musicToggle.title = "Play music";
        }
    } catch (error) {
        console.error("Unable to play music:", error);
    }
});

music.addEventListener("pause", () => {
    musicToggle.textContent = "▶";
});

music.addEventListener("play", () => {
    musicToggle.textContent = "❚❚";
});

// ========================================
// 💌 ROMANTIC TYPING MESSAGE
// ========================================

const loveMessage = `
Happy New Year 2027, my beautiful MODUPE! 🌹

As we step into another beautiful year, I want you to know how special you are to me.

Life is a journey filled with different seasons, unexpected moments, challenges and beautiful opportunities. But through it all, having you in my life is one of the sweetest blessings I could ever ask for.

My dear Modupe, may this new year bring you unlimited happiness, good health, peace of mind and success beyond your expectations.

May every silent prayer in your heart receive a beautiful answer. May your dreams become reality, your efforts produce wonderful results, and may you never lose the beautiful smile that makes my world brighter.

I pray that this year brings us more reasons to laugh, more memories to cherish, more understanding, more patience and a love that continues to grow stronger every day.

In the mathematics of life, you are my favourite constant.

In every equation of happiness, you remain my sweetest solution.

And in this beautiful journey called life, I am grateful that we get to call ourselves TEMILADE.

I cannot promise that every day will be perfect, but I promise to keep choosing understanding, kindness, friendship and love.

May 2027 be another beautiful chapter in our story.

Happy New Year, my Queen! 👑

I love you, MODUPE. ❤️

Forever yours,
Your TEMILADE. 💕
`;

const typingText = document.getElementById("typingText");

let index = 0;

function typeEffect() {
    if (index < loveMessage.length) {
        typingText.textContent += loveMessage.charAt(index);
        index++;

        // Slightly slower at line breaks for a natural effect
        const delay = loveMessage.charAt(index - 1) === "\n" ? 180 : 32;

        setTimeout(typeEffect, delay);
    }
}

// Start typing when the message section enters the screen
const messageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting && index === 0) {
            typeEffect();
            messageObserver.disconnect();
        }
    });
}, {
    threshold: 0.2
});

messageObserver.observe(document.getElementById("love-message"));

// ========================================
// ✨ TWINKLING STARS
// ========================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = 2 + Math.random() * 4 + "s";

    starsContainer.appendChild(star);
}

// ========================================
// 💖 FLOATING HEARTS
// ========================================

const effectsContainer = document.getElementById("effectsContainer");

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = ["💖", "💕", "💗", "❤️", "🌹"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 14 + Math.random() * 18 + "px";

    const duration = 5 + Math.random() * 4;

    heart.style.animationDuration = duration + "s";

    effectsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {
    setInterval(createHeart, 900);
}

// ========================================
// 🎆 FIREWORKS
// ========================================

function createFirework() {
    const firework = document.createElement("span");

    firework.className = "firework";

    firework.style.left = Math.random() * 100 + "vw";
    firework.style.top = Math.random() * 60 + "vh";

    effectsContainer.appendChild(firework);

    setTimeout(() => {
        firework.remove();
    }, 1000);
}

if (!prefersReducedMotion) {
    setInterval(createFirework, 1800);
}

// ========================================
// 🎉 NEW YEAR CELEBRATION
// ========================================

// Trigger a small celebration when the page loads
function welcomeCelebration() {
    for (let i = 0; i < 12; i++) {
        setTimeout(createFirework, i * 180);
    }
}

window.addEventListener("load", () => {
    setTimeout(welcomeCelebration, 800);
});