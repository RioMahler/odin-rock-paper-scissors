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
  let outcome = "That's odd";
  if (humanChoice == computerChoice) {
    outcome = "It's a draw!";
  } else if (humanChoice == "Rock" && computerChoice == "Paper") {
    outcome = "You lost. " + computerChoice + " beats " + humanChoice + ".";
    ++computerScore;
  } else if (humanChoice == "Rock" && computerChoice == "Scissors") {
    outcome = "You won. " + humanChoice + " beats " + computerChoice + ".";
    ++humanScore;
  } else if (humanChoice == "Paper" && computerChoice == "Rock") {
    outcome = "You won. " + humanChoice + " beats " + computerChoice + ".";
    ++humanScore;
  } else if (humanChoice == "Paper" && computerChoice == "Scissors") {
    outcome = "You lost. " + computerChoice + " beats " + humanChoice + ".";
    ++computerScore;
  } else if (humanChoice == "Scissors" && computerChoice == "Rock") {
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
    console.log("You won!");
  } else if (computerScore > humanScore) {
    console.log("You lost!");
  } else {
    return;
  }
}

function playGame() {
  let score = humanScore + computerScore;

  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log(
      "Current score: User: " + humanScore + " Computer: " + computerScore
    );
  }
  endGame();
}

playGame();
