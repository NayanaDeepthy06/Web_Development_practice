
// FOR EACH !!!!>>>>>>>
// let arr =[1,2,3,4,5];
// let print = function(ele){
//     console.log(ele);
// };
// arr.forEach(print);
//or
// arr.forEach(function(ele){
//     console.log(ele);
// })
// using arrow function 
// arr.forEach((ele)=>{
//     console.log(ele);
// });

// we can use for each for objects also 
// let arr = [{
//     name :"aaa",
//     marks:99,
// },{
//     name :"bbb",
//     marks:98,
// },{
//     name :"ccc",
//     marks:97.8,
// }];
// arr.forEach((student)=>{
//     console.log(student.name);
// })
// Map Function 
// let arr =[1,2,3,4,5];
// let root  = arr.map((ele)=>{
//     return Math.pow(ele,0.5);
// });
// console.log(root);
// let gpa = arr.map((student)=>{
//      return (student.marks)/10;// u can sometime obeserve floating point precision issues in js its a kind of minute error 
// });

//FILTER>>>>>>>
// let even = arr.filter((ele)=>{
//      return (ele%2===0);
// }
// );

// //EVERY!!!!....
// console.log([2,4,1,8].every((ele)=>(ele%2==0)));// returns if all elements satisfy the condition or not

// /// SOME!!!.........
// console.log([2,4,1,8].some((ele)=>(ele%2==0))); // returns true if any one element satisfies the condition

// Reduce Method 
// let keyValue = arr.reduce((res,ele)=>(res+ele));
// or
// let keyValue = arr.reduce((res,ele)=>{
//     return res-ele;
// });

// finding the maximum element in the array 
// let A =[4,8,7,5,6,9,11,5];
// // let n = A.length;
// // let max = A[0];
// // for(let i =1;i<=n;i++){
// //     if(A[i]>max){
// //         max = A[i];
// //     }
// // }
// // console.log("maximum element is "+max);
// // reduce method 
// let maxi =  A.reduce((max,ele)=>{
//     if(ele>max){
//         return ele;
//     }
//     else{
//         return max;
//     }
// });

// LET'S SOLVE SOME PRACTICE QUESTIONS 
//1)check if all numbers in our array are multiples of 10 or not 
// let arr =[10,20,60,54,42];
// let res = arr.every((ele)=>(ele%10) ===0);
// console.log(res);
// create a function to fuind the minimum elemnent in the array 
// function getMin(X){

// let mini = X.reduce((min,ele)=>{
//     if(ele<min){
//        return ele;
//     }
//      return min;
// },X[0]);
// return mini;
// }
// let X =[1,1,-4,6,2,-3];
// console.log(getMin(X)); 
// default parameters injs 
// function sum(a,b=3){
//     return a+b;
// }
// console.log(sum());
// function sum2(a=4,b){
//     return a+b;
// }
// console.log(sum2(1,3));//4
// console.log(sum2(1));//Nan

// spread operator
// let arr = [1,2,3,4,5];
// console.log(Math.min(...arr));
// arr.push(-8);
// console.log(Math.min(...arr));
// console.log(..."apnacollege");
// let char = [..."hello "];
// console.log(char);
// //
// let even =[2,4,6,8];
// let odd =[1,3,5,7];
// let n = [...even,...odd];
// console.log(n);

/// spread opearator using object literals 
// let obj1 = {
//     email : "myfavman@gmail.com",
//     passcode : 569495,

// };
// const dataCopy ={...obj1,id1:45,std : "btech"};// in this we can spread  arrays ,strings too
// let arr = [1,2,3,4,5];
// let obj2 ={...arr};
// let obj3 ={..."mycollege"};

//rest operator in js 
// function sum(...args){// args
//     for(let i=0;i<args.length;i++){
//        console.log("you gave us :",args[i]);
//     }
// }
// sum(1,5,8,7,4,2);// we are collecting all the elements using ... operattorand and by looping  and storing in singele array

// function min(a,b,c,d){
//     console.log(arguments);
// }

// function min(msg, ...args){
//     console.log(msg);
//     return args.reduce((min,ele)=>{
//         if(ele<min){
//             return ele;
//         }
//         else {
//             return min;
//         }
//     });
// }
// min("hello",12,11,-4,5,26);
// min(10,5,665,8,1,2);
// // destructuring in js 
// let names =["vbaa","bbb","ccc","ddd"];
// // let winner = names[0];
// // let firstRunnerUp = names[1];
// // let secondRunnerUp = names[2];
// let [winner,firstRunnerUp,secondRunnerUp] = names;
// console.log(secondRunnerUp); // destructuring 
// destructuring in objects 
const stu = {
    name :"nd",
    age : 19,
    marks :98,
    passcode : "abcd",
}
// let username  = stu.name;
// let password =  stu.passcode;
// let {username,password} = stu;
// here u want to store name value but u want assign that value in another variable how can u do that ??
let {name:username,passwrord,city="Hyderabad"}= stu;// our assigned value in object has higher preference than default value  