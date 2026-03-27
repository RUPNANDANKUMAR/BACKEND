// let n=5;

// for(let i=0;i<n;i++){
//     console.log("Hello World");
// }



//console.log(process.argv);



// let args=process.argv;

// for(let i=2;i<args.length;i++){
//     console.log("Hello "+args[i]);
// }




//// exporting modules ////

// const someValue=require("./math");
// console.log(someValue);

// const math=require("./math");
// console.log(math);
// console.log("sum : "+math.sum(4,5));
// console.log("mul : "+math.mul(4,5));
// console.log("g : "+math.g);
// console.log("pi : "+math.pi);





///// exports fruits
// const fruits = require("./Fruits");
// console.log(fruits);



/////////////////import export//////////////
import {sum,mul} from "./math.js";

console.log("sum : "+sum(4,5));
console.log("mul : "+mul(4,5));
// import { generateRandomWords } from 'words';
// console.log(generateRandomWords());