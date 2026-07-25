const express= require("express");
const connectDB = require("./config/database");
const app=express();

//getting that user model here 
const User= require ("./models/user");
const { Error } = require("mongoose");

app.use(express.json());


app.post("/signup",async(req,res)=>{
    //creating a new instance  of a user model

    const user= new User (req.body);

     
    await user.save();
    res.send("User added successfully");
    

});
//get user by email
app.get("/user", async (req,res)=>{

    const useremail=req.body.emailid;
try{
    

    const user= await User.findOne({emailid: useremail});

    res.send(user);
   const users=  await User.find({emailid:useremail})

   if(users.length===0){
    res.status(404).send("User not found");
   } else {
    res.send(users);
   }
}  catch (err){
    res.status(404).send("Something went wrong");
}
});

// feed api-get/feed -get all the users from the database 
app.get("/feed", async(req,res) =>{
    try{
        const users= await User.find({})
        res.send(users);
    }

    catch (err){
    res.status(404).send("Something went wrong");
}
});

app.delete("/user",async(req,res)=>{
    const userId= req.body.Id;
    try{
        const users= await User.findByIdAndDelete({userId})
        res.send("User deleted Successfully");
    }

    catch (err){
    res.status(404).send("Something went wrong");
    }
});

// delete a user from database
app.delete("/user",async(req,res)=>{
    const userId=req.body.userId;
    try{

        const user= await User.findByIdAndDelete({_id:userId});

        res.send("User deleted successfully");
    }
    catch(err){
        res.status(400).send("Something went wrong");
    }
});

//update data of the user 
app.patch("/users/:userId",async(req,res)=>{

    const userId=req.params?.userId;
    const data=req.body;
    
    try{
         const ALLOWED_UPDATES=["photoUrl", "about","gender","age","skills"];
    const isUpdateAllowed=Object.keys(data).every((k)=>
        ALLOWED_UPDATES.includes(k)
    );
    if(!isUpdateAllowed){
        throw new Error("Update is not allowed");
    }
    if(data?.skills.length>15){
        throw new Error("Skills can not be more than 15");
    }
       const user= await User.findByIdAndUpdate({_id: userId},data, {
        returnDocument:"after",
        runValidators:true,
    });
      console.log(user);
    
        res.send("user updated successfully");
    } catch(err){
        res.status(400).send("Update failed:"+ err.message);
    }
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
 