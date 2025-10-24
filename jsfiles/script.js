const wordDisplay=document.querySelector(".word-display");
const keyboardDiv=document.querySelector(".keyboard");
const guessesText=document.querySelector(".guessesleft b");
const hangmanImage=document.querySelector(".hangmandiv img");
const gameModal=document.querySelector(".game-modal");
const playagainBtn=document.querySelector(".playagain");

let currentWord, correctLetters=[],wrongGuessCount=0;
const maxGuesses=6;

const resetGame=()=>{
    correctLetters=[];
    wrongGuessCount=0;
     hangmanImage.src=`images/hangman-${wrongGuessCount}.svg`;
     guessesText.innerText=`${wrongGuessCount} / ${maxGuesses}`;
     keyboardDiv.querySelectorAll("button").forEach(button => button.disabled=false);
    wordDisplay.innerHTML=currentWord.split("").map(()=> `<li class="letter"></li>`).join("");
    gameModal.classList.remove("show");
    
    
}

const getRandomWord = () =>{
    const {word,hint}=wordList[Math.floor(Math.random()*wordList.length)];
    currentWord=word;
    console.log(word);
    document.querySelector(".gamebox h4 b").innerText=hint;
    resetGame();
    wordDisplay.innerHTML=word.split("").map(()=> `<li class="letter"></li>`).join("");
}

const gameOver = (isVictory) => {
    setTimeout(()=>{
          const modalText=isVictory ? `You found the word:` : `The correct word was:`;
          gameModal.querySelector("img").src=`images/${isVictory ? `victory`: `lost`}.gif`;
          gameModal.querySelector("h4").innerText=`${isVictory ? `Congrats!!`: `Game Over!`}`;
          gameModal.querySelector("p").innerHTML=`${modalText} <b>${currentWord}</b>`;
          gameModal.classList.add("show");
    },300)
}

const initGame=(button, clickedLetter)=>{
      //checking clickedLetter is exist on the currentWord
      if(currentWord.includes(clickedLetter)){
       
        [...currentWord].forEach((letter,index)=>{
            if(letter===clickedLetter){
                correctLetters.push(letter);
                wordDisplay.querySelectorAll("li")[index].innerText=letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
                }
            });
        }
       else{
        //if clicked letter doesnot exist wrong counter increases and image updated 
        wrongGuessCount++;
        hangmanImage.src=`images/hangman-${wrongGuessCount}.svg`;
       }
       button.disabled=true;
       guessesText.innerText=`${wrongGuessCount} / ${maxGuesses}`;

       if(wrongGuessCount === maxGuesses) return gameOver(false);
       if(correctLetters.length === currentWord.length) return  gameOver(true);
   
}

//creating keyboard keys
for(let i=97; i<=122; i++){
    const button=document.createElement("button");
    button.innerText=String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener("click",e => initGame(e.target,String.fromCharCode(i)));
    
}
 
getRandomWord();
playagainBtn.addEventListener("click", getRandomWord);

