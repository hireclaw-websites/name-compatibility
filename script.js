/**
 * Name Compatibility Calculator
 * Calculates compatibility between two names with fun analysis
 */

// Love languages with descriptions
const loveLanguages = [
    { name: "Words of Affirmation", emoji: "💬", desc: "You both thrive on verbal expressions of love and appreciation." },
    { name: "Acts of Service", emoji: "🤝", desc: "Actions speak louder than words - you show love through helping each other." },
    { name: "Receiving Gifts", emoji: "🎁", desc: "Thoughtful presents and tokens of affection make your hearts flutter." },
    { name: "Quality Time", emoji: "⏰", desc: "Being together, fully present, is what matters most to you both." },
    { name: "Physical Touch", emoji: "🤗", desc: "Hugs, holding hands, and closeness keep your connection strong." }
];

// Name meanings (fun interpretations)
const nameMeanings = {
    'a': { meaning: "Leader", trait: "ambitious and determined" },
    'b': { meaning: "Nurturer", trait: "caring and supportive" },
    'c': { meaning: "Creative", trait: "artistic and imaginative" },
    'd': { meaning: "Grounded", trait: "reliable and practical" },
    'e': { meaning: "Free Spirit", trait: "adventurous and curious" },
    'f': { meaning: "Harmonizer", trait: "peaceful and diplomatic" },
    'g': { meaning: "Seeker", trait: "philosophical and wise" },
    'h': { meaning: "Home Maker", trait: "domestic and nurturing" },
    'i': { meaning: "Idealist", trait: "inspiring and visionary" },
    'j': { meaning: "Just", trait: "fair and honest" },
    'k': { meaning: "Knowledgeable", trait: "intelligent and analytical" },
    'l': { meaning: "Lover", trait: "romantic and affectionate" },
    'm': { meaning: "Magnetic", trait: "charismatic and attractive" },
    'n': { meaning: "Natural", trait: "authentic and genuine" },
    'o': { meaning: "Optimizer", trait: "positive and enthusiastic" },
    'p': { meaning: "Protector", trait: "loyal and defensive" },
    'q': { meaning: "Questioner", trait: "inquisitive and thorough" },
    'r': { meaning: "Radiant", trait: "bright and energetic" },
    's': { meaning: "Sage", trait: "wise and thoughtful" },
    't': { meaning: "Trailblazer", trait: "pioneering and bold" },
    'u': { meaning: "Understanding", trait: "empathetic and kind" },
    'v': { meaning: "Victor", trait: "successful and triumphant" },
    'w': { meaning: "Warmth", trait: "friendly and welcoming" },
    'x': { meaning: "X-Factor", trait: "unique and mysterious" },
    'y': { meaning: "Youthful", trait: "playful and fun-loving" },
    'z': { meaning: "Zealot", trait: "passionate and dedicated" }
};

// Celebrity couples for comparison
const celebrityCouples = [
    { names: "Beyoncé & Jay-Z", emoji: "👑", desc: "Power couple goals - you build empires together!" },
    { names: "Ryan Reynolds & Blake Lively", emoji: "😂", desc: "Best friends who roast each other with love!" },
    { names: "Barack & Michelle Obama", emoji: "🎓", desc: "Intellectual equals who inspire each other." },
    { names: "John Legend & Chrissy Teigen", emoji: "🎵", desc: "Musical romance with lots of laughter!" },
    { names: "Tom Hanks & Rita Wilson", emoji: "🎬", desc: "Hollywood's golden couple - timeless love!" },
    { names: "David & Victoria Beckham", emoji: "⚽", desc: "Posh and sporty - opposites attract!" },
    { names: "Ellen DeGeneres & Portia de Rossi", emoji: "🌈", desc: "True love and mutual admiration!" },
    { names: "Will Smith & Jada Pinkett", emoji: "🎭", desc: "Dynamic duo who keep it real!" },
    { names: "Prince Harry & Meghan Markle", emoji: "👑", desc: "Modern royalty rewriting the rules!" },
    { names: "Justin & Hailey Bieber", emoji: "💒", desc: "Young love that grew into forever!" }
];

// Score messages
const scoreMessages = {
    0: "Keep searching... 💔",
    20: "Maybe just friends? 🤔",
    40: "There's potential! 🌱",
    60: "Sparks are flying! ✨",
    80: "A match made in heaven! 💕",
    95: "Soulmates forever! 💖"
};

// DOM Elements
const name1Input = document.getElementById('name1');
const name2Input = document.getElementById('name2');
const calculateBtn = document.getElementById('calculateBtn');
const resultSection = document.getElementById('resultSection');
const scorePercent = document.getElementById('scorePercent');
const scoreProgress = document.getElementById('scoreProgress');
const scoreMessage = document.getElementById('scoreMessage');
const loveLanguageContent = document.getElementById('loveLanguageContent');
const nameMeaningContent = document.getElementById('nameMeaningContent');
const celebrityContent = document.getElementById('celebrityContent');
const shareBtn = document.getElementById('shareBtn');
const shareModal = document.getElementById('shareModal');
const shareText = document.getElementById('shareText');
const copyBtn = document.getElementById('copyBtn');
const closeBtn = document.querySelector('.close-btn');

// Calculate compatibility score
function calculateCompatibility(name1, name2) {
    const combined = (name1 + name2).toLowerCase().replace(/[^a-z]/g, '');
    let hash = 0;
    
    for (let i = 0; i < combined.length; i++) {
        hash = ((hash << 5) - hash) + combined.charCodeAt(i);
        hash = hash & hash;
    }
    
    // Generate a score between 40-99 for fun
    const score = Math.abs(hash % 60) + 40;
    return score;
}

// Get love language analysis
function getLoveLanguageAnalysis(name1, name2) {
    const combined = (name1 + name2).toLowerCase();
    const index1 = Math.abs(combined.charCodeAt(0) % loveLanguages.length);
    const index2 = Math.abs(combined.charCodeAt(combined.length - 1) % loveLanguages.length);
    
    const lang1 = loveLanguages[index1];
    const lang2 = loveLanguages[index2];
    
    return `
        <p><strong>${name1}'s Love Language:</strong> <span class="love-language-type">${lang1.emoji} ${lang1.name}</span></p>
        <p>${lang1.desc}</p>
        <p><strong>${name2}'s Love Language:</strong> <span class="love-language-type">${lang2.emoji} ${lang2.name}</span></span></p>
        <p>${lang2.desc}</p>
        <p style="margin-top: 15px; color: var(--deep-pink);"><strong>💡 Tip:</strong> Understanding each other's love language is key to a happy relationship!</p>
    `;
}

// Get name meaning analysis
function getNameMeaningAnalysis(name1, name2) {
    const first1 = name1.toLowerCase().charAt(0);
    const first2 = name2.toLowerCase().charAt(0);
    
    const meaning1 = nameMeanings[first1] || { meaning: "Unique", trait: "one-of-a-kind" };
    const meaning2 = nameMeanings[first2] || { meaning: "Special", trait: "extraordinary" };
    
    const combos = [
        "Together, you create a perfect balance of energy and calm.",
        "Your names suggest a partnership full of adventure and growth.",
        "You complement each other like yin and yang.",
        "Your combined energies create something truly magical!",
        "Together, you're unstoppable - a force to be reckoned with!"
    ];
    
    const comboIndex = (name1.length + name2.length) % combos.length;
    
    return `
        <p><strong>${name1}</strong> starts with <em>${first1.toUpperCase()}</em> - meaning "${meaning1.meaning}"</p>
        <p>You are ${meaning1.trait}.</p>
        <br>
        <p><strong>${name2}</strong> starts with <em>${first2.toUpperCase()}</em> - meaning "${meaning2.meaning}"</p>
        <p>You are ${meaning2.trait}.</p>
        <br>
        <p style="color: var(--deep-pink); font-weight: 600;">✨ ${combos[comboIndex]}</p>
    `;
}

// Get celebrity couple match
function getCelebrityMatch(name1, name2) {
    const combined = (name1 + name2).toLowerCase();
    let hash = 0;
    for (let i = 0; i < combined.length; i++) {
        hash = ((hash << 5) - hash) + combined.charCodeAt(i);
        hash = hash & hash;
    }
    
    const index = Math.abs(hash) % celebrityCouples.length;
    const couple = celebrityCouples[index];
    
    return `
        <p style="font-size: 1.2rem; margin-bottom: 10px;">${couple.emoji} <strong>${couple.names}</strong></p>
        <p>${couple.desc}</p>
        <p style="margin-top: 15px; font-style: italic; color: var(--rose);">Just like ${couple.names.split(' & ')[0]} and ${couple.names.split(' & ')[1]}, you two have something special!</p>
    `;
}

// Get score message
function getScoreMessage(score) {
    if (score < 20) return scoreMessages[0];
    if (score < 40) return scoreMessages[20];
    if (score < 60) return scoreMessages[40];
    if (score < 80) return scoreMessages[60];
    if (score < 95) return scoreMessages[80];
    return scoreMessages[95];
}

// Animate score counter
function animateScore(targetScore) {
    let current = 0;
    const duration = 2000;
    const increment = targetScore / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetScore) {
            current = targetScore;
            clearInterval(timer);
        }
        scorePercent.textContent = Math.floor(current);
    }, 16);
}

// Animate progress circle
function animateProgress(score) {
    const circumference = 2 * Math.PI * 45; // r=45
    const offset = circumference - (score / 100) * circumference;
    
    // Add gradient definition to SVG
    const svg = scoreProgress.closest('svg');
    if (!svg.querySelector('defs')) {
        svg.innerHTML = `
            <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#ff6b9d"/>
                    <stop offset="100%" style="stop-color:#ff006e"/>
                </linearGradient>
            </defs>
        ` + svg.innerHTML;
    }
    
    setTimeout(() => {
        scoreProgress.style.strokeDashoffset = offset;
    }, 100);
}

// Generate share text
function generateShareText(name1, name2, score) {
    const emoji = score >= 80 ? '💕' : score >= 60 ? '💗' : score >= 40 ? '💝' : '💔';
    return `💕 Name Compatibility Result 💕\n\n${name1} + ${name2} = ${score}% Compatible ${emoji}\n\n${getScoreMessage(score)}\n\nFind out your compatibility at: ${window.location.href}`;
}

// Event Listeners
calculateBtn.addEventListener('click', () => {
    const name1 = name1Input.value.trim();
    const name2 = name2Input.value.trim();
    
    if (!name1 || !name2) {
        alert('Please enter both names! 💕');
        return;
    }
    
    // Calculate score
    const score = calculateCompatibility(name1, name2);
    
    // Show result section
    resultSection.classList.remove('hidden');
    
    // Animate score
    animateScore(score);
    animateProgress(score);
    
    // Set message
    scoreMessage.textContent = getScoreMessage(score);
    
    // Set analyses
    loveLanguageContent.innerHTML = getLoveLanguageAnalysis(name1, name2);
    nameMeaningContent.innerHTML = getNameMeaningAnalysis(name1, name2);
    celebrityContent.innerHTML = getCelebrityMatch(name1, name2);
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Share button
shareBtn.addEventListener('click', () => {
    const name1 = name1Input.value.trim();
    const name2 = name2Input.value.trim();
    const score = scorePercent.textContent;
    
    shareText.textContent = generateShareText(name1, name2, score);
    shareModal.classList.remove('hidden');
});

// Close modal
closeBtn.addEventListener('click', () => {
    shareModal.classList.add('hidden');
});

shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
        shareModal.classList.add('hidden');
    }
});

// Copy to clipboard
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(shareText.textContent).then(() => {
        copyBtn.textContent = '✅ Copied!';
        setTimeout(() => {
            copyBtn.textContent = '📋 Copy to Clipboard';
        }, 2000);
    });
});

// Enter key support
name2Input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calculateBtn.click();
    }
});

// Add floating hearts periodically
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = ['💕', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 5)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.opacity = '0.6';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '0';
    heart.style.animation = `float ${Math.random() * 5 + 10}s linear`;
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// Create hearts every few seconds
setInterval(createFloatingHeart, 3000);

// Initialize
console.log('💕 Name Compatibility Calculator loaded!');