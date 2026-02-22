/* 1. Write 3 varibles that hold the values of "Rock", "Paper". and "Scissors".
    2. Write a function that holds the basic game rules of the game and a randomly picked choice for Ai"
    3. write a function to handle each win combination or a tie.*/

humanScore = 0
computerScore  = 0
playGame = 5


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

function getHumanChoice() {
  
    while (true) {

        userChoice = prompt("Please choose Rock, Paper, or Scissors: ")

        if (userChoice == "Rock") {
            alert("User has picked Rock.")
            return userChoice
        } else if (userChoice == "Paper") {
            alert("User has picked Paper.")
            return userChoice
        } else if (userChoice == "Scissors") {
            alert("User has picked Scissors.")
            return userChoice
        } else {
            alert("Invalid Choice")     
        }
    }
}

function playRound(humanChoice, computerChoice) {

    alert(`Computer picks ${computerChoice}`)

    if (humanChoice == "Rock" && computerChoice == "Scissors") {
        alert("You Win!")
        humanScore += 1
    } else if (humanChoice == "Scissors" && computerChoice == "Rock") {
        alert("Computer Wins!")
        computerScore += 1
    } else if (humanChoice == "Paper" && computerChoice == "Rock") {
        alert("You Win!")
        humanScore += 1
    } else if (humanChoice == "Rock" && computerChoice == "Paper") {
        alert("Computer Wins!")
        computerScore += 1
    } else if (humanChoice == "Scissors" && computerChoice == "Paper") {
        alert("You Win!")
        humanScore += 1
    } else if (humanChoice == "Paper" && computerChoice == "Scissors") {
        alert("Computer Wins!")
        computerScore += 1
    } else if (humanChoice == "Rock" && computerChoice == "Rock") {
        alert("Tie!")
    } else if (humanChoice == "Scissors" && computerChoice == "Scissors") {
        alert("Tie!")
    } else if (humanChoice == "Paper" && computerChoice == "Paper") {
        alert("Tie!")
    }

    alert(`Score is User Score: ${humanScore} - Computer Score: ${computerScore}`)
}

let humanSelection;
let computerSelection;

while (playGame > 0) {
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    playGame -= 1;
}