// 1)-> key press game start 
let gameSeq =[];
let UserSeq =[];
let level = 0;
started = false;
let btns = ["yellow","red","purple","green"];
let h2 = document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started ==false){ // here we checked its level 0 or not to avoid printing multiple times of game started when user presses any key on keyboard 
        console.log("game started");
        let started = true;  

        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250   );
}

//2)-> random button flash + print level 1
function levelUp(){
    level++;
    h2.innerText =`Level ${level}`;
    // random button choose to flash 
     // how to flash random color ->>select random color  from the array of colours or btns 
     let randIdx = Math.floor(Math.random()*3);
     let randColor = btns[randIdx];
     let randBtn = document.querySelector(`.${randColor}`);
     console.log(randIdx);
     console.log(randColor);
     console.log(randBtn);
     btnFlash(randBtn);
}


function btnpress(){
    console.log("button is pressed");
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnpress);
}