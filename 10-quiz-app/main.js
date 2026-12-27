const questions = [
  {
    question:
      "Which method returns the first element that matches a CSS selector?",
    options: [
      "getElementById",
      "querySelector",
      "querySelectorAll",
      "getElementsByClassName",
    ],
    correct: 1,
  },
  {
    question:
      "Which property changes the text of an element safely (without parsing HTML)?",
    options: ["innerHTML", "outerHTML", "textContent", "innerElement"],
    correct: 2,
  },
  {
    question: "What does classList.toggle('active') do?",
    options: [
      "Always adds the class",
      "Always removes the class",
      "Adds the class if missing, removes it if present",
      "Checks if the class exists",
    ],
    correct: 2,
  },
  {
    question: "Which event fires when a user clicks an element?",
    options: ["press", "click", "tap", "select"],
    correct: 1,
  },
  {
    question: "In an event listener, what does e.target refer to?",
    options: [
      "The element the listener is attached to",
      "The document object",
      "The element that was actually clicked",
      "The parent of the clicked element",
    ],
    correct: 2,
  },
  {
    question: "What is event bubbling?",
    options: [
      "An event moving from a child up to its parents",
      "An event moving from the document down to the child",
      "An event that runs twice",
      "An event that never stops",
    ],
    correct: 0,
  },
  {
    question: "What does document.createElement('li') do?",
    options: [
      "Adds an li to the page immediately",
      "Creates an li in memory, not yet on the page",
      "Selects an existing li",
      "Deletes an li",
    ],
    correct: 1,
  },
  {
    question: "Which method stops a form from reloading the page on submit?",
    options: [
      "e.stopPropagation()",
      "e.preventDefault()",
      "e.stopForm()",
      "form.reset()",
    ],
    correct: 1,
  },
  {
    question: "What type of value does element.dataset.index always return?",
    options: ["Number", "Boolean", "String", "Object"],
    correct: 2,
  },
  {
    question:
      "Which method converts an object or array into a string for localStorage?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "Object.toString()",
      "String.convert()",
    ],
    correct: 1,
  },
];

const quizScreen = document.querySelector("#quiz-screen");
const optionsBox = document.querySelector("#options");
const questionText = document.querySelector("#question-text");
const scoreDisplay = document.querySelector("#score-display");
const nextBtn = document.querySelector("#next-btn");
const progressBar = document.querySelector("#progress-fill");
const questionNumber = document.querySelector("#question-number");
const resultScreen = document.querySelector("#result-screen");
const resetBtn = document.querySelector("#restart-btn");
let counter = 0;
let score = 0;

function renderQuestions() {
  for (let i = 0; i < questions[counter].options.length; i++) {
    let option = document.createElement("button");
    option.classList.add("option");
    option.textContent = questions[counter].options[i];
    optionsBox.append(option);
  }

  questionText.textContent = questions[counter].question;
  nextBtn.setAttribute("disabled", "");
  questionNumber.textContent = `Question ${counter + 1} of ${questions.length}`;
  nextBtn.textContent = counter === questions.length - 1 ? "Finish" : "Next";
}

function resetExam() {
  counter = 0;
  score = 0;
  optionsBox.innerHTML = "";
  scoreDisplay.textContent = `Score: ${score}`;
  quizScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  progressBar.style.width = 0 + "%";
}

function renderResults() {
  const percent = (score / questions.length) * 100;
  let message;
  if (percent >= 80) message = "Excellent work!";
  else if (percent >= 50) message = "Good, keep practicing.";
  else message = "Review the lessons and try again.";
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  resultScreen.querySelector("#final-score").textContent = score;
  resultScreen.querySelector("#result-message").textContent = message;
}
optionsBox.addEventListener("click", function (e) {
  if (!e.target.classList.contains("option")) return;

  let option = optionsBox.querySelectorAll(".option");
  for (let i = 0; i < option.length; i++) {
    option[i].setAttribute("disabled", "");
    if (e.target === option[i]) {
      if (i === questions[counter].correct) {
        option[i].classList.add("correct");
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
      } else {
        option[i].classList.add("wrong");
        option[questions[counter].correct].classList.add("correct");
      }
    }
  }

  progressBar.style.width = ((counter + 1) / questions.length) * 100 + "%";
  nextBtn.removeAttribute("disabled");
});

nextBtn.addEventListener("click", function (e) {
  counter++;
  if (counter < questions.length) {
    optionsBox.innerHTML = "";
    renderQuestions();
  } else {
    renderResults();
  }
});

resetBtn.addEventListener("click", function (e) {
  resetExam();
  renderQuestions();
});
renderQuestions();
