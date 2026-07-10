// function greet(){
//     console.log("NAMASTE SHOURYA");
// }

// greet();
// greet();
// greet();
// greet();

// a = 3;
// b = 43;

// function sum(num1,num2){
//     // console.log(num1+num2);
//     return num1+num2;
// }

// num = sum(a,b);
// console.log(num);



// ARROW FUNCTION
// const fun = ()=>{
//     console.log("hello World");
// }

// fun();

// const sum = (num1,num2)=>{
//     return num1+num2;
// }

// console.log(sum(1,2));


// MOSTLY USED
// const sum = (num1,num2)=>  num1+num2;

// console.log(sum(1,2));


// REST OPERATOR

// const sum = function(...number) { 
//     console.log(number);
// }

// sum(1,23,4,4);
// sum(323,3,43,);


//OBJECT KO DESTRUCTURE KARNA FUNCTION ME

let obj = {
    name : "Shourya",
    age : 21,
    cla : 33,
}

function fun({name,cla}){
    console.log(name, cla );
}

fun(obj);