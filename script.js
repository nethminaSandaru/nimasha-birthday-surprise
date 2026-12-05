
// ==========================================
// 1. GENERAL ELEMENTS
// ==========================================

const screens = [...document.querySelectorAll(".screen")];
const heartRain = document.getElementById("heart-rain");

let rainTimer;


// ==========================================
// 2. BACKGROUND MUSIC
// ==========================================

const bgMusic = document.getElementById("bgMusic");

// Try automatic playback when the website loads
function playMusic() {
    if (!bgMusic) return;

    if (bgMusic.paused) {
        bgMusic.play().catch(error => {
            console.log("Autoplay blocked by browser:", error);
        });
    }
}

// Attempt autoplay immediately
window.addEventListener("load", () => {
    playMusic();
});

// Start music after the visitor's first interaction
// This helps when browser autoplay is blocked
function startMusicOnInteraction() {
    playMusic();

    document.removeEventListener(
        "click",
        startMusicOnInteraction
    );

    document.removeEventListener(
        "touchstart",
        startMusicOnInteraction
    );

    document.removeEventListener(
        "keydown",
        startMusicOnInteraction
    );
}

document.addEventListener(
    "click",
    startMusicOnInteraction
);

document.addEventListener(
    "touchstart",
    startMusicOnInteraction
);

document.addEventListener(
    "keydown",
    startMusicOnInteraction
);


// ==========================================
// 3. SCREEN NAVIGATION
// ==========================================

function showScreen(id) {

    screens.forEach(screen => {
        screen.classList.toggle(
            "active",
            screen.id === id
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// 4. FALLING HEART ANIMATION
// ==========================================

function makeHeart() {

    const h = document.createElement("span");

    h.className = "rain-heart";

    h.textContent = ["♥", "♡", "❤"][
        Math.floor(Math.random() * 3)
    ];

    h.style.left = Math.random() * 100 + "vw";

    h.style.fontSize =
        (12 + Math.random() * 22) + "px";

    h.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    h.style.setProperty(
        "--drift",
        (Math.random() * 160 - 80) + "px"
    );

    heartRain.appendChild(h);

    setTimeout(() => h.remove(), 11500);
}


function startRain() {

    if (!rainTimer) {
        rainTimer = setInterval(makeHeart, 230);
    }

}


function stopRain() {

    clearInterval(rainTimer);

    rainTimer = null;

    heartRain.innerHTML = "";
}


startRain();


// ==========================================
// 5. INTRO COUNTDOWN
// ==========================================

const countdown = document.getElementById("countdown");

let count = 3;

const countInterval = setInterval(() => {

    count--;

    if (count > 0) {

        countdown.textContent = count;

    } else {

        clearInterval(countInterval);

        countdown.textContent = "♥";

        document
            .querySelector(".intro-title")
            .classList.add("show");

        document
            .getElementById("continueIntro")
            .classList.add("ready");

    }

}, 850);


// ==========================================
// 6. BEGIN THE SURPRISE
// ==========================================

document
    .getElementById("continueIntro")
    .addEventListener("click", () => {

        playMusic();

        showScreen("heartScreen");

    });


// ==========================================
// 7. FIREWORKS ANIMATION
// ==========================================

function fireworks() {

    const symbols = ["✦", "✧", "♥", "✺", "❀"];

    for (let i = 0; i < 34; i++) {

        const el = document.createElement("span");

        el.className = "firework";

        el.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        el.style.left =
            (8 + Math.random() * 84) + "vw";

        el.style.top =
            (12 + Math.random() * 65) + "vh";

        el.style.color =
            ["#ffd5a4", "#ff9fbe", "#fff0d5", "#eaa4d0"][i % 4];

        el.style.setProperty(
            "--x",
            (Math.random() * 180 - 90) + "px"
        );

        el.style.setProperty(
            "--y",
            (Math.random() * 180 - 90) + "px"
        );

        document.body.appendChild(el);

        setTimeout(() => el.remove(), 1500);

    }

}


// ==========================================
// 8. HEART SCREEN
// ==========================================

document
    .getElementById("bigHeart")
    .addEventListener("click", () => {

        playMusic();

        stopRain();

        fireworks();

        showScreen("celebration");

    });


document
    .getElementById("heartHint")
    .addEventListener("click", () => {

        document.getElementById("bigHeart").click();

    });


// ==========================================
// 9. OPEN BIRTHDAY BOOK
// ==========================================

document
    .getElementById("openBook")
    .addEventListener("click", () => {

        showScreen("bookScreen");

        updatePage();

    });


// ==========================================
// 10. BOOK PAGE NAVIGATION
// ==========================================

const pages = [...document.querySelectorAll(".page")];

let pageIndex = 0;

const pageNames = [
    "Cover",
    "A little moment",
    "A lovely smile",
    "A birthday poem",
    "Keep shining",
    "A beautiful moment",
    "A note from Sandaru"
];


function updatePage() {

    pages.forEach((page, i) => {

        page.classList.toggle(
            "current",
            i === pageIndex
        );

    });

    document.getElementById("prevPage").disabled =
        pageIndex === 0;

    document.getElementById("nextPage").textContent =
        pageIndex === pages.length - 1
            ? "Finish ♥"
            : "Next →";

    document.getElementById("pageStatus").textContent =
        `${pageNames[pageIndex]} · ${pageIndex + 1} / ${pages.length}`;

}


// Previous page

document
    .getElementById("prevPage")
    .addEventListener("click", () => {

        if (pageIndex > 0) {

            pageIndex--;

            updatePage();

        }

    });


// Next page

document
    .getElementById("nextPage")
    .addEventListener("click", () => {

        if (pageIndex < pages.length - 1) {

            pageIndex++;

            updatePage();

        } else {

            showScreen("finalScreen");

        }

    });


// ==========================================
// 11. REPLAY BIRTHDAY EXPERIENCE
// ==========================================

document
    .getElementById("replay")
    .addEventListener("click", () => {

        pageIndex = 0;

        updatePage();

        startRain();

        playMusic();

        showScreen("intro");

    });


// ==========================================
// 12. MUSIC PANEL OPEN / CLOSE
// ==========================================

const musicToggle =
    document.getElementById("musicToggle");

const musicContent =
    document.getElementById("musicContent");


musicToggle.addEventListener("click", () => {

    const opening = musicContent.hidden;

    musicContent.hidden = !opening;

    musicToggle.setAttribute(
        "aria-expanded",
        String(opening)
    );

});


// ==========================================
// 13. MUSIC PLAYBACK STATE
// ==========================================

bgMusic.addEventListener("play", () => {

    console.log("Saiyaara is playing ♥");

});

bgMusic.addEventListener("pause", () => {

    console.log("Saiyaara is paused.");

});
