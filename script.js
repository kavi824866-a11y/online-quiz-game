const questions = [
    {
        question: "Which language is used for web styling?",
        answers: ["HTML", "CSS", "Python"],
        correct: "CSS"
    },
    {
        question: "Which language runs in the browser?",
        answers: ["JavaScript", "C", "Java"],
        correct: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Home Tool Markup Language"
        ],
        correct: "Hyper Text Markup Language"
    }
];

let current = 0;
let score = 0;

function showQuestion() {
    document.getElementById("question").textContent =
        questions[current].question;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    questions[current].answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer;

        btn.onclick = () => {
            if (answer === questions[current].correct) {
                score++;
            }

            document.getElementById("score").textContent =
                "Score: " + score;
        };

        answers.appendChild(btn);
    });
}

function nextQuestion() {
    current++;

    if (current < questions.length) {
        showQuestion();
    } else {
        document.getElementById("question").textContent =
            "Quiz Completed! Final Score: " + score;
        document.getElementById("answers").innerHTML = "";
    }
}

showQuestion();