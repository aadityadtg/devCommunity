const mongoose =require('mongoose');

const connectionRequestSchema=new mongoose.Schema({

    fromUserId: {

        type:mongoose.Schema.Types.ObjectId,
         ref: "User", // ref to user collection
        required:true,
    },

    toUserId:{

        type: mongoose.Schema.Types.ObjectId,
        ref:"User", // reference to the user collection
        required:true,
    },
    status:{

        type: String,
        required:true, 
        enum:{
            values:["ignore","interested","accepted","rejected"],
               message:`{VALUE} is incorrect status type`
        },
    },
},
{ timestamps:true}
);
connectionRequestSchema.index({fromUserId:1,toUserId:1});
connectionRequestSchema.pre("save",function(){
   const connectionRequest=this;
   
   //check if the fromUserId is same as the toUserId
   if(connectionRequest.fromUserId.equals(connectionRequest.touserid)){
    throw new error("cannot send connection request to yourself!");
   }
   next();
});
const ConnectionRequestModel= new mongoose.model(
    "ConnectionRequest",
    connectionRequestSchema
);

module.exports=ConnectionRequestModel;