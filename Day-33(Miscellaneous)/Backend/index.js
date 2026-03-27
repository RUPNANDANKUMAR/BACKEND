const express=require("express");
const app=express();
let port = 3000;



app.listen(port,() => {
    console.log(`Server is running on port ${port}`);
});



// app.get("/register",(req,res) => {
//     res.send("standard GET response");
// });


// app.post("/register",(req,res) => {
//     res.send("standard POST response");
// });


app.get("/register",(req,res) => {
    let {user,password}=req.query;
    //res.send("standard GET response");
    res.send(`User name is ${user} and password is ${password}`);
});




app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.post("/register",(req,res) => {
    let {user,password} = req.body;
    res.send(`User name is ${user} and password is ${password}`);
});



