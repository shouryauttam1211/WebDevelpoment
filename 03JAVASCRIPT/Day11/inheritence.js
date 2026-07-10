let user1 = {
    name:"Shourya",
    age:12, 
};

let user2 = {
    surname:"yadav",
    amount:21,
};

console.log(user2.surname);


// IMPORTANT

user2.__proto__ = user1;

console.log(user2.name);