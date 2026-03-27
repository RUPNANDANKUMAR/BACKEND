const stu1 = {
    name: "Rupnath",
    age: 24,
    city: "Pune",
    getage: function() {
        return this.age;
    }
};

const stu2 = {
    name: "John",
    age: 22,
    city: "New York",
    getage: function() {
        return this.age;
    }
};

const stud3 = {
    name: "Alice",
    age: 23,
    city: "Los Angeles",
    getage: function() {
        return this.age;
    }
};



let arr=[1,2,3];
let arr2=[1,2,3];
arr.sayHello = () => {
    console.log("Hello from array!");
};

arr2.sayHello = () => {
    console.log("Hello from array!");
};



///////factory function/////////
// function CreateStudent(name, age, city) {
//     const student = {
//         name : name,
//         age : age,
//         talk() {
//             console.log(`Hello, my name is ${this.name}, I am ${this.age} years old from ${this.city}.`);
//         },
//     };
//     return student;
// }

// let p1=CreateStudent("Rupnath",24,"Pune");
// let p2=CreateStudent("John",22,"New York");
// let p3=CreateStudent("Alice",23,"Los Angeles");




//////new Operator/////////  constructor function/////--->doesn't return object explicitly  & start with capital letter
// function CreateStudent(name, age, city) {
//     this.name = name;
//     this.age = age;
//     this.city = city;
// }

// CreateStudent.prototype.talk = function() {
//     console.log(`Hello, my name is ${this.name}, I am ${this.age} years old from ${this.city}.`);
// }

// let p1=new CreateStudent("Rupnath",24,"Pune");
// let p2=new CreateStudent("John",22,"New York");
// let p3=new CreateStudent("Alice",23,"Los Angeles");
  




/////Class/////
// class Student {
//     constructor(name, age, city) {
//         this.name = name;
//         this.age = age;
//         this.city = city;
//     }   
//     talk() {
//         console.log(`Hello, my name is ${this.name}, I am ${this.age} years old from ${this.city}.`);
//     }
// }

// let p1=new Student("Rupnath",24,"Pune");
// let p2=new Student("John",22,"New York");
// let p3=new Student("Alice",23,"Los Angeles");





////////inheritance////////


class Student {
    constructor(name, age, city) {
        this.name = name;
        this.age = age;
        this.city = city;
    }   
    talk() {
        console.log(`Hello, my name is ${this.name}, I am ${this.age} years old from ${this.city}.`);
    }
}

let p1=new Student("Rupnath",24,"Pune");


class Teacher extends Student {
    constructor(name, age, city) {
        super(name, age, city); 
    }   
    talk() {
        console.log(`Hello, my name is ${this.name}, I am ${this.age} years old from ${this.city}.`);
    }
}

