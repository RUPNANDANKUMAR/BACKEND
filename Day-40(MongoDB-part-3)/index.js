const express=require("express");
const app=express();



const mongoose=require("mongoose");

const Chat=require("./models/chat.js");
app.use(express.urlencoded({ extended: true })); ////for parsing application/x-www-form-urlencoded

const methodOverride = require("method-override");
app.use(methodOverride("_method"));

const ExpressError=require("./ExpressError");


const path=require("path");
const { receiveMessageOnPort } = require("worker_threads");
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));

let port=3000;




app.listen(port,() => {
    console.log(`Server is running on port ${port}`);
});


main().then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}



app.get("/",(req,res) => {
    res.send("Hello World!");
});


let chat=new Chat({
    from : "Alice",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
});
chat.save().then((res) => console.log(res))
.catch(err => console.log(err));



////Index Route to display all chats
app.get("/chats",async(req,res) => {
    let chats =await Chat.find();
    //console.log(chats);
    res.render("index.ejs",{chats});
});


//.New Chat Route to create a new chat
app.get("/chats/new",(req,res) => {
    //throw new ExpressError(404,"page not Found");
    res.render("new.ejs");
});

///create Route to create a chat in DB
app.post("/chats",async (req,res) => {
    try {
        let {from, to, msg}=req.body;
        let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        received_at: new Date()
        });
        await newChat.save();
        res.redirect("/chats");
    }catch(err) {
        next(err);
    }
});


///using wrap async
function asyncWrap(fn) {
    return function(req,res,next){
        fn(req,res,next).catch(err => next(err));
    };
}


///new route
app.get("chats/:id",asyncWrap(async(req,res,next) => {
    let {id} = req.params;
    let chat=await chat.findById(id);
    if(!chat) {
        next(new ExpressError(500,"chat not found"));
    }
    res.render("edit.ejs",{chat});
}));




///Edit & Update Route to update a chat in DB
app.get("/chats/:id/edit", async (req,res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
});


////to use put request method in form we use method-override package
app.put("/chats/:id", async (req,res) => {
    let { id } = req.params;
    let {msg : newmsg} = req.body;
    let Chatlet =await Chat.findByIdAndUpdate(id, { msg: newmsg });
    //console.log("Chat updated:", Chatlet);
    res.redirect("/chats");
});




////Delete Route to delete a chat in DB
app.delete("/chats/:id", async(req, res) => {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
});


const handleValidationErr = (err) => {
    console.log("This is a Validation error. Please follow rules");
    console.dir(err);
    return err;
}


////Mongoose Errors
app.use((err,req,res,next) => {
    console.log(err.name);
    if(err.name === "ValidationError") {
        console.log("This was a Validation error. Please Follow Rules");
    }
    next(err);
});




///Error Handling Middleware
app.use((err,req,res,next) => {
    let {status=500,message="Some Error Occured"}=err;
    res.status(status).send(message);
})


