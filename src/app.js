const express= require("express");
const connectDB = require("./config/database");
const app=express();
const{validateSignUpData}=require("./utils/validation");
const bcrypt=require("bcrypt");
const cookieParser=require("cookie-parser");
const jwt=require("jsonwebtoken");
const {userAuth} = require("./middlewares/auth");

//getting that user model here 
const User= require ("./models/user");
const { Error } = require("mongoose");

app.use(express.json());
app.use(cookieParser());


app.post("/signup",async(req,res)=>{
try{
    // Validation of Data
    validateSignUpData(req);

   

    //extracting these fields out
    const {firstName,lastName,emailId,password}= req.body;
    //Encrypt the password
    const passwordHash= await bcrypt.hash(password,10 );
console.log(passwordHash);
console.log("Original Password:", password);


    //creating a new instance  of a user model

    const user= new User ({
        firstName,
        lastName,
        emailId,
        password:passwordHash,//storing the password
        
});

     
    await user.save();
  res.send("User added successfully");
} catch(err){

    res.status(400).send("ERROR : "+ err.message);
}

});

// Creating login API
app.post("/login",async(req,res)=>{

    try{

        const {emailId,password}=req.body;

        const user=await User.findOne({emailId: emailId});
        if(!user){
            throw new Error("Invalid Credentials");
        }

        const isPasswordValid= await user.validatePassword(password);
if(isPasswordValid){


    // creating a jwt token



    const token=await user.getJWT();
  

    //add the token to cookie and send the response back to the user

    res.cookie("token",token,{
        expirs:new Date(Date.now()+8* 3600000),

    });
    res.send("Login Successfull");
}
else{
    throw new Error("Invalid Credentials");
}
    }
    catch(err){

    res.status(400).send("ERROR : "+ err.message);
}
})
//get user by email
app.get("/profile",userAuth,async(req,res)=>{
try{
  

   


   
   
  

    const user=req.user;
    
}
catch(err){

    res.status(400).send("ERROR : "+ err.message);
}
});
app.post("/sendConnectionRequest",userAuth,async(req,res)=>{
    const user=req.user;
    // sending a connection request
    console.log("Sending a connection request")
    res.send(user.firstName + "sent the connect request!!");
})
connectDB()
.then(()=>{
    console.log("Database connection established");

app.listen(3000,  ()=>{
    console.log("Server is successfully listening on port 3000...");
});
})
.catch((err)=>{

    console.error("Database cannot be established!!!");
    console.log(err.message);
    
});
 