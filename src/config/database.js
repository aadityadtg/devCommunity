const mongoose = require("mongoose");

const connectDB = async()=>{

    await mongoose.connect(
        "mongodb+srv://aaditya_raj:Aditya_leo10@clusterdevcomm.nonesxx.mongodb.net/devCommunity");
    };

   module.exports=connectDB;