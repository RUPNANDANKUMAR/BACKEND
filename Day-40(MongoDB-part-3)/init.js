const mongoose=require("mongoose");

main().then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


const Chat=require("./models/chat.js");

let allChats = [
    {
    from : "Alice",
    to : "Bob", 
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Sonam",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Rashmika",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Aleena",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Shradha",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Aalok",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Abhinav",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
        {
    from : "Aarav",
    to : "Bob",
    msg : "Hello Bob!",
    received_at : new Date(),
    },
];
Chat.insertMany(allChats);