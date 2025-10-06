const quizQuestions = [
    { question: 'What sound does a lion make?', answers: ['Roar', 'Meow', 'Woof', 'Moo'], correct: 0 },
    { question: 'What color is the sky?', answers: ['Green', 'Blue', 'Red', 'Yellow'], correct: 1 },
    { question: 'How many legs does a dog have?', answers: ['2', '3', '4', '5'], correct: 2 },
    { question: 'What letter comes after A?', answers: ['C', 'D', 'B', 'E'], correct: 2 },
    { question: 'Which animal has a trunk?', answers: ['Lion', 'Elephant', 'Cat', 'Bird'], correct: 1 },
    { question: 'What is 2 + 2?', answers: ['3', '4', '5', '6'], correct: 1 }
];

const memoryEmojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

let currentQuestionIndex = 0;
let quizScore = 0;
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

document.addEventListener('DOMContentLoaded', () => {
    const gameBtns = document.querySelectorAll('.game-btn');
    const quizGame = document.getElementById('quizGame');
    const memoryGame = document.getElementById('memoryGame');

    gameBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            gameBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const game = btn.dataset.game;
            if (game === 'quiz') {
                quizGame.classList.add('active');
                memoryGame.classList.remove('active');
            } else {
                memoryGame.classList.add('active');
                quizGame.classList.remove('active');
            }
            playSound('click');
        });
    });

    initQuiz();
    initMemoryGame();

    document.getElementById('quizReset').addEventListener('click', () => {
        quizScore = 0;
        currentQuestionIndex = 0;
        document.getElementById('quizScore').textContent = quizScore;
        document.getElementById('quizFeedback').textContent = '';
        displayQuestion();
        playSound('click');
    });

    document.getElementById('memoryReset').addEventListener('click', () => {
        matchedPairs = 0;
        document.getElementById('memoryScore').textContent = matchedPairs;
        document.getElementById('memoryFeedback').textContent = '';
        initMemoryGame();
        playSound('click');
    });
});

function initQuiz() {
    displayQuestion();
}

function displayQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        currentQuestionIndex = 0;
    }

    const question = quizQuestions[currentQuestionIndex];
    document.getElementById('questionText').textContent = question.question;
    
    const answersGrid = document.getElementById('answersGrid');
    answersGrid.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => checkAnswer(index));
        answersGrid.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const feedback = document.getElementById('quizFeedback');
    const buttons = document.querySelectorAll('.answer-btn');
    
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        feedback.textContent = '🎉 Correct! Great job!';
        feedback.className = 'feedback success';
        quizScore++;
        document.getElementById('quizScore').textContent = quizScore;
        playSound('correct');
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[question.correct].classList.add('correct');
        feedback.textContent = '❌ Oops! Try again!';
        feedback.className = 'feedback error';
        playSound('wrong');
    }

    setTimeout(() => {
        currentQuestionIndex++;
        feedback.textContent = '';
        displayQuestion();
    }, 2000);
}

function initMemoryGame() {
    const memoryGrid = document.getElementById('memoryGrid');
    memoryGrid.innerHTML = '';
    flippedCards = [];
    
    const gameEmojis = [...memoryEmojis.slice(0, 6), ...memoryEmojis.slice(0, 6)];
    memoryCards = gameEmojis.sort(() => Math.random() - 0.5);

    memoryCards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.textContent = '?';
        card.addEventListener('click', () => flipCard(card));
        memoryGrid.appendChild(card);
    });
}

function flipCard(card) {
    if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }

    card.classList.add('flipped');
    card.textContent = card.dataset.emoji;
    flippedCards.push(card);
    playSound('hover');

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const feedback = document.getElementById('memoryFeedback');

    if (card1.dataset.emoji === card2.dataset.emoji) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        document.getElementById('memoryScore').textContent = matchedPairs;
        feedback.textContent = '🎉 Match found!';
        feedback.className = 'feedback success';
        playSound('correct');
        flippedCards = [];

        if (matchedPairs === 6) {
            setTimeout(() => {
                feedback.textContent = '🏆 You won! All pairs found!';
            }, 500);
        }
    } else {
        feedback.textContent = '❌ Not a match, try again!';
        feedback.className = 'feedback error';
        playSound('wrong');
        
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '?';
            card2.textContent = '?';
            flippedCards = [];
            feedback.textContent = '';
        }, 1000);
    }
}
