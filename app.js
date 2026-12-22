let computerChoice;
let humanChoice;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  let randomNumber = Math.floor(Math.random() * 3);
  let computerAnswer = choices[randomNumber];

  return computerAnswer;
}

function getHumanChoice() {
  humanAnswer = prompt("rock, paper, or scissors?").toLowerCase();

  return humanAnswer;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice == computerChoice) {
    console.log("Tie!");
  } else if (
    (humanChoice == "rock" && computerChoice == "scissors") ||
    (humanChoice == "paper" && computerChoice == "rock") ||
    (humanChoice == "scissors" && computerChoice == "paper")
  ) {
    console.log(
      `You won! You chose ${humanChoice} and the computer chose ${computerChoice}`,
    );

    humanScore++;
  } else {
    console.log(
      `You lost! You chose ${humanChoice}, and the computer chose ${computerChoice}`,
    );

    computerScore++;
  }
  console.log(`Human Score: ${humanScore} \nComputer Score: ${computerScore}`);
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  for (let round = 0; round < 5; round++) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    playRound(humanChoice, computerChoice);
  }
  if (humanScore > computerScore) {
    console.log("You won!");
  } else if (humanScore < computerScore) {
    console.log("You lost!");
  } else {
    console.log("It was a tie!");
  }
}

playGame();
