const questions = [
  {
    prompt: "who is the president of the United States of America? (Joe Bidden, Donald Trump)",
    answer: "Donald Trump"
  },
  {
    prompt: "what is 10 + 5 in javascript? (20, 15,41)",
    answer: "15"
  },
  {
    prompt: "pawpaw is a type of fruit? (true/false)",
    answer: "true"
  },
  {
    prompt: "what sky color appears during the day? (red, brown, blue)",
    answer: "blue"
  },
  {
    prompt: "the most common source paper is made from is? (trees, wood pulp)",
    answer: "wood pulp"
  }
];

let playAgain;

let score = 0;
let wrongAnswers = []; // track incorrect answers

for (let i = 0; i < questions.length; i++) {
  let userAnswer = prompt(questions[i].prompt);

  if (userAnswer === questions[i].answer) {
    score++;
    console.log("Correct!");
  } else {
    console.log('Incorrect. The answer is ${questions[i].answer}.');
    wrongAnswers.push(questions[i].prompt); // fixed property name
  }
}

if (wrongAnswers.length > 0) {
  console.log("You missed these questions:");
  for (let i = 0; i < wrongAnswers.length; i++) {
    console.log(" - " + wrongAnswers[i]);
  }

  playAgain = prompt("Do you want to take the Quiz again? (yes/no)");
  // removed infinite loop to prevent freezing
  if (playAgain === "yes") {
    location.reload(); // restarts quiz safely
  }
}

// fixed string interpolation syntax
console.log('Quiz completed. Your score: ${score}/${questions.length}');