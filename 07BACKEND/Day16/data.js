// getting-started.js
const mongoose = require('mongoose');

const { Schema } = mongoose;

async function main() {

    await mongoose.connect("mongodb+srv://coderarmy:shouryauttam1211@coderarmy.z7fkjpf.mongodb.net/Bookstore");

    const userSchema = new Schema({
        name: String,
        age: Number,
        city: String,
        gender: String
    });

    // MODEL KO CREATE: collection create karna / apni table ko create karna
    const User = mongoose.model("user", userSchema);

    // // document ko create kiya hai
    // const user1 = new User({
    //     name: "Shourya",
    //     age: 22,
    //     city: "Kanpur"
    // });
    // await user1.save();

    // // document ko create kiya hai 2nd method
    // await User.create({
    //     name: "Mohah",
    //     city: "Pakistan",
    //     age: 30
    // });

    // await User.insertMany([
    //     { name: "Ipsita", age: 18 },
    //     { name: "Rahul", age: 25, gender: "Male" }
    // ]);



    const ans = await User.find({name:"Rahul"});
    console.log(ans);

}

main()
    .then(() => {
        console.log("Connected to DB");
        mongoose.connection.close();
    })
    .catch((err) => {
        console.log("Error:", err);
    });