const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: 1
  },
  {
    question: "Who developed JavaScript?",
    options: ["Elon Musk", "Brendan Eich", "Bill Gates", "Mark Zuckerberg"],
    answer: 1
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "C++", "Java", "JavaScript"],
    answer: 3
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Management Language"
    ],
    answer: 0
  },
  {
    question: "Which company created React?",
    options: ["Google", "Microsoft", "Facebook", "Apple"],
    answer: 2
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: 0
  }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("resultBox");
const quizBox = document.getElementById("quizBox");
const scoreElement = document.getElementById("score");

function loadQuestion() {
  selectedOptionIndex = null;
  nextBtn.disabled = true;
  optionsElement.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.options.forEach((option, index) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = option;

    div.addEventListener("click", () => selectOption(div, index));

    optionsElement.appendChild(div);
  });
}

function selectOption(element, index) {
  const allOptions = document.querySelectorAll(".option");
  allOptions.forEach(opt => opt.classList.remove("selected"));

  element.classList.add("selected");
  selectedOptionIndex = index;
  nextBtn.disabled = false;
}

function nextQuestion() {
  if (selectedOptionIndex === null) return;

  if (selectedOptionIndex === questions[currentQuestionIndex].answer) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.classList.add("hide");
  resultBox.classList.remove("hide");
  scoreElement.textContent = score + " / " + questions.length;
}

function restart() {
  currentQuestionIndex = 0;
  score = 0;
  resultBox.classList.add("hide");
  quizBox.classList.remove("hide");
  loadQuestion();
}

// Start quiz
loadQuestion();
