let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset-btn");
let newGame_btn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerx playero

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 5, 8]
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};


boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if(turnO){  //playero
            box.innerText = "O";
            turnO = false;
        }else{ //playerx
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
})

const disabledBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};


const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

const checkWinner = () =>{
    for(let patterns of winPatterns){
        
        let posVal1 = boxes[patterns[0]].innerText; 
        let posVal2 = boxes[patterns[1]].innerText; 
        let posVal3 = boxes[patterns[2]].innerText;
        if(posVal1!="" && posVal2!= "" && posVal3!= ""){
            if(posVal1 === posVal2 && posVal2 === posVal3){
                showWinner(posVal1);
            }
        }
    }
};


newGame_btn.addEventListener("click",resetGame);
reset_btn.addEventListener("click",resetGame);