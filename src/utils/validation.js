const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;

  if (!firstName || !lastName) {
    throw new Error("Name is not valid!");
  }

  if (!validator.isEmail(emailId)) {
    throw new Error("Email is not valid!");
  }

  if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong password!");
  }
};

const validateEditProfileData= (req)=>{

  const allowedEditFields=[
    "firstName",
    "lastName",
    "emailId",
    "photoUrl",
    "gender",
    "age",
    "about",
    "skills",
  ];
 const iseditAllowed= Object.keys(req.body).every(field=> allowedEditFields.includes(field)
);
return iseditAllowed;
};

module.exports = {
  validateSignUpData,

  validateEditProfileData,
};
