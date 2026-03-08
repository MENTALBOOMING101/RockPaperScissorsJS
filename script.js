
function getComputerChoice(){
    let num = Math.floor(Math.random()*3)+1;
    console.log("Number of COmputer: ",num);
    switch(num){
        case 1: return "Rock".toUpperCase();
        case 2: return "Paper".toUpperCase();
        case 3: return "Scissors".toUpperCase();
    }

    

}

function getHumanChoice(choice){
    console.log(choice.id);
    return choice.id.toUpperCase();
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

const RPS=document.querySelectorAll("button");
const score = document.querySelector(".score");
const Winner = document.querySelector(".Winner");
// const rock= document.querySelector("#rock");
// rock.addEventListener("click",getHumanChoice(rock));
let i =1
let human=""
let computer=""
score.textContent=`Human: ${humanScore} - Computer: ${computerScore}`;
RPS.forEach((button)=>{
    button.addEventListener("click",()=>{
        play(button)
    });
})



// human=getHumanChoice();
function play(button)
{  
    if((!(humanScore>=5 || computerScore>=5)))     
    {
        
        console.log("Round " + i++)
        human=getHumanChoice(button)
        computer=getComputerChoice();
        playRound(human,computer);
        console.log(humanScore)
        console.log(computerScore)

        
        score.textContent=`Human: ${humanScore} - Computer: ${computerScore}`;

        if(humanScore==5||computerScore==5)
        {
            if(humanScore>computerScore)
            {
                console.log("Human Wins!")
                Winner.textContent="Human Wins!"

            }
            else if(humanScore<computerScore)
            {
                console.log("Computer Wins!")
                Winner.textContent="Computer Wins!"
            }
        }
    }
}