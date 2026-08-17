const questions = [
    {
        question: "Which language is used to create the structure of a webpage?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style a webpage?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "CSS"
    },
    {
        question: "Which language is used to add interactivity?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript"
    }
];

let currentQuestion = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");

function loadQuestion() {

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    optionsElement.innerHTML = "";

    question.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.onclick = function() {

            if (option === question.answer) {

                button.style.backgroundColor = "#90EE90";

                alert("Correct Answer! ✅");

            } else {

                button.style.backgroundColor = "#FFB6B6";

                alert("Wrong Answer! ❌");
            }
        };

        optionsElement.appendChild(button);
    });
}

nextButton.onclick = function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        questionElement.textContent = "🎉 Quiz Completed!";

        optionsElement.innerHTML = "";

        nextButton.style.display = "none";
    }
};

loadQuestion();