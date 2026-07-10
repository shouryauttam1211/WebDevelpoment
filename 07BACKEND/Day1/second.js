console.log("second")

function sum(a,b){
    console.log(a+b);
}

// module.exports = sum;

function sub(a,b){
    console.log(a-b);
}

module.exports = {sum,sub};