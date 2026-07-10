// const d = new Date();
// console.log(d);
// console.log(d.toDateString());
// console.log(d.toString());

// const date1 = new Date();
// const date2 = ("22-12-10"); 
// console.log(date1===date2);



            // CONUTDOWN
const date = new Date();
const date1 = new Date("2028-07-14T00:00:00");

const date2 = date1 - date;
const days = Math.floor(date2 / (1000 * 60 * 60 * 24));

console.log(days);