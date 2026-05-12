let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
btn.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = inp.value;
    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");
    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value ="";

});
// to make delete element work we need to do 
// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         let par = this.parentElement;
//         par.remove();

//     });
// }

/// to make delete button works even on new elements added (it works onnew elements also due to event bubbling)
// we need to use event delegation 
// event delegation is nothing but adding event listener to the parent element and then checking 
// if the target element is the one we wantto delete
ul.addEventListener("click",function(e){
    if(e.target.nodeName ==="BUTTON"){
        let listItem = e.target.parentElement;
        listItem.remove();
        console.log("deleted");
     }//else{
    //     console.log("dont delete the button");
    // }

});
