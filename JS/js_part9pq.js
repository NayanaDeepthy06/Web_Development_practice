//1) a paragrapgh with red text says iam Hey I'm red 
// let  para1  = document.createElement("p");
// para1.innerText  = "Hey I'm red";
// let body = document.querySelector("body");
// body.append(para1);
// para1.style.color = "red";

//2) h3 with blue text says im a blue h3
// let  h3  = document.createElement("p");
// h3.innerText  = "I'm a blue h3";
// let body = document.querySelector("body");
// body.append(h3);
// h3.style.color = "blue";

// a div with black border and pink background color with following elemnts inside of it 
// h1 that sya im inside a div 
// a p that says me too 

let div = document.createElement("div");
let h1 = document.createElement("h1");
div.append(h1);
h1.innerText = "I'm inside a div";
let para1 = document.createElement("div");
div.append(para1);
para1.innerText = "me too";
div.style.border = "2px solid black";
div.style.backgroundColor = "pink";
document.querySelector("body").append(div);
