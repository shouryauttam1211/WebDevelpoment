const express = require("express");

const app = express();
app.use(express.json());

// DATABASE : ARRAY

const foodmenu = [
    { id: 1, food: "Noodles", category: "Veg", price: 500 },
    { id: 2, food: "Burger", category: "Veg", price: 250 },
    { id: 3, food: "Pizza", category: "Veg", price: 700 },
    { id: 4, food: "Paneer Tikka", category: "Veg", price: 450 },
    { id: 5, food: "Fried Rice", category: "Veg", price: 350 },
    { id: 6, food: "Chicken Biryani", category: "Non-Veg", price: 650 },
    { id: 7, food: "Butter Chicken", category: "Non-Veg", price: 800 },
    { id: 8, food: "Fish Curry", category: "Non-Veg", price: 750 },
    { id: 9, food: "Mutton Curry", category: "Non-Veg", price: 950 },
    { id: 10, food: "Chicken Momos", category: "Non-Veg", price: 300 },
    { id: 11, food: "Masala Dosa", category: "Veg", price: 200 },
    { id: 12, food: "Chole Bhature", category: "Veg", price: 180 },
    { id: 13, food: "Pasta", category: "Veg", price: 420 },
    { id: 14, food: "Spring Rolls", category: "Veg", price: 280 },
    { id: 15, food: "Ice Cream", category: "Dessert", price: 150 },
    { id: 16, food: "Chocolate Cake", category: "Dessert", price: 350 },
    { id: 17, food: "Cold Coffee", category: "Beverage", price: 180 },
    { id: 18, food: "Mango Shake", category: "Beverage", price: 220 },
    { id: 19, food: "Lemon Soda", category: "Beverage", price: 120 },
    { id: 20, food: "Green Salad", category: "Veg", price: 250 }
];

//user ka food
const AddToCart = [];

app.get("/food",(req,res,next)=>{
    res.status(200).send(foodmenu);
})

// // AUTHENTICATE BY USING MIDDLEWARE

// app.use("/admin",(req,res)=>{
//     const token = "1234";
//     const access = token === "1234" ?1:0;

//     if(!access){
//         res.status(403).send("NoPermisiion");
//     }

//     next();

// })


// // POST BY ADMIN 
// app.post("/admin",(req,res)=>{
//     //Add items to food menu
//     //Authentication
//     const token = "1234";
//     const access = token === "1234" ?1:0;

//     if(access){
//         foodmenu.push(req.body);
//         res.send("item added successfully");
//     }
//     else{
//         res.send("item can't be added");
//     }
// })




// // DELETE BY ADMIN

// app.delete("/admin/:id", (req, res) => {
//     const token = "1234";
//     const access = token === "1234" ? 1 : 0;

//     if (access) {
//         const id = parseInt(req.params.id);

//         const index = foodmenu.findIndex(item => item.id === id);

//         if (index === -1) {
//             res.status(404).send("Item not found");
//         } else {
//             foodmenu.splice(index, 1);
//             res.status(200).send("Item deleted successfully");
//         }
//     } else {
//         res.status(403).send("Access denied");
//     }
// });



// // PATCH
// app.patch("/admin/:id", (req, res) => {

//     const token = "1234";
//     const access = token === "1234" ? 1 : 0;

//     if (access) {
//         const id = parseInt(req.params.id);

//         const fooddata = foodmenu.find(item => item.id === id);

//         if (fooddata) {

//             if (req.body.food) {
//                 fooddata.food = req.body.food;
//             }

//             if (req.body.category) {
//                 fooddata.category = req.body.category;
//             }

//             if (req.body.price) {
//                 fooddata.price = req.body.price;
//             }

//             res.send("Item updated successfully");

//         } else {
//             res.status(404).send("Item not found");
//         }

//     } else {
//         res.status(403).send("Access denied");
//     }
// });






// BY OTHER WAY AFTER  AUTHENTICATION ON TOP BY app.use

app.post("/admin", (req, res) => {
    foodmenu.push(req.body);
    res.send("Item added successfully");
});

app.delete("/admin/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = foodmenu.findIndex(item => item.id === id);

    if (index === -1) {
        res.status(404).send("Item not found");
    } else {
        foodmenu.splice(index, 1);
        res.status(200).send("Item deleted successfully");
    }
});

app.patch("/admin/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const fooddata = foodmenu.find(item => item.id === id);

    if (fooddata) {

        if (req.body.food) {
            fooddata.food = req.body.food;
        }

        if (req.body.category) {
            fooddata.category = req.body.category;
        }

        if (req.body.price) {
            fooddata.price = req.body.price;
        }

        res.send("Item updated successfully");

    } else {
        res.status(404).send("Item not found");
    }
});







const addtocart = [];


//USER

//POST
app.post("/user/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const fooditem = foodmenu.find(item => item.id===id);
    if(fooditem){
        addtocart.push(fooditem);
        res.send("item added successfully");
    }
    else{
        res.send("item is out of stockk");
    }
})


//DELETE
app.delete("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = addtocart.findIndex(item => item.id === id);

    if (index !== -1) {
        addtocart.splice(index, 1);
        res.send("Item removed successfully");
    }
    else {
        res.status(404).send("Item not found in cart");
    }
});


// TO SEE A CART
app.get("/user", (req, res) => {

    if (addtocart.length === 0) {
        res.send("Cart is Empty");
    } else {
        res.send(addtocart);
    }

});



//// ERROR HANDLING
app.get("/dummy", (req, res) => {
    try {
        JSON.parse('{ "name": "Rohit" }');

        res.send("Hello Coder");
    }
    catch (err) {
        res.status(500).send("Some error occurred");
    }
});






app.listen(3000,()=>{
    console.log("Listening at port number 3000");
})

