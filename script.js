let humanScore = 0;
let computerScore = 0;

function getHumanChoice() {
  let answer = prompt("Rock Paper Scissors");
  answer =
    answer.charAt(0).toUpperCase() +
    answer.slice(1, answer.length).toLowerCase();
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
  if ((humanChoice = computerChoice)) {
    return "It's a draw";
  } else if (humanChoice == "Rock" && computerChoice == "Paper") {
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

console.log(getHumanChoice());
console.log(getComputerChoice());
