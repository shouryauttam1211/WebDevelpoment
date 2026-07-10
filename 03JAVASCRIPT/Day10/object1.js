// const obj ={
//     0:12,
//     1:32,
//     2:344,
//     name:"Shourya",
//     gender:"male",
//     age:30
// }

// console.log(obj);
// console.log(obj.name);
// console.log(obj.age);
// console.log(obj.gender);

// console.log(obj["name"]);
// console.log(obj["gender"]);
// console.log(obj["age"]);

// console.log(obj[1]);
// console.log(obj[2]);
// console.log(obj[0]);

// NEW WAY TO CREATE OBJECT

// const obj = new Object();

// obj.name ="Shourya";
// obj.age = "21";

// console.log(obj);

// // DELETION
// delete obj.age;
// console.log(obj); 

// // UPDATION
// obj.name = "Avinash";
// console.log(obj); 

// class people{
//     constructor(name, age , gender){
//         this.name = name;
//         this.age = age;
//         this.gender = gender;
//     }
// }

// let per1 = new people("Shourya", 20,"male");
// let per2 = new people("Avinash", 21,"male");

// console.log(per1);
// console.log(per2);


// let obj = {
//     name: "avinsh",   
//     age: 20,
//     gender: "male",
// }

// const arr = Object.keys(obj);
// console.log(arr);

// const arr2 = Object.entries(obj);
// console.log(arr2);


// ASSIGN 
const obj1 ={1:"a" , 2:"b"};
const obj2 ={3:"c" , 4:"d"};
const obj5 ={5:"e"}

const obj3 = Object.assign({},obj1,obj2);
console.log(obj3);
 

// SPREAD OPERATOR

const obj4 = {...obj1,...obj2,...obj5};
console.log(obj4);