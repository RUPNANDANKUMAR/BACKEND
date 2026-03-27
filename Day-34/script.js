const express=require("express");
const app=express();

const path=require("path");
const methodOverride=require("method-override");
app.use(methodOverride("_method"));

const { v4: uuidv4 } = require("uuid");

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}));

let port=3000;

app.listen(port,() => {
    console.log(`app is listen of port ${port}`);
})

app.get("/",(req,res) => {
    res.send("server working well");
})


let instagramPosts = [
  {
    id: uuidv4(),
    username: "travel_with_rahul",
    profileImage: "https://randomuser.me/api/portraits/men/1.jpg",
    imageUrl: "https://picsum.photos/500/400?random=1",
    caption: "Sunset vibes 🌅",
    likes: 245,
    comments: [
      { user: "nature_lover", text: "Amazing view!" },
      { user: "wanderer", text: "So peaceful 😍" }
    ],
    createdAt: new Date()
  },

  {
    id: uuidv4(),
    username: "foodie_abhinav",
    profileImage: "https://randomuser.me/api/portraits/men/2.jpg",
    imageUrl: "https://picsum.photos/500/400?random=2",
    caption: "Life is better with pizza 🍕",
    likes: 532,
    comments: [
      { user: "pizza_fan", text: "Yummy!" },
      { user: "chef_life", text: "Recipe please 😄" }
    ],
    createdAt: new Date()
  },

  {
    id: uuidv4(),
    username: "fitness_raj",
    profileImage: "https://randomuser.me/api/portraits/men/3.jpg",
    imageUrl: "https://picsum.photos/500/400?random=3",
    caption: "No pain, no gain 💪",
    likes: 389,
    comments: [
      { user: "gym_buddy", text: "Beast mode!" },
      { user: "fit_life", text: "Respect 🔥" }
    ],
    createdAt: new Date()
  }
];


app.get("/posts",(req,res) => {
    res.render("home.ejs",{instagramPosts});
})

app.get("/posts/new",(req,res) => {
    res.render("new.ejs",{instagramPosts});
})

app.post("/posts",(req,res) => {
    //let {id}=uuidv4();
    let {username,caption,likes}=req.body;
    instagramPosts.push({username,caption,likes});
    res.redirect("/posts");
})


app.get("/posts/:id",(req,res) =>{
    let id=req.params;
    let post=instagramPosts.find((p) => id === p.id);
    res.render("show.ejs",{post});
})

// app.patch("/posts/:id/edit", (req, res) => {
//   const { id } = req.params;
//   const { username, caption } = req.body;

//   const post = instagramPosts.find(p => p.id === id);
//   if (!post) return res.send("Post not found");

//   post.username = username;
//   post.caption = caption;

//   res.redirect("/posts");
// });


// app.get("/posts/:id/edit", (req, res) => {
//   const { id } = req.params;

//   const post = instagramPosts.find(p => p.id === id); // must match UUID exactly
//   if (!post) {
//     return res.send("Post not found");
//   }

//   res.render("edit.ejs", { post });
// });

app.patch("/posts/:id/edit",(req,res) => {
  let {id}=req.params;
  let {likes,username,caption}=req.body;
  let post=instagramPosts.find((p) => id === p.id);
  post.likes=likes;
  post.username=username;
  post.caption=caption;
  res.redirect("/posts");
})


app.get("/posts/:id/edit",(req,res) => {
  let {id} = req.params;
  let post=instagramPosts.find((p) => id === p.id);
  res.render("edit.ejs",{post});
})