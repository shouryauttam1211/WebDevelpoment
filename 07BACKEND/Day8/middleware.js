const express = require("express");

const app = express();
app.use(express.json());


//app.use(route,RH,[RH,RH,RH],RH )

//ROUTE HANDLER
// app.use("/user",(req,res,next)=>{
//     console.log("first");
//     //res.send("hello ji");
//     next();
// },
// (req,res)=>{
//     console.log("second");
//     res.send("I am second");
// }
// )

//Maintain log 
app.use("/user", (req, res, next) => {

    console.log(`${Date.now()} - ${req.method} ${req.url}`);

    // You can perform authentication, authorization, logging, etc. here.

    next();

});

app.get("/user", (req, res) => {
    res.send("get it");
});

app.delete("/user", (req, res) => {
    res.send("delete it");
});

app.post("/user", (req, res) => {
    res.send("post it");
});





app.listen(4000,()=>{
    console.log("Listening at port number 4000");
})

