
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
        humanScore+=1;
    }
    else if(humanChoice=="PAPER" && computerChoice=="ROCK"){
        console.log("You win! " +humanChoice+" beats "+computerChoice);
        humanScore+=1;
    }
    else if(humanChoice=="SCISSORS" && computerChoice=="PAPER"){
        console.log("You win! " +humanChoice+" beats "+computerChoice);
        humanScore+=1;
    }
    else{
        console.log("You lose! " +computerChoice+" beats "+humanChoice);
        computerScore+=1;
    }
}

let humanScore=0;
let computerScore=0;


for(let i = 0 ; i<5 ;i++){
    console.log("Round " + i)
    human=getHumanChoice();
    computer=getComputerChoice();
    playRound(human,computer);
}
if(humanScore>computerScore){
    console.log("Human Wins!")
}
else if(humanScore<computerScore){
    console.log("Computer Wins!")
}
else{
    console.log("It's a Draw")
}