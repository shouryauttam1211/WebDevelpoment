const express = require("express");

const app = express();

// dynamic parameters
app.use("/about/:id",(req,res) =>{
    console.log(req.params);
    res.send({"name":"Shourya Uttam","age":22,"class":10,"roll":23});
})

app.use("/contact",(req,res) =>{
    res.send({"telephone":9580136301});
})


app.use("/",(req,res) =>{
    res.send("i am your home page");
})

app.listen(4000,()=>{
    console.log("listening at port number 4000");
})  

