// creating the schema 
const mongoose = require('mongoose'); 
const validator=require("validator");
const bcrypt=require("bcrypt");
const jwt = require("jsonwebtoken");
const userSchema = new mongoose.Schema(
    {
       

    firstName: {

        type: String,
        required:true,
        index:true,
        minLength:4,
        maxlength:20,
    },

    lastName:{
        type:String
    },
    emailId:{
        type:String,
        lowercase:true,
        required:true,
        unique:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid email address: "+ value);
            }
        }
    },
    age:{

        type:Number,
        min:18
    },
    gender:{
        type:String,
        enum:{
            values:["male", "female","other"],
            message: `{VALUE} is not a valid gender type`
        }
        // this works only when you are adding a new user 
        // validate(value){
        //     if(!["male","female","other"].includes(value)){

        //         throw new Error("Gender data is not valid");
        //     }

        // },
    },
    password:{
        type:String,
        requied:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Password is not Strong: "+ value);
            }
        },
    },
    photoUrl:{
        type:String,
        default:"https://static.vecteezy.com/system/resources/previews/039/845/007/non_2x/placeholder-avatar-female-person-default-woman-avatar-image-gray-profile-anonymous-face-picture-illustration-isolated-on-white-vector.jpg",
         validate(value){
            if(!validator.isURL(value)){
                throw new Error("Invalid URL address: "+ value);
            }
        },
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



userSchema.index({firstName:1,lastName:1});
userSchema.methods.getJWT=async function(){
const user=this;
const token= await jwt.sign({_id: user._id},"Dev@Community217",{
    expiresIn: "7d",
});
return token;
};
userSchema.methods.validatePassword= async function(passwordInputByUser){

    const user=this;
    const passwordHash=user.password;
    const isPasswordValid=await bcrypt.compare(
        passwordInputByUser,// this order must be in this sequence
        passwordHash
    );

return isPasswordValid;
};
// creating a mongoose model
const userModel=mongoose.model("user",userSchema);
module.exports =userModel;