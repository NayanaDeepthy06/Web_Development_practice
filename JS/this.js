// "use strict";
// // this in global space
// console.log(this); // this is global object

// // this in function 
// function x(){
// // the value depends on strict and non strict mode
//     console.log(this);
// }

// // this is strict mode 
// // if the value of this keyword is null or not defined then this
// //keyword value will be automatically converted into global object 
// // only in non strict mode 

// // this value depends on how the funnctionis called 
// x(); // undefined 
// window.x(); // window 

// // this inside a object method
// let obj ={
//     a :5,
//     x : function(){
//         console.log(this);
//     } 
// }
// obj.x();
// // when u want to share methods u can use call,apply,bind
// let studentt1 = {
//     name :"cccc",
//     printName : function(){
//         console.log(this.name);
//     },
// };
// let student2 ={
//     name :"dddd",

// };
// studentt1.printName.call(student2);// using call here // function borrowing 
// /// lets see call aplply bind in js 
// let detail1={
//     firstname :"good",
//     secondname :"morning",


// };
// let detail2 ={
//     firstname :"good",
//     secondname :"night",
// };
// let printName = function(hometown,country){
//     console.log(this.firstname +" "+this.secondname+" "+"from "+ hometown +" "+country);
// }
// printName.call(detail1,"hyderabad","india");
// printName.call(detail2,"mumbai","india");

// arrow function with this 
let obj ={
    a:10,
    x :() =>{
        console.log(this);
    },
};
console.log(obj.x());

// this inside the nested function 
let obj2 ={
    a:20,
    x:function(){
      /// enclosing lexical context 
        const y = ()=>{
            console.log(this);// console.log(this);
        };
        y();    
    },
};
obj2.x();