const express = require("express");

const app = express();

// parsing       PARSER 
app.use(express.json());

app.post("/about", (req, res) => {
    console.log(req.body);
    res.send("Data saved successfully");
});

app.listen(4000, () => {
    console.log("Listening at port 4000");
});