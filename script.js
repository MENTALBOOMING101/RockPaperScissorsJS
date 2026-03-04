const humanScore=0;
const computerScore=0;

function getComputerChoice(){
    let num = Math.floor(Math.random()*3)+1;
    console.log("Number of COmputer: ",num);
    switch(num){
        case 1: return "Rock".toUpperCase();
        case 2: return "Paper".toUpperCase();
        case 3: return "Scissors".toUpperCase();
    }

    

}

function getHumanChoice(){
    let num = prompt("Rock, Paper, or Scissors").toUpperCase();

    console.log(num);
    return num;
}

function playRound(humanChoice,computerChoice){
    if(humanChoice==computerChoice){
        console.log("It's a draw! Both picked " + humanChoice)
    }
    else if(humanChoice=="ROCK" && computerChoice=="SCISSORS"){
        console.log("You win! " +humanChoice+" beats "+computerChoice);
    }
    else if(humanChoice=="PAPER" && computerChoice=="ROCK"){
        console.log("You win! " +humanChoice+" beats "+computerChoice);
    }
    else if(humanChoice=="SCISSORS" && computerChoice=="PAPER"){
        console.log("You win! " +humanChoice+" beats "+computerChoice);
    }
    else{
        console.log("You lose! " +computerChoice+" beats "+humanChoice);
    }
}

human=getHumanChoice();
computer=getComputerChoice();

playRound(human,computer)