const questions = [
  {
    question: "Gender of Shadab?",
    options: [
      { option: "Gay", answer: "Correct" },
      { option: "Chakka", answer: "Incorrect" },
      { option: "Trans", answer: "Incorrect" },
      { option: "Gaymer", answer: "Incorrect" },
    ],
  },
  {
    question: "API full form?",
    options: [
      { option: "API", answer: "Incorrect" },
      { option: "Application Programming Interface", answer: "Correct" },
      { option: "Application Programming Interaction", answer: "Incorrect" },
      { option: "None of the above", answer: "Incorrect" },
    ],
  },
  {
    question: "Who won the 2023 Formula 1 World Championship?",
    options: [
      { option: "George Russell", answer: "Incorrect" },
      { option: "Charles Leclerc", answer: "Incorrect" },
      { option: "Lewis Hamilton", answer: "Incorrect" },
      { option: "Max Verstappen", answer: "Correct" },
    ],
  },
  {
    question:
      "Who holds the record for the most Formula 1 World Championships?",
    options: [
      { option: "Michael Schumacher", answer: "Incorrect" },
      { option: "Lewis Hamilton", answer: "Correct" },
      { option: "Sebastian Vettel", answer: "Incorrect" },
      { option: "Juan Manuel Fangio", answer: "Incorrect" },
    ],
  },
];

const nextBtn = document.querySelector("#next-btn");
const question = document.querySelector("h2");
const optionsContainer = document.querySelector(".ans-btn");

let questionIndex = 0;
let score = 0;

function showQuestion() {
  const current = questions[questionIndex];

  question.innerHTML = current.question;

  optionsContainer.innerHTML = "";

  current.options.forEach((opt) => {
    const button = document.createElement("button");
    button.classList.add("btn");
    button.textContent = opt.option;
    optionsContainer.appendChild(button);

    const allButtons = optionsContainer.querySelectorAll(".btn");

    button.addEventListener("click", () => {
      allButtons.forEach((b) => (b.disabled = true));

      if (opt.answer === "Correct") {
        button.style.background = "green";
        score++;
      } else {
        button.style.background = "red";

        allButtons.forEach((b) => {
          if (
            questions[questionIndex].options.find(
              (o) => o.option === b.textContent && o.answer === "Correct"
            )
          ) {
            b.style.background = "green";
          }
        });
      }
      nextBtn.style.display = "block";
    });
  });
}

showQuestion();

nextBtn.addEventListener("click", () => {
  questionIndex++;

  if (questionIndex < questions.length) {
    showQuestion();
    nextBtn.style.display = "none";
  } else {
    question.textContent = `Quiz Finished 🎉`;
    optionsContainer.innerHTML = `<h3>You scored ${score} out of ${questions.length}!</h3>`;
    nextBtn.style.display = "none";
  }
});
