// let n = 5;

// for(let i =0;i<n;i++){
//     console.log("hello, ",i);
// }

// console.log("lets go deep more into nodejs");

// console.log(process.argv);
// let args = process.argv;
// for(let i =2;i<args.length;i++){
//     console.log("hello to",args[i]);
// }
// const somevalue =  require("./math");// here we used ./math beacuse math.js is in the same folder as script.js  
// // whatever ./math file is exporting we are importing those all using require
// console.log(somevalue);
// const  math = require("./math");
// console.log(math);
// console.log(math.sum(15,45)); 

/// requiring information from directory 
// const info = require("./fruits");
// console.log(info);

// import {sum,mul} from "./math.js";
// console.log(sum(5,90));
import {generate} from "random-words";
console.log(generate());