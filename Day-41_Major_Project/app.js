const express=require("express");
const app=express();

const path=require("path");
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const methodOverride=require("method-override");
app.use(methodOverride("_method"));

const expressLayouts = require("express-ejs-layouts");

app.set("view engine","ejs");
app.set("iews",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));

app.use(express.static("public"));

const mongoose=require("mongoose");
const Listing=require("./models/listing.js");

const MONGO_URL='mongodb://127.0.0.1:27017/wanderlust';

main()
    .then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err);
});


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}


let port=3000;



app.get("/",(req,res) => {
    res.send(`you app is run on port ${port}`);
})

// app.get("/testListing",(req,res) => {
//     let sampleListing=new Listing({
//         title:"My new villa",
//         description:"Ny the beach",
//         price:1200,
//         location:"Calangute",
//         country:"India",
//     });

//     sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// })

app.get("/listings",async (req,res) => {
    const allListings =await Listing.find({})
    res.render("home.ejs",{allListings});
});

//new route
app.get("/listings/new",(req,res) => {
    res.render("new.ejs");
});

///show route
app.get("/listings/:id",async (req,res) => {
    let {id} = req.params;
    const listing=await Listing.findById(id);
    res.render("show.ejs",{listing});
})

//create route
app.post("/listings", wrapAsync(async (req, res, next) => {

    if (!req.body.listing) {
        return next(new ExpressError(400, "Send valid data for listing"));
    }

    const newListing = new Listing(req.body.listing);
    await newListing.save();

    res.redirect("/listings");

}));


//Edit
app.get("/listings/:id/edit",async (req,res) => {
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render("edit.ejs",{listing});
})

//Update
app.put("/listings/:id",async (req,res) => {
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect("/listings");
})


///DELETE
app.delete("/listings/:id",async (req,res) => {
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})



// Catch-all 404 handler
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// Global error handler
app.use((err, req, res, next) => {
    // Set default status code and message
    // const statusCode = err.statusCode || 500;
    // const message = err.message || "Something went wrong";

    let {statusCode=500, message="Something went wrong !"}=err;
    res.render("error.ejs",{message});
    //res.status(statusCode).send(message);
});
  

app.listen(port,()=> {
    console.log("server working");
})



////skipped lecture 7 & 8