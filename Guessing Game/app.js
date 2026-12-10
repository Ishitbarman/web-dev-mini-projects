let resultBox = document.querySelector("#result");

// Show a message on the page (and in the console)
function show(message){
    resultBox.innerText = message;
    console.log(message);
}

function play(max){
    let select = Math.floor(Math.random()*max)+1;
    let attempts = 0;
    let hint = "";

    while(true){
        let guess = prompt(`${hint}Enter your guess (range 1-${max}), or type "quit":`);

        // Cancel button or "quit" ends the game
        if(guess === null || guess.trim().toLowerCase() == "quit"){
            show(`You quit the game. The number was ${select}.`);
            break;
        }

        let num = Number(guess);
        if(guess.trim() == "" || !Number.isInteger(num)){
            hint = "That's not a whole number. ";
            continue;
        }

        attempts++;

        if(num == select){
            show(`You guessed it right! The number was ${select}. Attempts: ${attempts}`);
            break;
        }

        // The hint is shown in the next prompt, so the player sees it
        hint = num < select ? `${num} is too small. ` : `${num} is too big. `;
        console.log(hint);
    }
}

let maxInput = prompt("Enter the maximum number :");
let max = parseInt(maxInput);

if(maxInput === null){
    show("Game cancelled.");
}else if(isNaN(max) || max < 1){
    show("Please enter a maximum number of 1 or more.");
}else{
    play(max);
}
