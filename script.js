// --- LDR Logic Setup ---
// 🎯 IMPORTANT: Replace this date with the actual start date of your relationship (Year, MonthIndex, Day)
// Example: June 10, 2023 --> new Date(2023, 5, 10); (Month is 0-indexed, so 5 is June)
const startDate = new Date(2023, 5, 10); 

// --- Core Elements ---
const heart = document.querySelector('.heart-pulse');
const clickMeText = document.querySelector('.click-me');
const cards = document.querySelectorAll('.card');
let currentCardIndex = 1; 
let clicked = false;

// --- Card Navigation Functions ---

function showCard(index) {
    // 1. Hide all cards
    cards.forEach((card) => {
        card.classList.remove('active');
    });

    // 2. Show the specific card
    const nextCard = document.getElementById(`card-${index}`);
    if (nextCard) {
        nextCard.classList.add('active');
        currentCardIndex = index;

        // LOGIC FOR CARD 2: CELEBRATION MESSAGE REVEAL
        if (index === 2) {
            const celebrationCaption = nextCard.querySelector('.celebration-caption');
            if (celebrationCaption) {
                // This removes the 'hidden' class, triggering the CSS fadeInScale animation
                celebrationCaption.classList.remove('hidden'); 
            }
        }
        
        // LOGIC FOR CARD 4: COUNTER START
        if (index === 4) { 
            calculateDays();
        }
    }
}

function goToNextCard() {
    // Total cards is 7
    if (currentCardIndex < 7) { 
        showCard(currentCardIndex + 1);
    }
}

// --- Heart Click Handler ---

function handleHeartClick() {
    if (!clicked) {
        clicked = true;
        
        // 1. Start the bounce and stop the perpetual animations on Card 1
        heart.classList.add('bouncing');
        document.querySelector('.heart-container').style.animation = 'none';
        document.querySelector('.hero-banner').style.animation = 'none';
        
        clickMeText.textContent = "Love Sent! Loading...";

        // 2. Wait for the bounce to finish, then go to the Celebration Card (Card 2)
        setTimeout(() => {
            showCard(2); 
        }, 1200); 
    }
}

// --- Poem Reveal Handler (On Card 3) ---
function handlePoemReveal() {
    const poemContent = document.querySelector('.poem-content');
    const revealPrompt = document.querySelector('.reveal-prompt');
    const revealButton = document.querySelector('.reveal-poem-btn');

    if (poemContent && revealButton && revealPrompt) {
        poemContent.classList.remove('hidden');
        revealPrompt.style.display = 'none';
        revealButton.style.display = 'none'; 
    }
}

// --- Counter Logic (On Card 4) ---

function calculateDays() {
    const today = new Date();
    const diffTime = today.getTime() - startDate.getTime(); 
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); 
    
    const counterElement = document.getElementById('days-counter');
    if (counterElement) {
        let count = 0;
        const speed = 15;

        const interval = setInterval(() => {
            counterElement.textContent = count;
            if (count >= diffDays) {
                clearInterval(interval);
                counterElement.textContent = diffDays; 
            }
            count++;
        }, speed);
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Start by showing the first card
    showCard(1); 

    // Run the days counter calculation immediately so it's ready for Card 4
    calculateDays();

    // Attach the click handler to the heart on the first card
    heart.addEventListener('click', handleHeartClick);

    // Attach handler for the Poem Reveal button (Card 3)
    const revealPoemBtn = document.querySelector('.reveal-poem-btn');
    if (revealPoemBtn) {
        revealPoemBtn.addEventListener('click', handlePoemReveal);
    }

    // Attach click handlers to all "Next" buttons
    document.querySelectorAll('.next-card-btn').forEach(button => {
        button.addEventListener('click', goToNextCard);
    });
});