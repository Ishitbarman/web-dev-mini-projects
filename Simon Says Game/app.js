let gameseq = [];
let userseq = [];
let btns = ["red","green","yellow","purple"];

let started = false;
let level = 0;

let h3 = document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game has Started");
        started = true;
    
        levelUp();
    }
});

function flashBtn(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}

function userFlashBtn(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250)
}

function levelUp(){
    userseq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let rndIdx = Math.floor(Math.random()*4);
    let rndColor = btns[rndIdx];
    let rndBtn = document.querySelector(`.${rndColor}`);

    gameseq.push(rndColor);
    console.log(gameseq);

    flashBtn(rndBtn);
}

function checkAns(idx){
    if(userseq[idx] == gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        // Score = levels fully completed (the current level was failed)
        h3.innerHTML = `Game Over.Your score was <b>${level - 1}</b> <br>Press any key to start again`
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
    }
}

function btnPress(){
   // Ignore clicks until the game has started
   if(started == false){
       return;
   }

   let btn = this;
   userFlashBtn(btn);

   userColor = btn.getAttribute("id");
   userseq.push(userColor);

   checkAns(userseq.length - 1); 
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}