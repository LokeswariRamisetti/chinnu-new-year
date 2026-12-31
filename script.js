let currentPage = 1;

/* FALLING HEARTS */

const loveSymbols = ["💕", "💗", "💖", "❤️", "💘", "💝"];

function createFallingLove() {

    const heart = document.createElement("span");

    heart.className = "falling-love";

    heart.innerText =
        loveSymbols[Math.floor(Math.random() * loveSymbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (10 + Math.random() * 10) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 11000);
}

// Continuous rain throughout all pages
setInterval(createFallingLove, 180);


/* PAGE CHANGE */

function nextPage(number) {

    document.querySelectorAll(".screen").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + number)
        .classList.add("active");

    currentPage = number;

    document.getElementById("progress").innerText =
        "0" + number + " / 05";

    createLoveBurst();

    if (number === 5) {
        startFireworks();
    } else {
        stopFireworks();
    }
}


/* LOVE POPUP */

function createLoveBurst() {

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("span");

        heart.className = "love-burst";

        heart.innerText =
            loveSymbols[Math.floor(Math.random() * loveSymbols.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.fontSize = (16 + Math.random() * 12) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 2600);
    }
}


/* GRAND FIREWORKS */

let fireworks = [];
let fireworksInterval = null;
let fireworksAnimation = null;
let fireworksRunning = false;

function startFireworks() {

    stopFireworks();

    const canvas = document.getElementById("fireworksCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    canvas.style.display = "block";

    const colors = [
        "#ff1744",
        "#ff4081",
        "#ffd700",
        "#ffffff",
        "#00e5ff",
        "#ff00ff",
        "#00ff99",
        "#ff9900",
        "#b388ff",
        "#ff69b4"
    ];

    fireworksRunning = true;

    function burst() {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.75;

        const color =
            colors[Math.floor(Math.random() * colors.length)];

        const count = 120;

        for (let i = 0; i < count; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;

            fireworks.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                life: 100,
                maxLife: 100,

                color: color,

                size: Math.random() * 2.5 + 1

            });
        }
    }

    function animate() {

        if (!fireworksRunning) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        fireworks = fireworks.filter(p => p.life > 0);

        fireworks.forEach(p => {

            p.x += p.vx;
            p.y += p.vy;

            p.vx *= 0.985;
            p.vy *= 0.985;

            p.vy += 0.025;

            p.life--;

            ctx.globalAlpha = p.life / p.maxLife;

            ctx.fillStyle = p.color;

            ctx.shadowBlur = 15;
            ctx.shadowColor = p.color;

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        fireworksAnimation = requestAnimationFrame(animate);
    }

    // Grand opening: multiple simultaneous explosions
    for (let i = 0; i < 12; i++) {
        burst();
    }

    animate();

    // Continuous fireworks across the screen
    fireworksInterval = setInterval(() => {

        burst();

        if (Math.random() > 0.4) {
            burst();
        }

    }, 280);
}


function stopFireworks() {

    fireworksRunning = false;

    clearInterval(fireworksInterval);

    cancelAnimationFrame(fireworksAnimation);

    const canvas = document.getElementById("fireworksCanvas");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        canvas.style.display = "none";
    }

    fireworks = [];
}


/* FINAL CELEBRATION */

function celebrate() {

    createLoveBurst();

    startFireworks();
}
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

music.volume = 1;

function playMusic() {
    music.play()
        .then(() => {
            musicBtn.innerHTML = "⏸ Pause Music";
        })
        .catch(() => {
            musicBtn.innerHTML = "🎵 Tap to Play Music";
        });
}

// Automatic play when website opens
window.addEventListener("load", () => {
    playMusic();
});

// Play after first screen interaction if blocked
document.addEventListener("click", () => {
    if (music.paused) {
        playMusic();
    }
}, { once: true });

function toggleMusic() {
    if (music.paused) {
        playMusic();
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";
    }
}




       
