
const questions = [
  {
    category: "JavaScript Basics",
    question: "Which keyword is used to declare a variable that cannot be reassigned?",
    choices: ["var", "let", "const"],
    answer: "const"
  },
  {
    category: "Web Development",
    question: "What does HTML stand for?",
    choices: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "Hyperlink and Text Markup Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    category: "Frontend Frameworks",
    question: "Which library is commonly used for building user interfaces?",
    choices: ["Django", "Laravel", "React"],
    answer: "React"
  },
  {
    category: "Cybersecurity",
    question: "What does CTF stand for in cybersecurity?",
    choices: [
      "Capture The Flag",
      "Code The Framework",
      "Control The Flow"
    ],
    answer: "Capture The Flag"
  },
  {
    category: "APIs",
    question: "Which HTTP method is typically used to retrieve data from a server?",
    choices: ["POST", "PUT", "GET"],
    answer: "GET"
  }
];
 
 function getRandomQuestion(questions) {
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
}

function getRandomComputerChoice(choices) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResults(questionObj, computerChoice) {
  if (computerChoice === questionObj.answer) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${questionObj.answer}`;
  }
}
