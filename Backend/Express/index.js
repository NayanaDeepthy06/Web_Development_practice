// const express = require("express");
// const app = express();// server side web application  // app is an object 
// console.dir(app);
// let port = 3000;//8080
// app.listen(3000,()=>{
//     console.log(`serever is listening on port ${port}`);    
// });// makes a webserver listens for incoming requests 
// // app.use((req,res)=>{
// //     // console.log(req);
// //     console.log(" request is recieved");
// //     // res.send("this is a basic response");
// //     // jsom format 
// //     // res.send({
// //     //     name:"apple",
// //     //     age:"2"
// //     // });
// //     // html format 
// //    let code = "<h1><Standard response </h1><ul><li> hello</li></ul>" ;// html format 
// //    console.log(code);
// // });

// //routers 
// app.get("/",(req,res)=>{
//     res.send("this is a home page");
// });
// app.get("/search",(req,res)=>{
//     res.send("this is a saerch page");
// });
// app.get("/gallery",(req,res)=>{
//     res.send("this is a gallery page");
// });
// app.get("*",(req,res)=>{
//     res.send("this is page does not exist");
// });


 // now coding again for clarity 
 const express = require("express");
 const app = express();
//  console.dir(app);
let port = 3000;
app.listen(port,()=>{
    console.log("app is listening on the port :",port);
})

app.use(port,(req,res)=>{
    console.log("request is recieved ");
})