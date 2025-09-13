let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newbtn=document.querySelector(".newbtn") 
let resetbutton=("#resetbtn");
let msgcont=document.querySelector(".msgcont")
let turn=true;
let arr=[["apple","banana"],["cat","mouse"]]
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
boxes.forEach((box) => {
    box.addEventListener("click",() => {
        console.log("box was clicked");
        if(turn){
            box.innerText="O";
            turn=false;
        }
        else{
        box.innerText="X";
        turn=true;
        }
        box.disabled=true;
        checkwinner();
    })
});
const showwinner =(winner) => {
    msg.innerText='Congratulations the winner is ${winner}';
    msgcont.classList.remove("hide");
}
const checkwinner=() => {
    for (let pattern of winpatterns){
    let pos1val=boxes[pattern[0]].innerText;
    let pos2val=boxes[pattern[1]].innerText;
    let pos3val=boxes[pattern[2]].innerText;
    if(pos1val !="" && pos2val !="" && pos3val !=""){
    if(pos1val===pos2val && pos2val===pos3val){
        console.log("Winner",pos1val);
        showwinner(pos1val);
    }
    }
}
}