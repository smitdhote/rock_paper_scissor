let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
let resetBtn=document.querySelector("#reset-btn");
const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame=()=>{
    // console.log("game was deaw");
    msg.innerText="Game was Draw. play again/";
    msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
    // console.log("you win!");

    userScore++;
    userScorePara.innerText=userScore;
    msg.innerText=`you win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
    }
    else{
        // console.log("you lose");

        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`you lose.${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}

const playGame=(userChoice)=>{
    // console.log("user Choice =" ,userChoice);
// Generated computer choice
    const compChoice=genCompChoice();
    // console.log("comp Choice =" ,compChoice);

    if(userChoice===compChoice){
        //draw game
        drawGame();
    } else{
        let userWin=true;
        if(userChoice==="rock"){
            //scissors,paper
            userWin=compChoice==="paper"? false:true;
        }else if(userChoice==="paper"){
            //rock,scissors
            userWin=compChoice==="scissors"?false:true;
        }
        else{
          //paper,rock
          userWin=compChoice==="rock"? false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice)=>{
    // console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        // console.log("Choice was clicked",choiceId);
        playGame(userChoice);
    });
});

const resetGame = () => {
    userScore = 0;
    compScore = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#081b31";
};

resetBtn.addEventListener("click", resetGame);