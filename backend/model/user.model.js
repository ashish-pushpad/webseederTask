import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv'

dotenv.config();

const UserSchema = mongoose.Schema({
  _id: Number,
  name: {
    type: String,
    required: [true,"Name is required"],
    lowercase: true,
    trim: true,
  },
  email: {
    type: String,
    required: [true,"Email is required"],
    unique: true,
    trim: true
  },
   password: {
    type: String,
    required: [true,"Password is required"],
    trim: true
  },
  mobile: {
    type: String,
    required: [true,"Mobile is required"],
    maxlength: 10,
    minlength:10,
    trim: true
  },
  address: {
    type: String,
    required: [true,"Address is required"],
    trim: true,
    lowercase:true
  },
  city: {
    type: String,
    required: [true,"City is required"],
    trim: true,
    lowercase:true
  },
  gender: {
    type: String,
    required: [true,"Gender is required"],
    lowercase:true
  }, 
  token:String,
  role: String,
  status: Number,
  info: String
});

UserSchema.plugin(uniqueValidator);




UserSchema.methods.generateAccessToken = function (){
  // console.log("this is generateRefreshToken");
  let token= jwt.sign(
    {"_id":this._id},
    process.env.JWT_SECRET,
    {expiresIn: process.env.REFRESH_TOKEN_EXPIRY}
  )
  // console.log("this is refresh token"+token);
  return token;
}

//refresh token
UserSchema.methods.generateRefreshToken =function(){
  // console.log("this is generateAccssToken");
   const token= jwt.sign({
    _id:this._id,
    email:this.email,
    mobile:this.mobile,
    address:this.address
  },process.env.JWT_SECRET,{
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY
  });
  // console.log("this is token"+token);
  return token;
}


const User = mongoose.model('User',UserSchema);

export default User