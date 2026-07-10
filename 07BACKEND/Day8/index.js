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

// app.get("/book/:id",(req,res)=>{
    
//     const id = parseInt(req.params.id);

//     const book =  bookstore.find(info=> info.id===id);

//     res.send(book);
// }) 
 
// PU SH NEW DATA BY USING BACKEND
 

app.patch("/book", (req, res) => {
    console.log(req.body);

    const id = parseInt(req.body.id);

    const book = bookstore.find(info => info.id === id);

    if (!book) {
        return res.status(404).send("Book not found");
    }

    book.author = req.body.author;

    res.send(book);
});



app.put("/book", (req, res) => {

    const book = bookstore.find(info => info.id === parseInt(req.body.id));

    if (!book) {
        return res.status(404).send("Book not found");
    }

    book.name = req.body.name;
    book.author = req.body.author;

    res.send("Changes Updated Successfully");
});



app.delete("/book", (req, res) => {
    const id = parseInt(req.body.id);

    const index = bookstore.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).send("Book not found");
    }

    bookstore.splice(index, 1);

    res.send("Book deleted successfully");
});

app.listen(2000,()=>{
    console.log("Listening at port number 2000");
})

