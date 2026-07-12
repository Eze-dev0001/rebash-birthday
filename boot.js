/* =====================================================
   PROJECT : Birthday Package
   PAGE    : Boot Terminal Logic
   AUTHOR  : Samuel
===================================================== */

const overlay = document.getElementById("interaction-overlay");
const bootScreen = document.getElementById("boot-screen");
const terminalOutput = document.getElementById("terminal-output");
const loadingText = document.getElementById("loading-text");
const loadingPercent = document.getElementById("loading-percent");
const matrixBlocks = document.getElementById("matrix-blocks");
const continueButton = document.getElementById("continue-btn");

// Continuous Ambient Soundtrack initialization
const bgMusic = new Audio("assets/music/birthday.mp3");
bgMusic.loop = true;

const terminalMessages = [
    "Establishing handshake protocol with terminal node...\n",
    "Connecting core data pipelines to Remote Database... [OK]\n",
    "Searching local repository file arrays for user target matches...\n",
    ">> Target match pinpointed successfully.\n",
    "--------------------------------------------------\n",
    "  USER ACCOUNT RETRIEVED:\n",
    "  - FULL NAME : Rejoyce\n",
    "  - ACCREDITED ALIAS : REBASH\n",
    "  - SECTOR ACCESS KEY : BIRTHDAY_2026\n",
    "--------------------------------------------------\n",
    "Security Clearance: GRANTED ✓\n",
    "Decompressing gift elements. Unpacking asset libraries...\n"
];

let currentMessage = 0;
let currentCharacter = 0;

// Step 1: Handle User Interaction requirement for Browser Audio access
overlay.addEventListener("click", () => {
    overlay.style.display = "none";
    bootScreen.style.display = "flex";
    
    // Play audio loop confidently
    bgMusic.play().catch(err => console.log("Audio playback waiting for focus. Context cleared."));
    
    // Fire type sequence
    setTimeout(typeWriter, 400);
});

// Step 2: Render Typewriter output rows
function typeWriter() {
    if (currentMessage >= terminalMessages.length) {
        startLoading();
        return;
    }

    const message = terminalMessages[currentMessage];

    if (currentCharacter < message.length) {
        terminalOutput.textContent += message.charAt(currentCharacter);
        currentCharacter++;
        
        // Push scroll scope context dynamically
        document.getElementById("terminal-body").scrollTop = document.getElementById("terminal-body").scrollHeight;
        setTimeout(typeWriter, 25);
    } else {
        currentMessage++;
        currentCharacter = 0;
        setTimeout(typeWriter, 450);
    }
}

// Step 3: Segment block loader sequence
function startLoading() {
    let progress = 0;
    loadingText.textContent = "Task Status: Injecting package assets...";

    const timer = setInterval(() => {
        progress += 2; // Increments nicely up to 100
        loadingPercent.textContent = progress + "%";

        // Calculated block segment configurations (1 block = 10%)
        let activeBlocksCount = Math.floor(progress / 10);
        let structuralTotalSegments = 10;
        
        let filledBlocks = "█".repeat(activeBlocksCount);
        let emptyBlocks = "░".repeat(structuralTotalSegments - activeBlocksCount);
        
        // Output visual console string format
        matrixBlocks.textContent = `[${filledBlocks}${emptyBlocks}]`;

        // Dynamic terminal text feedback variations based on load stage
        if (progress === 30) loadingText.textContent = "Task Status: Mounting memories page arrays...";
        if (progress === 65) loadingText.textContent = "Task Status: Initializing particle confetti engines...";
        if (progress === 88) loadingText.textContent = "Task Status: Stabilizing audio background matrices...";

        if (progress >= 100) {
            clearInterval(timer);
            loadingText.textContent = "Task Status: Verification complete. Ready.";
            loadingText.style.color = "#00ff66";
            showContinueButton();
        }
    }, 80); // Speed configuration for loader track
}

// Step 4: Display access triggers
function showContinueButton() {
    continueButton.style.display = "block";
    continueButton.scrollIntoView({ behavior: 'smooth' });
}

// Page execution redirect hooks
function loadNextPage() {
    window.location.href = "book.html";
}

continueButton.addEventListener("click", loadNextPage);
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && continueButton.style.display === "block") {
        loadNextPage();
    }
});
