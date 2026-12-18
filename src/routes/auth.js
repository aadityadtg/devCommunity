const express=require('express');

const authRouter=express.Router();

const{validateSignUpData}=require("../utils/validation");
const User= require ("../models/user");
const bcrypt=require("bcrypt");

authRouter.post("/signup",async(req,res)=>{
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

     
  const savedUser=  await user.save();
  const token=await savedUser.getJWT();
  

   

    res.cookie("token",token,{
        expires:new Date(Date.now()+8* 3600000),

    });
  res.json({message:"User added successfully",data:savedUser});

} catch(err){

    res.status(400).send("ERROR : "+ err.message);
}

});

authRouter.post("/login",async(req,res)=>{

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
        expires:new Date(Date.now()+8* 3600000),

    });
    res.send(user);
}
else{
    throw new Error("Invalid Credentials");
}
    }
    catch(err){

    res.status(400).send("ERROR : "+ err.message);
}
});

authRouter.post("/logout", async(req,res)=>{
     res.cookie("token",null,{
expires: new Date(Date.now()),

     });
     res.send("Logout Successfull");
});

module.exports=authRouter;