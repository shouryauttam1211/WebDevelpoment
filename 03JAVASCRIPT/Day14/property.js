//  WRITABLE  ENUMERBABLE  CONFIGUARABLE

// let obj = {};
// obj.name = "shourya";
// console.log(Object.getOwnPropertyDescriptor(obj,'name'));



// KHUD DE KAISE BNA SAKTE HAIN 
let obj = {};

Object.defineProperty(obj, 'name',{
    value : "shourya",
    writable :false,
    enumerable: true,
    configurable: true,
})

obj.name= "uttam"; 
console.log(obj);
