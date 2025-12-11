const readline = require('readline');

const questions = [
    {
        question: "What is the capital of France?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "C"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["A. Earth", "B. Mars", "C. Jupiter", "D. Venus"],
        answer: "B"
    },
    {
        question: "What does HTML stand for?",
        options: ["A. Hyper Text Markup Language", "B. High Tech Machine Language", "C. Hyper Tool Multi Language", "D. Home Text Management Language"],
        answer: "A"
    },
    {
        question: "What year did JavaScript first appear?",
        options: ["A. 1995", "B. 1999", "C. 2005", "D. 1989"],
        answer: "A"
    }
];


let score = 0;
let currentQuestionIndex = 0;
const GAME_TIME_LIMIT_MS = 60000; 
let gameTimeout;


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function gameOver() {
    clearTimeout(gameTimeout); 

    console.log("\n--- Game Over! ---");
    console.log(`You ran out of time or completed the quiz!`);
    console.log(`Final Score: ${score} out of ${questions.length}`);

    const correctAnswersList = questions.map(q => `Q: ${q.question} -> Correct Answer: ${q.answer}`);
    console.log("\nReview of Answers:");
    correctAnswersList.forEach(answerInfo => console.log(answerInfo));

    rl.close();
}


function startGameTimer() {
    gameTimeout = setTimeout(() => {
        console.log("\n\n⏱ Time is up!");
        gameOver();
    }, GAME_TIME_LIMIT_MS);
    console.log(`\nYou have ${GAME_TIME_LIMIT_MS / 1000} seconds to complete the quiz.\n`);
}


function displayQuestion() {
    if (currentQuestionIndex >= questions.length) {
        gameOver();
        return;
    }

    const currentQ = questions[currentQuestionIndex];
    console.log(`\n--- Question ${currentQuestionIndex + 1}/${questions.length} ---`);
    console.log(currentQ.question);
    currentQ.options.forEach(option => console.log(option));
    console.log("---------------------------------");

    
    rl.question("Enter your answer (A, B, C, or D): ".trim().toUpperCase(), handleAnswer);
}


function handleAnswer(userAnswer) {
    const currentQ = questions[currentQuestionIndex];
    const normalizedAnswer = userAnswer.trim().toUpperCase();

    
    if (normalizedAnswer === currentQ.answer) {
        console.log("Correct!");
        score++;
    } else {
        console.log(`Incorrect! The correct answer was ${currentQ.answer}`);
    }

    
    currentQuestionIndex++;
    displayQuestion();
}


function startGame() {
    console.log("Welcome to the CLI Trivia Game!");
    startGameTimer();
    displayQuestion();
}

startGame();
