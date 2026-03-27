///node --version
////////npm init -y
///////npm i express
////npm i ejs
///npm i -g nodemon
///touch index.js


const express=require("express");
const app=express();
const { v4: uuid4 } = require("uuid");
const methodoverride=require("method-override");
app.use(methodoverride("_method"));


const port=3000;

app.listen(port,() => {
    console.log(`app listening on port ${port}`);
});


const path=require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


app.use(express.urlencoded({extended:true}));


app.get("/",(req,res) => {
    res.send("Hello World");
});


////posts

let posts = [
    {id:"a" ,title:"Post 1", content:"This is the content of post 1"},
    {id: "b" ,title:"Post 2", content:"This is the content of post 2"},
    {id: "c",title:"Post 3", content:"This is the content of post 3"}
];



//uuidv4();   ///=> '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
// let posts = [
//     {id: uuid4() ,title:"Post 1", content:"This is the content of post 1"},
//     {id: uuid4() ,title:"Post 2", content:"This is the content of post 2"},
//     {id: uuid4(),title:"Post 3", content:"This is the content of post 3"}
// ];


////create an api of posts request
app.get("/posts", (req,res) => {
    res.render("index.ejs",{posts});
});



////create new route
app.get("/posts/new",(req,res) => {
    res.render("new.ejs");
});

// app.post("/posts",(req,res) => {
//     //console.log(req.body);
//     let {title,content}=req.body;
//     posts.push({title,content});
//     res.send("post request working");
// });




/////redirect
app.post("/posts",(req,res) => {
    //console.log(req.body);
    let {title,content}=req.body;
    let id=uuid4();
    posts.push({title,content,id});
    res.redirect("/posts");
});




///show route
app.get("/posts/:id",(req,res) => {
    let {id} = req.params;
    //console.log(id);
    let post = posts.find((p) => id === p.id);
    //console.log(post)
    //res.send("request working");
    res.render("show.ejs",{post});
});




////patch
app.patch("/posts/:id",(req,res) => {
    let {id} = req.params;
    let newContent=req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content=newContent;
    console.log(post); 
    //res.send("patch request working");
    res.redirect("/posts");
});


app.get("/posts/:id/edit",(req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post,id});
})


app.delete("/posts/:id",(req,res) => {
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id);
    //res.send("delete success");
    res.redirect("/posts");
})

