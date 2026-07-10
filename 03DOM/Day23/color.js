// const red = document.getElementById("red");
// const blue = document.getElementById("blue");
// const green = document.getElementById("green");
// const purple = document.getElementById("purple");
// const white = document.getElementById("white");
// const body = document.body;

// red.addEventListener("click", () => {
//     body.style.backgroundColor = "red";
// });

// blue.addEventListener("click", () => {
//     body.style.backgroundColor = "blue";
// });

// purple.addEventListener("click", () => {
//     body.style.backgroundColor = "purple";
// });

// green.addEventListener("click", () => {
//     body.style.backgroundColor = "green";
// });

// white.addEventListener("click", () => {
//     body.style.backgroundColor = "white";
// });


//              BY USING BUBBLE

const root = document.getElementById("root");

root.addEventListener('click', (event)=>{
    document.body.style.backgroundColor = event.target.id; 
})