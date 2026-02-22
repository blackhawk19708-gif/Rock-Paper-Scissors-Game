/* 1. Write 3 varibles that hold the values of "Rock", "Paper". and "Scissors".
    2. Write a function that holds the basic game rules of the game and a randomly picked choice for Ai"
    3. write a function to handle each win combination or a tie.*/

humanScore = 0
computerScore  = 0
playGame = 5
const result = document.querySelector(".results")
const rockButton = document.querySelector("#rockBtn")
const paperButton = document.querySelector("#paperBtn")
const scissorsButton = document.querySelector("#scissorsBtn")


function getComputerChoice() {
    let computerChoice = " "
    
    rand = Math.floor(Math.random() * 3);

    if (rand == 0) {
        computerChoice = "Rock";
        return computerChoice
    } 
    else if (rand == 1) {
        computerChoice = "Paper";
        return computerChoice
    } 
    else {
        computerChoice = "Scissors";
        return computerChoice
    }

}

function playRound(humanChoice, computerChoice) {
    result.innerHTML = ""
    const p = document.createElement("P")
    p.textContent = ""
    winScore = 5

    if (humanChoice == "Rock" && computerChoice == "Scissors") {
        p.textContent = "You win! Rock beats Scissors."
        humanScore += 1
    } else if (humanChoice == "Scissors" && computerChoice == "Rock") {
        p.textContent = "Computer wins! Rock beats Scissors."
        computerScore += 1
    } else if (humanChoice == "Paper" && computerChoice == "Rock") {
        p.textContent = "You win! Paper beats Rock."
        humanScore += 1
    } else if (humanChoice == "Rock" && computerChoice == "Paper") {
        p.textContent = "Computer wins! Paper beats Rock."
        computerScore += 1
    } else if (humanChoice == "Scissors" && computerChoice == "Paper") {
        p.textContent = "You win! Scissors beats Paper."
        humanScore += 1
    } else if (humanChoice == "Paper" && computerChoice == "Scissors") {
        p.textContent = "Computer wins! Scissors beats Paper."
        computerScore += 1
    } else if (humanChoice == "Rock" && computerChoice == "Rock") {
        p.textContent = "Tie! Rock can't beat Rock"
    } else if (humanChoice == "Scissors" && computerChoice == "Scissors") {
        p.textContent = "Tie! Scissor can't beat Scissor"
    } else if (humanChoice == "Paper" && computerChoice == "Paper") {
        p.textContent = "Tie! Paper can't beat paper"
    }

    const score = document.createElement("P")
    score.textContent = `Score is User Score: ${humanScore} - Computer Score: ${computerScore}`
    result.appendChild(p)
    result.appendChild(score)
    const winner = document.createElement("h3")
    


    if (humanScore == winScore) {
        winner.textContent = "You Win!"
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore == winScore) {
        winner.textContent = "Computer Wins!"
        humanScore = 0;
        computerScore = 0;
    }
    result.appendChild(winner)
}

let humanSelection;
let computerSelection;

/*
while (true) {
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    playGame -= 1;
}
*/


rockButton.addEventListener("click", function() {
    computerSelection = getComputerChoice()
    playRound("Rock", computerSelection)
})

paperButton.addEventListener("click", function() {
    computerSelection = getComputerChoice()
    playRound("Paper", computerSelection)
})

scissorsButton.addEventListener("click", function() {
    computerSelection = getComputerChoice()
    playRound("Scissors", computerSelection)
})

