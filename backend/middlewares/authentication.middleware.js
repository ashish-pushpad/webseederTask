import jwt from "jsonwebtoken";
import dotnev from 'dotenv';


dotnev.config();

export const verifyAccessToken=async(req,res,next)=>{
  try{
 
    var accesstoken = req.cookies.accessToken;
    // accesstoken="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOjksImVtYWlsIjoidml2b2RhMDAxQGdtYWlsLmNvbSIsIm1vYmlsZSI6IjU2Nzg4OTg3NDUiLCJhZGRyZXNzIjoiamFuIGtpIGtpbWF0IGFwb24gc2Uga2FtIiwiaWF0IjoxNzQ0MjczNTk2LCJleHAiOjE3NDQ4NzgzOTZ9.bsZu5NdQDMLq9SliY1LcLEiqHQukowiMgZEZpP8HX6M";
    // console.log(accesstoken)
    if(!accesstoken){
    return  res.status(401).json({"message":"Unauthorized request","success":false});
    }
    const userId=jwt.verify(accesstoken,process.env.JWT_SECRET);
    // console.log(`this is verify token data ${userId}`);
    if(!userId){
     return res.status(401).json({"message":"Unathorized request","success":false});
    } 
    next(); 
  }
  catch(error){
    // console.log("im here")
   console.log(error);
   return res.status(500).json({'message':'internal server error','succes':false})
  }
}