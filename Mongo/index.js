const mongoose =  require("mongoose");// imported mongoose
// mongoose.connect("mongodb://127.0.0.1:27017/test");// connected to db
main()
.then(() =>{
    console.log("connection sucessfull");
})
.catch((err)=>console.log(err));

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}
// creation of schema 
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age : Number,
});// here a collection structurte  is created 
// now within this collection we need to construct documents 
// creation of model 
const User = mongoose.model("User",userSchema);// here a User named model or collection is created and collection name is users 
// const Employee = mongoose.model("Employee",userSchema);// here employees named collection is created by default by mongo db
const user1 = new User({
    name:"alexa",
    email:"alexa@gmail.com",
    age:21,
});// created in memory 
// user1.save()// saved to the database // save is also aysnc function 
// const user2 =  new User({
//     name:"chikorita",
//     age:15,
//     email:"chikooo@gamil.com",
// });
// user2
// .save().then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// inserting many users 
// User.insertMany([
//     {name:"tony",email:"tonystark@gamil.com",age:45},
//     {name:"sophie",email:"sophiee@mail.in",age:22},
//     {name:"cilica",email:"cilica@gmail.com",age:19},
// ]).then((data)=>{
//     console.log(data);
// });

// find 
// User.find({age:{$gt:30}}).then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
// });
// findOne
// User.findOne({age:{$gt:18}}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });
//find By id 
// User.findById("695eb10fe74263c7e918fce1")
// .then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

// update 
// User.updateOne({name:"tony"},{age:48}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });
// update many 
// User.updateMany({age:{$gt:21}},{age:50}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });
// find and update 
// User.findOneAndUpdate({name:"chikorita"},{age:32},{new:true}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });
// findByIdAndUpdate
// User.findByIdAndUpdate("695eb10fe74263c7e918fce2",{age:32},{new:true}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });
// delete 
// User.deleteOne({name:"tony"}).then((res=>{
//     console.log(res);
// }));
// User.deleteMany({age:21}).then((res)=>{
//     console.log(res);
// });
// findById and delete 
// User.findByIdAndDelete("695eb10fe74263c7e918fce1").then((res)=>{
//     console.log(res);
// });
User.findOneAndDelete({name:"cilica"}).then((res)=>{
    console.log(res);
});