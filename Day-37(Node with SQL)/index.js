const { faker } = require('@faker-js/faker');

// let  createRandomUser = ()  => {
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(),
//     email: faker.internet.email(),
//     avatar: faker.image.avatar(),
//     password: faker.internet.password(),
//     birthdate: faker.date.birthdate(),
//     registeredAt: faker.date.past(),
//   };
// }

// console.log(createRandomUser);


const mysql=require("mysql2");

const connection = mysql.createConnection({
    host:'localhost',
    user: 'root',
    database:'delta_app',
    password:'@888RUPss'
});

// let q="SHOW TABLES";


// try {
//     connection.query("SHOW TABLES",(err,result) => {
//         if(err) throw err;
//         console.log(result);
//         console.log(result.length);
//         console.log(result[0]);
//     });
// } catch(err) {
//     console.log(err);
// }




//Inserting New Data
// let q="INSERT INTO user (id,username,email,password) VALUES ?";
// let users= [
//   ["123b","123_newuserb","abc@gmail.comb","abcb"],
//   ["123c","123_newuserc","abc@gmail.comc","abcc"],
// ];
        
// try {
//   connection.query(q,[users],(err,result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch (err) {
//   console.log(err);
// }


// try {
//   connection.query(q,user,(err,result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch (err) {
//   console.log(err);
// }
 


///insert in bulk
// let q="INSERT INTO user (id,username,email,password) VALUES ?";

// let  createRandomUser = ()  => {
//   return [
//     faker.string.uuid(),      // id
//     faker.internet.username(), // username
//     faker.internet.email(),    // email
//     faker.internet.password(), // password
//   ];
// }

// let data=[];

// for(let i=1;i<100;i++){
//   //console.log(createRandomUser());
//   data.push(createRandomUser());
// };

// try {
//   connection.query(q,[data],(err,result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch (err) {
//   console.log(err);
// }



///home route
const express=require("express");
const app=express();

let port=3000;

let q="INSERT INTO user (id,username,email,password) VALUES ?";

let  createRandomUser = ()  => {
  return [
    faker.string.uuid(),      // id
    faker.internet.username(), // username
    faker.internet.email(),    // email
    faker.internet.password(), // password
  ];
}


app.get("/",(req,res) => {
  let q=`SELECT COUNT(*) FROM user`;
  try {
  connection.query(q,(err,result) => {
    if (err) throw err;
    //console.log(result[0]);
    //res.send("success");
    let count=result[0]["COUNT(*)"];
    res.render("home.ejs",{ count });
  });
  } catch (err) {
  console.log(err);
  res.send("Some error in DB");
  }
});


app.listen("3000",() => {
  console.log("server is listening to port 3000");
});

const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));



/////show Route
app.get("/user",(req,res) => {
  let q=`SELECT * FROM user`;
  try {
  connection.query(q,(err,users) => {
    if (err) throw err;
    //console.log(result);
    res.render("user.ejs",{ users });
    //let count=result[0]["COUNT(*)"];
    //res.render("home.ejs",{ count });
  });
  } catch (err) {
  console.log(err);
  res.send("Some error in DB");
  }
});



/////Edit route
app.get("/user/:id/edit",(req,res) => {
  let {id} = req.params;
  let q=`SELECT * FROM user WHERE id='${id}'`;
  try {
  connection.query(q,(err,result) => {
    if (err) throw err;
    //console.log(result);
    let user=result[0];
    res.render("edit.ejs",{ user });
  });
  } catch (err) {
    console.log(err);
    res.send("some error in DB");
  }
});


//update route
const methodOverride=require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true}));

app.patch("/user/:id",(req,res) => {
  let {id}=req.params;
  let {password : formpass, username : newusername}=req.body;
  let q=`SELECT * FROM user WHERE id='${id}'`;
  try {
  connection.query(q,(err,result) => {
    if (err) throw err;
    //console.log(result);
    let user=result[0];
    //res.send(user);
    if(formpass != user.password){
      res.send("WRONG PASSWORD,PLEASE ENTER CORRECT PASSWORD");
    } else {
      let q2=`UPDATE user SET username='${newusername}' WHERE id='${id}'`;
      connection.query(q2,(err,result) => {
        if(err) throw err;
        res.send(result);
      });
    }
  });
  } catch (err) {
    console.log(err);
    res.send("some error in DB");
  }
});


//connection.end();

