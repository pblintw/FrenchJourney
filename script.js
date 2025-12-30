// Data for Lessons
const greetingsData = [
    { french: "Bonjour", chinese: "你好", english: "Hello", icon: "fa-sun" },
    { french: "Merci", chinese: "謝謝", english: "Thank you", icon: "fa-heart" },
    { french: "Au revoir", chinese: "再見", english: "Goodbye", icon: "fa-hand-spock" },
    { french: "S'il vous plaît", chinese: "請", english: "Please", icon: "fa-hand-holding-heart" },
    { french: "Miam", chinese: "好吃", english: "Yummy", icon: "fa-utensils" }
];

const numbersData = [
    { french: "Un", chinese: "一", english: "One", val: 1 },
    { french: "Deux", chinese: "二", english: "Two", val: 2 },
    { french: "Trois", chinese: "三", english: "Three", val: 3 },
    { french: "Quatre", chinese: "四", english: "Four", val: 4 },
    { french: "Cinq", chinese: "五", english: "Five", val: 5 },
    { french: "Six", chinese: "六", english: "Six", val: 6 },
    { french: "Sept", chinese: "七", english: "Seven", val: 7 },
    { french: "Huit", chinese: "八", english: "Eight", val: 8 },
    { french: "Neuf", chinese: "九", english: "Nine", val: 9 },
    { french: "Dix", chinese: "十", english: "Ten", val: 10 }
];

const colorsData = [
    { french: "Rouge", chinese: "紅色", english: "Red", icon: "fa-droplet", color: "#e74c3c" },
    { french: "Bleu", chinese: "藍色", english: "Blue", icon: "fa-water", color: "#3498db" },
    { french: "Jaune", chinese: "黃色", english: "Yellow", icon: "fa-sun", color: "#f1c40f" },
    { french: "Vert", chinese: "綠色", english: "Green", icon: "fa-leaf", color: "#2ecc71" },
    { french: "Noir", chinese: "黑色", english: "Black", icon: "fa-moon", color: "#2c3e50" },
    { french: "Blanc", chinese: "白色", english: "White", icon: "fa-snowflake", color: "#bdc3c7" }
];

const phrasesData = [
    { french: "Comment ça va?", chinese: "你好嗎？", english: "How are you?", icon: "fa-question" },
    { french: "Ça va bien", chinese: "我很好", english: "I am fine", icon: "fa-thumbs-up" },
    { french: "Je m'appelle...", chinese: "我的名字是...", english: "My name is...", icon: "fa-id-card" },
    { french: "Excusez-moi", chinese: "不好意思", english: "Excuse me", icon: "fa-hand-point-up" }
];

const quizQuestions = [
    {
        question: "「你好」的法文是？ (How do you say 'Hello'?)",
        options: ["Merci", "Bonjour", "Au revoir"],
        correct: 1 // Index of correct answer
    },
    {
        question: "數字「Trois」是多少？ (What number is 'Trois'?)",
        options: ["3 (三)", "13 (十三)", "30 (三十)"],
        correct: 0
    },
    {
        question: "「紅色」的法文是？ (What is 'Red' in French?)",
        options: ["Vert", "Rouge", "Bleu"],
        correct: 1
    },
    {
        question: "「Merci」是什麼意思？ (What does 'Merci' mean?)",
        options: ["對不起 (Sorry)", "請 (Please)", "謝謝 (Thank you)"],
        correct: 2
    }
];

// App State
let currentQuizIndex = 0;
let score = 0;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderLessons();
    setupQuizListeners();
    console.log("Voyage en Français (TC): Ready");
});

// Render Lesson Cards
function renderLessons() {
    renderGrid('greetings-grid', greetingsData, 'greeting');
    renderGrid('numbers-grid', numbersData, 'number');
    renderGrid('colors-grid', colorsData, 'color');
    renderGrid('phrases-grid', phrasesData, 'phrase');
}

function renderGrid(elementId, data, type) {
    const grid = document.getElementById(elementId);
    if (grid) {
        data.forEach(item => {
            grid.appendChild(createCard(item, type));
        });
    }
}

function createCard(item, type) {
    const card = document.createElement('div');
    card.className = 'flashcard';

    // Icon logic
    let iconHtml = '';
    let style = '';

    if (type === 'number') {
        iconHtml = `<div class="icon" style="font-weight:800; font-family: var(--font-heading)">${item.val}</div>`;
    } else if (type === 'color') {
        iconHtml = `<i class="fa-solid ${item.icon} icon" style="color: ${item.color}"></i>`;
        // style = `border-top: 5px solid ${item.color}`;
    } else {
        iconHtml = `<i class="fa-solid ${item.icon} icon"></i>`;
    }

    card.innerHTML = `
        ${iconHtml}
        <span class="french">${item.french}</span>
        <span class="chinese">${item.chinese}</span>
        <span class="english">${item.english}</span>
    `;

    // Add Click listener for Audio
    card.addEventListener('click', () => {
        speak(item.french);
        animateCard(card);
    });

    return card;
}

// Text to Speech
function speak(text) {
    // Check browser support
    if (!('speechSynthesis' in window)) {
        alert("抱歉，您的瀏覽器不支援發音功能！(Sorry, no TTS support)");
        return;
    }

    // Cancel any current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR'; // French language
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

function animateCard(card) {
    card.style.transform = "scale(0.95)";
    card.style.borderColor = "var(--primary)";
    setTimeout(() => {
        card.style.transform = "";
        card.style.borderColor = "";
    }, 150);
}

// Quiz Logic
function setupQuizListeners() {
    const startBtn = document.getElementById('start-quiz-btn');
    const restartBtn = document.getElementById('restart-quiz-btn');

    if (startBtn) startBtn.addEventListener('click', startQuiz);
    if (restartBtn) restartBtn.addEventListener('click', startQuiz);
}

function startQuiz() {
    currentQuizIndex = 0;
    score = 0;
    document.getElementById('start-quiz-btn').parentElement.classList.add('hidden'); // Hide start container
    document.getElementById('start-quiz-btn').classList.add('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('quiz-content').classList.remove('hidden');

    showQuestion();
}

function showQuestion() {
    const qData = quizQuestions[currentQuizIndex];
    const qText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedback = document.getElementById('feedback');

    qText.textContent = qData.question;
    optionsContainer.innerHTML = '';
    feedback.textContent = '';
    feedback.className = 'feedback-msg';

    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(selectedIndex, btnElement) {
    // Disable all buttons to prevent multiple clicks
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);

    const qData = quizQuestions[currentQuizIndex];
    const feedback = document.getElementById('feedback');

    if (selectedIndex === qData.correct) {
        btnElement.classList.add('correct'); // Green style
        feedback.textContent = "答對了！ Correct! (Bien joué!)";
        feedback.style.color = "green";
        score++;
        speak("Oui"); // Little feedback audio
    } else {
        btnElement.classList.add('wrong'); // Red style
        // Highlight correct one
        allBtns[qData.correct].classList.add('correct');
        feedback.textContent = "哎呀！正確答案是 (Correct answer): " + qData.options[qData.correct];
        feedback.style.color = "red";
    }

    // Next question delay
    setTimeout(() => {
        currentQuizIndex++;
        if (currentQuizIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 2500); // Slightly longer delay to read feedback
}

function showResults() {
    document.getElementById('quiz-content').classList.add('hidden');
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.classList.remove('hidden');

    const scoreText = document.getElementById('final-score');
    scoreText.textContent = `你答對了 ${score} / ${quizQuestions.length} 題！ (You got ${score}/${quizQuestions.length} correct!)`;

    if (score === quizQuestions.length) {
        speak("Félicitations!");
    }
}
