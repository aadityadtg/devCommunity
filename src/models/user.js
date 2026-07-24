// creating the schema 
const mongoose = require('mongoose'); 
const userSchema = new mongoose.Schema({

    firstName: {

        type: String
    },

    lastName:{
        type:String
    },
    emailid:{
        type:String
    },
    age:{

        type:Number
    },
    gender:{
        type:String
    },
    password:{
        type:String
    }

});

// creating a mongoose model
const userModel=mongoose.model("user",userSchema);
module.exports =userModel;