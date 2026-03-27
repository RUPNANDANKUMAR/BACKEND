const express=require("express");
const app=express();
//const path=require("path");    ////when views folder is in different location

const port = 8000;


app.use(express.static("public"));
//app.use(express.static(path.join(__dirname,"public")));  ////when public folder is in different location


app.set("view engine","ejs");
//app.set("views",path.join(__dirname,"/views"));    ////when views folder is in different location



app.get("/",(req,res) => {
    res.render("home.ejs");
});


app.get("/hello",(req,res) => {
    res.send("Hello World!");
});

app.listen(port,() => {
    console.log(`app is litening on port ${port}`);
});



app.get("/rolldice",(req,res) => {
    let randomNumber = Math.floor(Math.random()*6) + 1;
    res.render("rolldice.ejs",{rand: randomNumber});
});


// app.get("/ig/:username",(req,res) => {
//     let {username} = req.params;
//     //console.log(username);
//     res.render("instagram.ejs",{username});
// });



///loops
app.get("/ig/:username",(req,res) => {
    const followers = ["john_doe","jane_smith","cool_user","happy_camper","travel_guru"];
    let {username} =req.params;
    res.render("instagram.ejs",{username,followers});
});



/////facebook page with ejs
app.get("/igg/:username",(req,res) => {
    let {username} = req.params;
    const instadata = require("./data.json");
    const data = instadata[username];
    console.log(data);
    if(data){
        res.render("facebook.ejs",{data});
    } else {
        res.render("error.ejs");
    }
});


 