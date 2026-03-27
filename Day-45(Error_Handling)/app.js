const express=require("express");
let port=3000;
const app=express();

const ExpressError = require("./ExpressError");

const checkToken = (req,res,next) => {
    let {token}=req.query;
    if(token === "giveaccess") {
        next();
    }
    throw new ExpressError(401,"ACCESS DENIED");
};

app.get("/api",checkToken,(req,res) => {
    res.send("data");
});

app.get("/",(req,res) => {
    res.send("Hi, I am root");
});

app.get("/admin",(req,res) => {
    throw new ExpressError(403,"Access is Forbidden.");
});


app.get("/random",(req,res) => {
    res.send("this is a random page");
});

app.get("/err",(req,res) => {
    abcd = abcd;
})


/// 03 . Default status & Message
app.use((err,req,res,next) => {
    let {status=500,message="Some Error Occured"} = err;
    res.status(status).send(message);
});


//// 04 . Activity
// app.get("/admin",(req,res) => {
//     throw new ExpressError(403,"Access is Forbidden.");
// });





app.use((req,res) => {
    res.status(404).send("page not found !");
})

app.listen(port,() => {
    console.log("server listening to port 8080");
});



