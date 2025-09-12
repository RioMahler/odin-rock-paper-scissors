function getHumanChoice() {
  let answer = prompt("Rock Paper Scissors");
  return answer;
}

function getComputerChoice() {
  return Math.floor(Math.random() * 3);
}

console.log(getHumanChoice());
console.log(getComputerChoice());
