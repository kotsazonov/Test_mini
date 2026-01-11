"use strict";

const startBtn = document.getElementById("startBtn");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const progressBar = document.getElementById("progressBar");

const questions = [
    {
        question: "Столица России?",
        answers: ["москва", "питер", "казань"],
        correct: "москва"
    },
    {
        question: "Сколько будет 2 + 2?",
        answers: ["3", "4", "5"],
        correct: "4"
    },
    {
        question: "JavaScript — это язык программирования?",
        answers: ["да", "нет"],
        correct: "да"
    }
];

let currentQuestion = 0;
let score = 0;

startBtn.addEventListener("click", startTest);

function startTest() {
    startBtn.style.display = "none";
    result.innerHTML = "";
    score = 0;
    currentQuestion = 0;
    updateProgress();
    showQuestion();
}

function showQuestion() {
    quiz.innerHTML = "";

    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    const q = questions[currentQuestion];

    const title = document.createElement("h3");
    title.textContent = q.question;
    quiz.appendChild(title);

    const answersDiv = document.createElement("div");
    answersDiv.className = "answers";

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.addEventListener("click", () => checkAnswer(btn, answer));
        answersDiv.appendChild(btn);
    });

    quiz.appendChild(answersDiv);
}

function checkAnswer(button, answer) {
    const correct = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answers button");

    buttons.forEach(btn => btn.disabled = true);

    if (answer === correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        buttons.forEach(btn => {
            if (btn.textContent === correct) {
                btn.classList.add("correct");
            }
        });
    }

    setTimeout(() => {
        currentQuestion++;
        updateProgress();
        showQuestion();
    }, 800);
}

function updateProgress() {
    const percent = (currentQuestion / questions.length) * 100;
    progressBar.style.width = percent + "%";
}

function showResult() {
    quiz.innerHTML = "";
    progressBar.style.width = "100%";

    let message =
        score === questions.length ? "Отлично!" :
        score >= 2 ? "Хорошо" :
        "Нужно повторить";

    result.innerHTML = `
        <p>Результат: <strong>${score} / ${questions.length}</strong></p>
        <p>${message}</p>
    `;

    startBtn.style.display = "block";
}
