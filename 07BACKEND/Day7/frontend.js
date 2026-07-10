const response2 = await fetch("http://localhost:4000/about");

//POST
const response = await fetch("http://localhost:4000/about", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({name: "Shourya",age: 22})

});

// //PATCH
// const response3 = await fetch("http://localhost:3000/user", {
//     method: "PATCH",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify({name: "Avinash"})

// });