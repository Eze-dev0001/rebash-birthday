/* =====================================================
   PROJECT : Birthday Package
   PAGE    : Memory Book Controller
   AUTHOR  : Samuel
===================================================== */

// =====================================================
// DATA STORAGE & TEXT SCRIPTS
// =====================================================
const storyTexts = {
    1: "Welcome to your digital memory book, Rebash. Inside this vault lies a small collection of custom moments compiled just for you. As you flip through these pages, we celebrate the absolute light and inspiration you bring into our circles every single day. Tap next to open the vault...",
    2: "Every single day is an opportunity to design something spectacular. Your focus, persistence, and continuous drive to elevate your technical craft inspire everyone around you. Never stop pushing boundaries, learning, and creating your own unique lane.",
    3: "Through the intense projects, chaotic schedules, and late-night coding structures, your vibrant energy never takes a back seat. This page stands as a clean reminder to step back, admire how far you've built your foundations, and celebrate yourself entirely.",
    4: "Cheers to the milestones behind you, and the massive opportunities waiting for you right over the horizon. Here's to more clean layouts, sharp designs, and absolute execution throughout 2026. Keep stepping up and executing gracefully!",
    5: "The story doesn't end here... We have prepared a dedicated interactive collection of personalized visual messages and notes from your loved ones. Click the button below to view your full gift gallery deck!"
};

// =====================================================
// CORE INTERFACE CONSTANTS
// =====================================================
const pages = document.querySelectorAll(".page");
const currentPageIndicator = document.getElementById("current-page");
const totalPagesIndicator = document.getElementById("total-pages");
const prevBtn = document.getElementById("previous-button");
const nextBtn = document.getElementById("next-button");
const galleryBtn = document.getElementById("gallery-button");
const particleContainer = document.getElementById("particles");

let activePageIndex = 1;
const maxPagesCount = pages.length;
let typewriterTimer = null;

// =====================================================
// AUDIO AUTO-PLAY ENGINE MANAGEMENT
// =====================================================
const bgMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");

// Smooth volume baseline
bgMusic.volume = 0.4;

function executePlaySequence() {
    bgMusic.play()
        .then(() => {
            musicButton.classList.add("playing");
            musicButton.textContent = "🎵";
        })
        .catch((err) => {
            console.log("Browser intercepted auto-play cascade loop. Triggering fallback watcher.");
            musicButton.classList.remove("playing");
            musicButton.textContent = "🔇";
        });
}

// Trigger 1: Fire loop immediately when parsing complete
window.addEventListener("DOMContentLoaded", () => {
    totalPagesIndicator.textContent = maxPagesCount;
    renderPageWorkspace();
    spawnAmbientParticles();
    executePlaySequence();
});

// Trigger 2: Invisible structural backdrop touch capture (Guarantees playback instantly)
document.addEventListener("click", function bypassAudioRestriction() {
    if (bgMusic.paused) {
        executePlaySequence();
    }
    document.removeEventListener("click", bypassAudioRestriction);
});

// Interactive Manual Toggle Switch Button
musicButton.addEventListener("click", (event) => {
    event.stopPropagation(); // Restricts button actions from breaking story focus
    if (bgMusic.paused) {
        bgMusic.play();
        musicButton.classList.add("playing");
        musicButton.textContent = "🎵";
    } else {
        bgMusic.pause();
        musicButton.classList.remove("playing");
        musicButton.textContent = "🔇";
    }
});

// =====================================================
// BOOK CONTROLLER & PAGE ROUTING
// =====================================================
function renderPageWorkspace() {
    pages.forEach(page => {
        page.classList.remove("active");
        if (parseInt(page.getAttribute("data-page")) === activePageIndex) {
            page.classList.add("active");
        }
    });

    // Handle UI visibility limits
    prevBtn.style.visibility = (activePageIndex === 1) ? "hidden" : "visible";
    nextBtn.style.visibility = (activePageIndex === maxPagesCount) ? "hidden" : "visible";
    currentPageIndicator.textContent = activePageIndex;

    // Trigger Typewriter string engine
    initializeTypewriter(activePageIndex);
}

function initializeTypewriter(pageNumber) {
    if (typewriterTimer) clearTimeout(typewriterTimer);

    const targetContainer = document.querySelector(`.page[data-page="${pageNumber}"] .typing-text`);
    if (!targetContainer) return;

    targetContainer.textContent = "";
    const coreString = storyTexts[pageNumber] || "";
    let characterPointer = 0;

    function runTypeSequence() {
        if (characterPointer < coreString.length) {
            targetContainer.textContent += coreString.charAt(characterPointer);
            characterPointer++;
            typewriterTimer = setTimeout(runTypeSequence, 25);
        }
    }
    runTypeSequence();
}

// Navigation Triggers
nextBtn.addEventListener("click", () => {
    if (activePageIndex < maxPagesCount) {
        activePageIndex++;
        renderPageWorkspace();
    }
});

prevBtn.addEventListener("click", () => {
    if (activePageIndex > 1) {
        activePageIndex--;
        renderPageWorkspace();
    }
});

// Gallery Redirect Hook
galleryBtn.addEventListener("click", () => {
    window.location.href = "gallery.html";
});

// =====================================================
// AMBIENT BACKGROUND PARTICLES GENERATOR
// =====================================================
function spawnAmbientParticles() {
    const totalParticlesCount = 20;
    for (let i = 0; i < totalParticlesCount; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        
        // Randomize floating specs
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.width = `${Math.random() * 6 + 4}px`;
        particle.style.height = particle.style.width;
        particle.style.animationDelay = `${Math.random() * 8}px`;
        particle.style.animationDuration = `${Math.random() * 6 + 6}s`;
        
        particleContainer.appendChild(particle);
    }
}
