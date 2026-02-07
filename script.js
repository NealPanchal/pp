// Gift Box Logic
function openGift() {
    const overlay = document.getElementById('gift-overlay');
    const mainContent = document.getElementById('main-content');

    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.classList.add('hidden');
        mainContent.classList.remove('hidden');
        // Slight delay to allow display:block to apply before transition
        setTimeout(() => {
            mainContent.classList.add('visible');
        }, 50);
    }, 1000);
}

// Rose Shower Animation
function createRose() {
    // Check if main content is visible before spawning roses to save resources (optional, but good practice)
    // For now, let's keep it running or start it after gift opening logic if preferred. 
    // Since request was "roses should be showering all time", we keep it running.

    const container = document.getElementById('rose-shower-container');
    if (!container) return; // Guard clause

    const rose = document.createElement('div');
    rose.classList.add('rose-petal');

    // ... logic ...

    // Randomize starting position
    rose.style.left = Math.random() * 100 + 'vw';

    // Randomize size
    const size = Math.random() * 20 + 30; // 30px to 50px
    rose.style.width = size + 'px';
    rose.style.height = size + 'px';

    // Randomize animation duration
    const duration = Math.random() * 3 + 4; // 4s to 7s
    rose.style.animationDuration = duration + 's';

    container.appendChild(rose);

    // Remove element after animation finishes
    setTimeout(() => {
        rose.remove();
    }, duration * 1000);
}

// Start the shower
setInterval(createRose, 300);

// Interaction Logic
const messages = [
    "Every day with you is like a beautiful garden. Happy Rose Day, my love! 🌹",
    "Just like a rose fills the air with fragrance, you fill my life with love. Happy Rose Day! ❤️",
    "A rose speaks of love silently, in a language known only to the heart. You are my rose! 💖"
];

function revealMessage(choice, event) {
    if (event) event.stopPropagation(); // Prevent global click from immediately closing it

    const display = document.getElementById('message-display');
    const messageText = document.getElementById('romantic-message');

    // Select message based on choice (1-based index)
    const message = messages[choice - 1];

    messageText.textContent = message;
    display.classList.remove('hidden');

    // Add a simple animation effect to the message box
    display.style.transform = "scale(0.8)";
    display.style.opacity = "0";

    setTimeout(() => {
        display.style.transform = "scale(1)";
        display.style.opacity = "1";
    }, 50);
}

function closeMessage(event) {
    if (event) event.stopPropagation();
    const display = document.getElementById('message-display');
    display.classList.add('hidden');
}

// Global click listener to dismiss message if clicked outside
document.addEventListener('click', function (event) {
    const display = document.getElementById('message-display');
    const rosesContainer = document.querySelector('.roses-container');

    if (!display.classList.contains('hidden') &&
        !display.contains(event.target) &&
        !rosesContainer.contains(event.target)) {
        closeMessage();
    }
});
