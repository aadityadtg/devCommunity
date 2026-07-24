const express= require("express");
const connectDB = require("./config/database");
const app=express();

//getting that user model here 
const User= require ("./models/user");

app.use(express.json());


app.post("/signup",async(req,res)=>{
    //creating a new instance  of a user model

    const user= new User (req.body);

     
    await user.save();
    res.send("User added successfully");
    

});

connectDB()
.then(()=>{
    console.log("Database connection established");

app.listen(3000,  ()=>{
    console.log("Server is successfully listening on port 3000...");
});
})
.catch((err)=>{

    console.error("Database cannot be established!!!");
});
 