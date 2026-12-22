let computerChoice;
let humanChoice;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  let randomNumber = Math.floor(Math.random() * 3);
  computerChoice = choices[randomNumber];

  return computerChoice;
}

function getHumanChoice() {
  humanChoice = prompt("rock, paper, or scissors?").toLowerCase();

  return humanChoice;
}

// checking values
getComputerChoice();
getHumanChoice();

console.log(computerChoice);
console.log(humanChoice);
