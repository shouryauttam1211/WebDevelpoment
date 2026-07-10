// const set1 = new Set([1,2,3,4,5]);
// console.log(set1);

// set1.add(32);

// console.log(set1.has(31));


//    UNION

let set1 = new Set([23,4,56,89,12,2,3,1]);
let set2 =new Set([1,3,2,3,212,2,123,]);

let set3 = new Set([...set1,...set2]);
console.log([set3]);

//    INTERSECTION

const result = [...set1].filter((num)=>set2.has(num)); 
console.log(result);