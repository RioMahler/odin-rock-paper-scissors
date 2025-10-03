let humanScore = 0;
let computerScore = 0;
let outcome = "That's odd!";
let rock = document.querySelector("#rock").addEventListener("click", playGame);
let paper = document
  .querySelector("#paper")
  .addEventListener("click", playGame);
let scissors = document
  .querySelector("#scissors")
  .addEventListener("click", playGame);
let score = document.querySelector("#score");
let message = document.querySelector("#message");

function getHumanChoice(input) {
  let answer = "Rock";

  if (input == "rock") {
    answer = "Rock";
  } else if (input == "paper") {
    answer = "Paper";
  } else {
    answer = "Scissors";
  }

  return answer;
}

function getComputerChoice() {
  let answer = "Rock";
  let number = Math.floor(Math.random() * 3);
  if (number == 0) {
    answer = "Rock";
  } else if (number == 1) {
    answer = "Paper";
  } else {
    answer = "Scissors";
  }

  return answer;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice == computerChoice) {
    outcome = "It's a draw!";
  } else if (
    (humanChoice == "Rock" && computerChoice == "Paper") ||
    (humanChoice == "Paper" && computerChoice == "Scissors") ||
    (humanChoice == "Scissors" && computerChoice == "Rock")
  ) {
    outcome = "You lost. " + computerChoice + " beats " + humanChoice + ".";

    ++computerScore;
  } else {
    outcome = "You won. " + humanChoice + " beats " + computerChoice + ".";
    ++humanScore;
  }

  return outcome;
}

function endGame() {
  if (humanScore > computerScore) {
    message.textContent = "You won the game!";
  } else if (computerScore > humanScore) {
    message.textContent = "You lost the game!";
  } else {
    return;
  }
  message.classList.toggle("end");
  humanScore = 0;
  computerScore = 0;
}

function playGame(e) {
  e = this.id;
  const humanSelection = getHumanChoice(e);
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);

  message.textContent = outcome;
  score.textContent = humanScore + " : " + computerScore;
  if (computerScore == 5 || humanScore == 5) {
    endGame();
  } else if (
    (computerScore == 0 || humanScore == 0) &&
    message.classList.contains("end")
  ) {
    message.classList.toggle("end");
  }
}
