function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  let randomNumber = Math.floor(Math.random() * 3);
  let computerChoice = choices[randomNumber];

  return computerChoice;
}
