// // SHALLOW COPY 

// let obj = {
//     a: 1,
//     2: "b"
// }

// let obj1 = obj; 
// console.log(obj1);

// obj1.a=10;
// console.log(obj1,obj);


// // DEEP COPY

// let obj2 =structuredClone(obj);
// obj2.a=234;
// console.log(obj2,obj);


// NESTED OBJECT

// const user ={
//     name : "rohit",
//      age : 23,
//      address: {
//         pincode :23412,
//         city:"kanpur",
//      }
//}

// console.log(user.address.pincode); 
// console.log(user.address.city);

// const user2 = Object.assign({},user);
// console.log(user2);

// user2.address.pincode = 4321234;
// console.log(user);
// console.log(user2);


// DESTRUCTURING


const user ={
    name : "rohit",
     age : 23,
     arr : [1,2,3,4],
     address: {
        pincode :23412,
        city:"kanpur",
     }
} 

// const{name, age} = user;
// console.log(name,age);
// const {name:fullname, age:umar} = user;
// console.log(fullname,umar);

const {address:{pincode,city}} = user;
console.log(pincode,city);

const {arr:[first]} = user;
console.log(first);
