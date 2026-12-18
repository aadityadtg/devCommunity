const express=require('express');

const requestRouter=express.Router();

const {userAuth} = require("../middlewares/auth");
const ConnectionRequest=require("../models/connectionRequest");
const User =require("../models/user");

requestRouter.post(
    "/request/send/:status/:toUserId",
    userAuth,
    async(req,res)=>{
    try{
const fromUserId= req.user._id;
const toUserId=req.params.toUserId;
const status=req.params.status;

const allowedstatus=["ignored","interested"];
if(!allowedstatus.includes(status)){
return res
.status(400)
.json({message: "Invalid status type: "+ status});

}


const toUser= await User.findOneById(toUserId);
if(!toUser){
    return res.status(404).json({
        message: "User not found",
    });
}

// check  if there is an existing Connection request
const existingconnectionrequest= await ConnectionRequest.findOne({
    $or:[{   fromUserId, toUserId},
    
          { fromUserId:toUserId,toUserId:fromUserId
    },
],
 
});
if(existingconnectionRequest){
    return res.status(400).send({message: "connection request Already Exists!!!!"});
}

const connectionrequest=new ConnectionRequest({

    fromUserId,
    toUserId,
    status,
});
const data=await connectionRequest.save();

res.json({
     message:req.user.firstName+"is "+ status+ "in "+ toUser.firstName,
     data,
});




    }
    catch(err){

        res.status(400).send("ERROR:"+ err.message);
    }
});

requestRouter.post("/request/review/:status/:requestId",userAuth, async(req,res)=>{

    try{
const loggedInUser=req.user;
const { status,requestId}= req.params;
const allowedstatus=["accepted","rejected"];
if(!allowedstatus.includes(status)){
    return res.status(400).json({message:"Status not allowed!"});
}
   const connectionRequest= await ConnectionRequest.findOne({


    _id: requestId,
    toUserId:loggedInUser._id,
    status:"interested",

   });

   if(!connectionrequest){

    return res
    .status(404)
    .json({ message:  "Connection request not found"});
   }

   connectionRequest.status=status;
    const data =connectionRequest.save();
    res.json({message: "Connection request" + status, data});

    } catch (err){
        res.status(400).send("ERROR: "+err.message);
    }

    




});

module.exports=requestRouter;