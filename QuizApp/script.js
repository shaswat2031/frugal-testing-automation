// Quiz Data
const quizData = {
    general: {
        easy: [
            { question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Lisbon"], answer: 2 },
            { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: 1 },
            { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: 1 },
            { question: "Who wrote 'Hamlet'?", options: ["Charles Dickens", "J.K. Rowling", "William Shakespeare", "Mark Twain"], answer: 2 },
            { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 }
        ],
        medium: [
            { question: "Which element has the chemical symbol 'O'?", options: ["Gold", "Oxygen", "Osmium", "Olive"], answer: 1 },
            { question: "In which year did the Titanic sink?", options: ["1912", "1905", "1915", "1920"], answer: 0 },
            { question: "What is the square root of 64?", options: ["6", "7", "8", "9"], answer: 2 },
            { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"], answer: 2 },
            { question: "What acts as the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Lysosome"], answer: 2 }
        ],
        hard: [
            { question: "What is the speed of light?", options: ["299,792 km/s", "150,000 km/s", "300,000 m/s", "1,000 km/s"], answer: 0 },
            { question: "Who developed the theory of relativity?", options: ["Newton", "Einstein", "Galileo", "Bohr"], answer: 1 },
            { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2 },
            { question: "Which year did World War II end?", options: ["1940", "1942", "1945", "1950"], answer: 2 },
            { question: "What is the chemical formula for table salt?", options: ["NaCl", "H2O", "CO2", "KCl"], answer: 0 }
        ]
    },

    science: {
        easy: [
            { question: "What gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: 1 },
            { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: 1 },
            { question: "Water boils at what degrees Celsius?", options: ["90", "100", "110", "120"], answer: 1 },
            { question: "The sun is a...?", options: ["Planet", "Star", "Comet", "Asteroid"], answer: 1 },
            { question: "What is H2O?", options: ["Salt", "Sugar", "Water", "Acid"], answer: 2 }
        ],
        medium: [
            { question: "What particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Atom"], answer: 2 },
            { question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Quartz"], answer: 2 },
            { question: "Who discovered Penicillin?", options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur", "Robert Koch"], answer: 1 },
            { question: "What planet has the most moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], answer: 1 },
            { question: "Which organ pumps blood?", options: ["Brain", "Lungs", "Heart", "Liver"], answer: 2 }
        ],
        hard: [
            { question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Argon", "Carbon Dioxide"], answer: 1 },
            { question: "What is the value of Pi to 2 decimals?", options: ["3.12", "3.14", "3.16", "3.18"], answer: 1 },
            { question: "What is the unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1 },
            { question: "Who proposed the heliocentric model?", options: ["Ptolemy", "Copernicus", "Kepler", "Brahe"], answer: 1 },
            { question: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], answer: 1 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first US President?", options: ["Lincoln", "Washington", "Jefferson", "Adams"], answer: 1 },
            { question: "In which country are the Pyramids?", options: ["Greece", "Egypt", "Mexico", "China"], answer: 1 },
            { question: "What ancient civilization built Machu Picchu?", options: ["Aztec", "Maya", "Inca", "Roman"], answer: 2 },
            { question: "Who was known as the Maid of Orleans?", options: ["Joan of Arc", "Cleopatra", "Elizabeth I", "Marie Antoinette"], answer: 0 },
            { question: "Which war was fought between the North and South in the US?", options: ["WWI", "Civil War", "Revolutionary War", "Vietnam War"], answer: 1 }
        ],
        medium: [
            { question: "When did the Berlin Wall fall?", options: ["1987", "1989", "1991", "1985"], answer: 1 },
            { question: "Who was the first man in space?", options: ["Armstrong", "Gagarin", "Aldrin", "Glenn"], answer: 1 },
            { question: "What year did the Titanic sink?", options: ["1910", "1912", "1914", "1908"], answer: 1 },
            { question: "Who was the British Prime Minister during WWII?", options: ["Chamberlain", "Churchill", "Attlee", "Eden"], answer: 1 },
            { question: "The Magna Carta was signed in which year?", options: ["1215", "1492", "1776", "1066"], answer: 0 }
        ],
        hard: [
            { question: "How long was the Hundred Years War?", options: ["100 years", "116 years", "99 years", "101 years"], answer: 1 },
            { question: "Who was the last Tsar of Russia?", options: ["Nicholas II", "Alexander II", "Peter the Great", "Ivan the Terrible"], answer: 0 },
            { question: "Battle of Waterloo happened in which year?", options: ["1805", "1812", "1815", "1820"], answer: 2 },
            { question: "Who discovered America in 1492?", options: ["Columbus", "Vespucci", "Magellan", "Cook"], answer: 0 },
            { question: "Which empire was ruled by Genghis Khan?", options: ["Ottoman", "Mongol", "Roman", "Persian"], answer: 1 }
        ]
    }
    // Add more categories if needed, relying on fallback for now
};

// Fallback questions to ensure quiz always runs
const fallbackQuestions = [
    { question: "Default Question 1?", options: ["A", "B", "C", "D"], answer: 0 },
    { question: "Default Question 2?", options: ["A", "B", "C", "D"], answer: 1 },
    { question: "Default Question 3?", options: ["A", "B", "C", "D"], answer: 2 },
    { question: "Default Question 4?", options: ["A", "B", "C", "D"], answer: 3 },
    { question: "Default Question 5?", options: ["A", "B", "C", "D"], answer: 0 }
];

// State Variables
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = []; // Array of objects: { questionIndex, answerIndex, timeTaken, correct }
let timerInterval;
let timeLeft = 15;
const QUESTION_TIME = 15; // Seconds per question
let selectedAnswer = null;

// DOM Elements
const landingPage = document.getElementById('landing-page');
const quizInterface = document.getElementById('quiz-interface');
const resultPage = document.getElementById('result-page');

const quizForm = document.getElementById('quiz-setup-form');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const timeLeftSpan = document.getElementById('time-left');
const currentQNumSpan = document.getElementById('current-question-num');
const totalQuestionsSpan = document.getElementById('total-questions');
const nextBtn = document.getElementById('next-btn');

// Start Quiz Handling
quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = document.getElementById('category').value;
    const difficulty = document.getElementById('difficulty').value;

    if (!category || !difficulty) {
        alert("Please select both category and difficulty!");
        return;
    }

    // Load questions based on selection
    if (quizData[category] && quizData[category][difficulty]) {
        currentQuestions = quizData[category][difficulty];
    } else {
        // Fallback for demo purposes if category not fully populated (e.g. History/Tech)
        // In a real app, I'd fill all. For now, using fallback or science/general.
        currentQuestions = quizData['general'][difficulty] || fallbackQuestions;
    }

    // Reset State
    currentQuestionIndex = 0;
    userAnswers = [];

    // Switch Screens
    landingPage.classList.remove('active');
    landingPage.classList.add('hidden');

    quizInterface.classList.remove('hidden');
    quizInterface.classList.add('active');

    loadQuestion();
});

// Load Question
function loadQuestion() {
    clearInterval(timerInterval);
    timeLeft = QUESTION_TIME;
    timeLeftSpan.innerText = timeLeft;
    selectedAnswer = null;
    nextBtn.disabled = true;

    const currentQ = currentQuestions[currentQuestionIndex];

    currentQNumSpan.innerText = currentQuestionIndex + 1;
    totalQuestionsSpan.innerText = currentQuestions.length;
    questionText.innerText = currentQ.question;

    optionsContainer.innerHTML = '';
    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });

    startTimer();
}

// Timer Logic
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftSpan.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Time ran out logic
            saveAnswer(-1); // -1 indicates no answer/timeout
            nextQuestion();
        }
    }, 1000);
}

// Select Option
function selectOption(index, btnElement) {
    // Determine visual selection
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');

    selectedAnswer = index;
    nextBtn.disabled = false;
}

// Next Question Handler
nextBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    saveAnswer(selectedAnswer);
    nextQuestion();
});

function saveAnswer(answerIndex) {
    const currentQ = currentQuestions[currentQuestionIndex];
    const isCorrect = answerIndex === currentQ.answer;
    const timeTaken = QUESTION_TIME - timeLeft;

    userAnswers.push({
        questionIndex: currentQuestionIndex,
        answerIndex: answerIndex,
        correctAnswerIndex: currentQ.answer,
        isCorrect: isCorrect,
        timeTaken: timeTaken
    });
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

// Finish Quiz & Show Results
function finishQuiz() {
    quizInterface.classList.remove('active');
    quizInterface.classList.add('hidden');

    resultPage.classList.remove('hidden');
    resultPage.classList.add('active');

    calculateAndShowResults();
}

function calculateAndShowResults() {
    let score = 0;
    let correctCount = 0;

    const breakdownList = document.getElementById('breakdown-list');
    breakdownList.innerHTML = '';

    const timePerQuestion = userAnswers.map(a => a.timeTaken);
    const correctnessData = [0, 0]; // [Correct, Incorrect]

    userAnswers.forEach((ans, index) => {
        const q = currentQuestions[ans.questionIndex];
        const li = document.createElement('li');

        if (ans.isCorrect) {
            score += 20; // 5 questions -> 20pts each = 100
            correctCount++;
            li.classList.add('correct');
            li.innerHTML = `Q${index + 1}: Correct (${ans.timeTaken}s)`;
        } else {
            li.classList.add('incorrect');
            const usedAns = ans.answerIndex === -1 ? "Timeout" : q.options[ans.answerIndex];
            li.innerHTML = `Q${index + 1}: Incorrect. Your ans: ${usedAns}. Correct: ${q.options[ans.correctAnswerIndex]} (${ans.timeTaken}s)`;
        }
        breakdownList.appendChild(li);
    });

    correctnessData[0] = correctCount;
    correctnessData[1] = userAnswers.length - correctCount;

    document.getElementById('final-score').innerText = score;
    document.getElementById('correct-count').innerText = correctCount;
    document.getElementById('incorrect-count').innerText = userAnswers.length - correctCount;

    // Render Charts
    renderCharts(correctnessData, timePerQuestion);
}

function renderCharts(correctnessData, timeData) {
    // Score Pie Chart
    const scoreCtx = document.getElementById('scoreChart').getContext('2d');
    new Chart(scoreCtx, {
        type: 'doughnut',
        data: {
            labels: ['Correct', 'Incorrect'],
            datasets: [{
                data: correctnessData,
                backgroundColor: ['#4cd964', '#ff3b30'],
            }]
        },
        options: {
            plugins: {
                title: { display: true, text: 'Performance' }
            }
        }
    });

    // Time Bar Chart
    const timeCtx = document.getElementById('timeChart').getContext('2d');
    new Chart(timeCtx, {
        type: 'bar',
        data: {
            labels: userAnswers.map((_, i) => `Q${i + 1}`),
            datasets: [{
                label: 'Time Spent (sec)',
                data: timeData,
                backgroundColor: '#2575fc'
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true, max: QUESTION_TIME }
            },
            plugins: {
                title: { display: true, text: 'Time per Question' }
            }
        }
    });
}
