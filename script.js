let rock = document.getElementById("rock") ;
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");
let playerChoice = document.getElementById("player-choice");
let computerChoice = document.getElementById("computer-choice");
let winner = document.getElementById("winner");
let playerScore = document.getElementById("player-score");
let computerScore = document.getElementById("computer-score");

let playerScoreValue = 0;
let computerScoreValue = 0;
function getComputerChoice() {
    let computerChoices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return computerChoices[randomIndex];
}
function playRound(pChoice, cChoice) {
    if (pChoice === cChoice) {
        return "DRAW";
    } else if (
            (pChoice === "rock" && cChoice === "scissors") ||
            (pChoice === "paper" && cChoice === "rock") ||
            (pChoice === "scissors" && cChoice === "paper")
            ) {
        playerScoreValue++
                return "PLAYER WINS";
    } else {
        computerScoreValue++
        return "COMPUTER WINS"; 
        
    }
}
rock.addEventListener("click", function() {
    let playerChoices = "rock"
playerChoice.innerText = playerChoices
let computerChoices = getComputerChoice()
computerChoice.innerText = computerChoices
winner.innerText = playRound(playerChoices, computerChoices)
playerScore.innerText = playerScoreValue
computerScore.innerText = computerScoreValue})
paper.addEventListener("click", function() {
    let playerChoices = "paper";
playerChoice.innerText = playerChoices
let computerChoices = getComputerChoice()
computerChoice.innerText = computerChoices
winner.innerText = playRound(playerChoices, computerChoices)
playerScore.innerText = playerScoreValue
computerScore.innerText = computerScoreValue})
scissors.addEventListener("click", function() {
    let playerChoices = "scissors";
    playerChoice.innerText = playerChoices
let computerChoices = getComputerChoice()
computerChoice.innerText = computerChoices
winner.innerText = playRound(playerChoices, computerChoices)
playerScore.innerText = playerScoreValue
computerScore.innerText = computerScoreValue
})   


    



