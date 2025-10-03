let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset_btn");
let playerX = true;
let newGameBtn = document.querySelector("#new_btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
const winarr = [
    [0, 1, 2], 
    [0, 3, 6], 
    [0, 4, 8], 
    [1, 4, 7], 
    [2, 4, 6], 
    [2, 5, 8], 
    [3, 4, 5], 
    [6, 7, 8], 
];

const resetGame = () => {
    playerX = true;
    msgContainer.classList.add("hide");
    disableBtns();
    enableBtns();
};

boxes.forEach( (box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if (playerX) {
            box.innerText = "X";
            playerX = false;
        }
        else{
            box.innerText = "O";
            playerX = true;
        }
        box.disabled = true;
        checkWin();
    })
})

const disableBtns = () => {
    for (box of boxes){
        box.disabled = true;
    }
};
const enableBtns = () => {
    for (box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const checkWin = () => {
    for (winPat of winarr) {

        let pos1Val = boxes[winPat[0]].innerText;
        let pos2Val = boxes[winPat[1]].innerText;
        let pos3Val = boxes[winPat[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
                disableBtns();
            }
        }
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, the winner is ${winner}`;
    msgContainer.classList.remove("hide");
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);