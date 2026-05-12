/// lets discuss about Async keywords 
// async function greet(){
//      abcabc.abc();
//     return "hello !";
// }

// async function greet(){
//     // throw "some random error";
//     throw "weak connection";
//     return "hello!";
// } 
// greet()
// .then((result)=>{
//     console.log("promise is resolved");
//     console.log("result was:",result);

// })
// .catch((error)=>{
//    console.log("promise was rejected with error :",error);
// });

// // another way of creating async functions using arrow functions
// let demo = async() =>{
//     return 5;
// };
// lets see about await keyword 
// we can only use the await keyword in asynchronus function 
// function getNum(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//             return num;
//         },1000);
//     });
// }

// async function demo(){
//     await getNum();  // jab tak humare await wale function promise resolve nahi hothee 
//     // tab tak baki wale functions execute nahi karte 
//     await getNum();
//     await getNum();
//     await getNum();
// }

// lets use this await keyword for the color changing activity 
// let h1 = document.querySelector("h1");
// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//          setTimeout(()=>{
//             let num = Math.floor(Math.random()*10)+1;
//             if(num>3){
//                 reject("promise rejected");
//             }
//             h1.style.color = color;
//             console.log("color changed to color:",color);
//             resolve("color changed");
//          },delay);
//     });
// }
// // handling rejections with await 
// async function demo(){
//     try{
//         await changeColor("red",1000);
//         await changeColor("green",1000);
//         await changeColor("blue",1000);
//         await changeColor("purple",1000);
//     }
//     catch(err){
//         console.log("error caught");
//         console.log(err);
//     }
    
//     let a = 5;
//     console.log(a);
//     console.log("new number =",a+3);

// }


// JSOn acessing data from json 
// let jsondata = '{"fact":"Cats must have fat in their diet because they cant produce it on their own.","length":76}';

// console.log(jsondata);
// validresponse = JSON.parse(jsondata);
// console.log(validresponse.fact);
// let student = {
//     name:"rnd",
//     age:20,
//     marks:9.6
// }; 
// JSON.stringify(student);
// console.log(student);

// our first api request
// let url = "https://catfact.ninja/fact";
// if api returns some headers that means the promise is resloved
// fetch(url) // this also returns a promise 
// .then((res)=>{
//     console.log(res);
//     // to convert data into readable form we need to do this 
//     console.log(res.json()); // this function returns a promise 
//     // the wanted data is present in the object returned by the object in the 
//     // form of key value pairs 

// })
// .catch((err)=>{
//     console.log("ERROR -",err);
// }); 
// by using promises we can do api calls
// fetch(url)
// .then((res)=>{
//     return res.json();
// })
// .then((data)=>{
//    console.log("data 1 = :",data.fact); // or u can use data too 
//    return fetch(url);
// })
// .then((res)=>{
//     return res.json();
// })
// .then((data2)=>{
//     console.log("data 2 is",data2.fact);
// })
// .catch((err)=>{
//     console.log("ERROR -",err);
// }); // these api calls are basically asynchronus in nature 
// // js wont wait until they resolve 
// console.log("IAM HAPPY ");

// using fetch with async/await 
// why we are using await for res.json() and fetch() because those two are 
// asynchronus functions and they returns promises 

//  async function getfacts(){
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);
//  }


//  erorr hanadling 
//  async function getfacts(){
//     try{
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);
//     let res1 = await fetch(url);
//     let data1 = await res1.json();
//     console.log(data1.fact);
//     }
//     catch(e){
//         console.log("ERROR -",e);
//     }
//     console.log("hello");
    
//  }

 // using axios 
 // with the help of axios u dont need to parse the data in the form of json 
 // like we did in fetch
 
// let btn = document.querySelector("button");
// btn.addEventListener("click",async ()=>{
//     let fact = await getfacts();
//     // console.log(fact);
//     let p = document.querySelector("#result");
//     p.innerText = fact;
// });

// let url = "https://catfact.ninja/fact";


// async function getfacts(){
//     try{
//        let res = await axios.get(url);
//        return res.data.fact; 
//     }
//     catch(e){
//         console.log("ERROR-",e);
//         return "No fact found ";
//     }
    
// }

// let url2 = "https://dog.ceo/api/breeds/image/random";
// let button = document.getElementById("btn");
// button.addEventListener("click",async ()=>{
//     let link = await getdogImg();
//     let img = document.getElementById("dog result");
//     img.setAttribute("src",link);
//     console.log(link);
// })

// async function getdogImg(){
//     try{
//       let res = await axios.get(url2);
//       return res.data.message;
//     }catch(e){
//         console.log("error -",e);
//         return "/";
//     }
    
// }

// passing headers within our axios req 
// const url = "https://icanhazdadjoke.com/";
// async function getJokes(){
//     try{
//         const config = { headers: { Accept:"application/json" } };
//         let res = await axios.get(url, config);
//         console.log(res.data);
//     }catch(err){
//         console.log(err);
//     }
// }

// activity using query strings 
let url = "http://universities.hipolabs.com/search?name="
let btn = document.querySelector("#search");
btn.addEventListener("click",async ()=>{
    let state = document.querySelector("input").value;
    console.log(country);
    let collArr = await getColleges(country);
    show(collArr);
});
function show(collArr){
    let list = document.querySelector(".list");
    list.innerText ="";
    for(col of collArr){
        console.log(col.name);
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}
async function getColleges(country){
    try{
      let res = await axios.get(url+country);
      return res.data;
    } catch(e){
        console.log("error is :",e);
        return[];
    } 
}