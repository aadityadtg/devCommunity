const express= require("express");
const connectDB = require("./config/database");
const app=express();


const cookieParser=require("cookie-parser");
const jwt=require("jsonwebtoken");
const cors=require("cors");


//getting that user model here 

const { Error } = require("mongoose");

app.use(cors({

    origin:"http://localhost:5173",
    credentials:true,
}));
app.use(express.json());
app.use(cookieParser());

const authRouter=require("./routes/auth");
const profileRouter=require("./routes/profile");
const requestRouter=require("./routes/request");
const userRouter=require("./routes/user");

app.use("/",authRouter); 
app.use("/",profileRouter); 
app.use("/",requestRouter); 
app.use("/", userRouter);




// Creating login API

//get user by email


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
 