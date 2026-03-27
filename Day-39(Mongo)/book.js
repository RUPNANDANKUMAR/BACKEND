const mongoose = require('mongoose');

///creating database connection
main()
  .then(() => {
    console.log("connection successful");
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}




////defining schema
const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength:100,
    },
    author:{
        type:String,
    },
    price:{
        type:Number, 
        min:[1,"Price should be positive number"],
    },
    discount: {
        type:Number,
        default:0,
    },
    category: {
        type:String,
        enum:["fiction","non-fiction","science","math","history","biography","children"],
        default:"fiction",
    },
});


//creating model
const Book=mongoose.model("Book",bookSchema);


Book.findByIdAndUpdate(
    "6950fc58eb8c01140674efe4",
    { price: -100 },
    { runValidators: true},
)
.then(res => {
    console.log(res);
})
.catch(err => {
    console.log(err.errors.price.properties.message);
});





// let book1=new Book({
//     title:"12th book",
//     author:"RD Sharma",
//     price:500,
//     category:"science",
// });


//promising to save data to database
// book1.save().then(res => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });   