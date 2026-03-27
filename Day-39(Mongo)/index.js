const mongoose=require("mongoose");

//let url="https://localhost:8080/users";

//mongoose.connect("mongodb://127.0.0.1:27017/test");
 

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}


const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});


const User=mongoose.model("User",userSchema);
//const Employee=mongoose.model("Employee",userSchema);


// const user1=new User({
//     name:"Adam",
//     email:"adam@yahoo.in",
//     age:48,
// });

//user1.save();


// const user2=new User({
//     name:"Eve",
//     email:"eve@yahoo.in",
//     age:48,
// });

// user2
//     .save()
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });



////insert multiple
// User.insertMany([
//     {name:"Tony",email:"tony@gmail.com",age:50},
//     {name:"peter",email:"peter@gmail.com",age:55},
//     {name:"Bruce",email:"Bruce@gmail.com",age:59},
// ]).then((res) => {
//     console.log(res);
// });



//find in mongoose
// User.find({age:{$gt:48}}).then((res) => {
//     console.log(res)
//     //console.log(res[0].name);
// })
// .catch((err) => {
//     console.log(err);
// });



////for find one
// User.findOne({age:{$gt:48}}).then((res) => {
//     console.log(res)
//     //console.log(res[0].name);
// })
// .catch((err) => {
//     console.log(err);
// });




/////find by id
User.findById("69501db8e2198e7882f250dd")
.then((res) => {
    console.log(res)
    //console.log(res[0].name);
})
.catch((err) => {
    console.log(err);
});




//update in moongoose
// User.updateOne({name:"Bruce"},{age:60})
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });


////update many
// User.updateMany({age : {$gt:48}},{age:60})
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });



//////find and update
// User.findOneAndUpdate({name:"Bruce"},{age:35},{new:true})
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });


////find by id and update
// User.findByIdAndUpdate({_id:"69501db8e2198e7882f250dd"},{age:89},{new:true})
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });




////delete one
// User.deleteOne({name:"Bruce"})
// .then((res) => {
//   console.log(res);
// })
// .catch((err) => {
//   console.log(err);
// });


////delete many
// User.deleteMany({age:60})
// .then((res) => {
//   console.log(res);
// })
// .catch((err) => {
//   console.log(err);
// });



// User.findByIdAndDelete("69501db8e2198e7882f250db")
// .then((res) => {
//   console.log(res);
// })
// .catch((err) => {
//   console.log(err);
// });



