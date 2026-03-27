const express=require("express");

const app=express();

console.dir(app);

let port=3000;

app.listen(port,()=> {
    console.log(`app is litenning on port ${port}`);
});


// app.use((req,res) => {
//     //console.log(req);
//     console.log("new request made:");
//     //res.send("this is a basic server");
//     res.send("<h1>This is a basic server</h1>") ;
// }); 


////// we cann't use and get method together in app.use /////



app.get("/",(req,res) => {
    res.send("<h1>This is the home page</h1>");
});


// app.get("/apple",(req,res) => {
//     res.send("you contacted apple path.");
// });

// app.get("/orange",(req,res) => {
//     res.send("you contacted orange path.");
// });


// app.get("*",(req,res) => {
//     res.send("this path does not exist on this server");
// });


// app.post("/",(req,res) => {
//     res.send("you made a post request on home page");
// });



//////////////path parameters/////////////


// app.get("/:usename",(req,res) => {
//     console.log(req.params);
//     res.send("hello, i am root");
// });

// app.get("/:usename/:id",(req,res) => {
//     let {usename,id}=req.params;
//     res.send(`hello ${usename}, your id is ${id}`);
// });





/////Query String///////
app.get("/search",(req,res) => {
    console.log(req.query);
    res.send("you made a get request on search path");
});