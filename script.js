let questions = [
    {
        question: "What is my real name?",
        answers: ["Themngeihoi", "Themngaihoi", "Themneihoi", "Themneimoi"],
        correct: 1
    },
    {
        question: "What is my Date Of Birth?",
        answers: ["October 18", "October 16", "October 14", "October 15"],
        correct: 1
    },
    {
        question: "Who is my favorite character in OnePiece?",
        answers: ["Luffy", "Sanji", "Zoro", "Ace"],
        correct: 2
    },
    {
        question: "What do I enjoy the most?",
        answers: ["Reading", "Singing", "Eating", "Gaming"],
        correct: 2
    },
    {
        question: "Who is my delusional boyfriend/husband?",
        answers: ["Dokyeom", "Kang Dooshik", "Zhenya", "Zoro"],
        correct: 2
    },
    {
        question: "My type in men?",
        answers: ["Possessive", "Book nerd", "Someone like herself", "Rich man"],
        correct: 3
    },
    {
        question: "My signs?",
        answers: ["Aquarius", "Libra", "Leo", "Scorpio"],
        correct: 1
    },
    {
        question: "What's my favorite K-Pop group?",
        answers: ["BTS", "BlackPink", "StrayKids", "SEVENTEEN"],
        correct: 3
    },
    {
        question: "My favorite novel of all time?",
        answers: ["Scum Villain Self Saving System", "Heaven's Official Blessing", "Dumb Husky & his White Cat Shizun", "Codename Anastasia"],
        correct: 1
    },
    {
        question: "What's my favorite anime?",
        answers: ["Attack On Titans", "One Piece", "Gintama", "Death Note"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function startQuiz() {
    window.location.href = "quiz.html";
}

function loadQuestion() {

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {
        let btn = document.createElement("button");
        btn.innerText = answer;

        btn.onclick = function () {

            if (index === q.correct) {
                btn.classList.add("correct");
                score++;
            } else {
                btn.classList.add("wrong");
            }

            setTimeout(() => {
                nextQuestion();
            }, 800);
        };

        answersDiv.appendChild(btn);
    });
}

function nextQuestion() {

    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;
    selectedAnswer = null;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        localStorage.setItem("quizScore", score);
        window.location.href = "results.html";
    }
}

function showResults() {
    let finalScore = localStorage.getItem("quizScore");
    document.getElementById("score").innerText =
        "You got " + finalScore + " out of " + questions.length + " correct!"
}

function restartQuiz() {
    window.location.href = "index.html";
}

if (window.location.pathname.includes("quiz.html")) {
    window.onload = loadQuestion;
}

if (window.location.pathname.includes("results.html")) {
    window.onload = showResults;
}
