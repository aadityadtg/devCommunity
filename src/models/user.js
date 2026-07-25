// creating the schema 
const mongoose = require('mongoose'); 
const userSchema = new mongoose.Schema({

    firstName: {

        type: String,
        required:true,
        minLength:4,
        maxlength:20,
    },

    lastName:{
        type:String
    },
    emailid:{
        type:String,
        lowercase:true,
        required:true,
        unique:true,
    },
    age:{

        type:Number,
        min:18
    },
    gender:{
        type:String,
        // this works only when you are adding a new user 
        validate(value){
            if(!["male","female","other"].includes(value)){

                throw new Error("Gender data is not valid");
            }

        },
    },
    password:{
        type:String
    },
    photoUrl:{
        type:String,
        default:"https://static.vecteezy.com/system/resources/previews/039/845/007/non_2x/placeholder-avatar-female-person-default-woman-avatar-image-gray-profile-anonymous-face-picture-illustration-isolated-on-white-vector.jpg"

    },
    about:{
        type:String,
        default:"This is the default about of the user!!!"
    },
    skills: {
        type: [String]
    }

},{
    timestamps:true,
});

// creating a mongoose model
const userModel=mongoose.model("user",userSchema);
module.exports =userModel;