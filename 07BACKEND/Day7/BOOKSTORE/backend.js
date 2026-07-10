const express = require("express");

const app = express();
app.use(express.json());
 

const bookstore = [
    {id:1,name:"harry potter",author:"J.K. Rowling"},
    {id:2,name:"atomic habits",author:"Shourya"},
    {id:3,name:"NEXUS",author:"Avinash"}
]

app.get("/book",(req,res)=>{
    res.send(bookstore);
})



/// GET INFORMATION ABOUT A PARTICULAR id BY USING PARAMS

// app.get("/book/:id",(req,res)=>{
//     console.log(req.params);
//     res.send("Ye ligiye data");
// }) 

app.get("/book/:id",(req,res)=>{
    
    const id = parseInt(req.params.id);

    const book =  bookstore.find(info=> info.id===id);

    res.send(book);
}) 
 
// PYSH NEW DATA BY USING BACKEND
 

app.listen(3000,()=>{
    console.log("Listening at port number 3000");
})
