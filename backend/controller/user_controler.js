import User from "../model/user.model.js";
import bcrypt from 'bcrypt'
import rs from "randomstring";
import dotenv from 'dotenv';
import jwt from "jsonwebtoken";


dotenv.config();

export const save = async (req, res) => {
  // console.log("this is body",req.body);
  // console.log("this is processn ",process.env.BCRYPT_SALTROUND);
  const saltRound = Number(process.env.BCRYPT_SALTROUND);
  // console.log(typeof(saltRound));
  // const {name,email,password,address,city,gender,mobile,token}=req.body ;
  try {
    var userlist = await User.find(); 
    var length = userlist.length;
    var _id = length == 0 ? 1 : userlist[length - 1]._id + 1
    let userdetails = { ...req.body, "_id": _id, "role": "user", "status": 0, "info": Date() }
    userdetails.password = await bcrypt.hash(userdetails.password, saltRound)
    let responce = await User.create(userdetails);
    if (responce) {
      res.status(201).json({ "status": true });
    }
    else {
      res.status(500).json("Enternal Server Error");
    }
  } catch (error) {
    console.log("this is error at fetch ",error.message);
    res.status(500).json({ "status": false });
  }
}

export const login = async (req, res) => {
  // console.log(req.body);
  try {
    let { email } = req.body;
    let userPassword = req.body.password;
    // console.log("this is email ", email + "this is pass "+userPassword);
    const user_input = { email, "status": 1 };
    // console.log(user_input);
    const userdata = await User.findOne(user_input);
    // console.log("fisst user data ",userdata);


    if (userdata) {
      const hashPassword = userdata.password;
      // const payload = userdata[0].email;
      await bcrypt.compare(userPassword, hashPassword, (err, isMatch) => {
        if (err) {
          console.log('bcryt error ', err);
          res.status(500).json({ "message": "somthing went wrong", 'success': false });
        }
        else {
          if (isMatch) {
            const key = rs.generate(50);

            const accessToken = userdata.generateAccessToken();
            // console.log(accessToken);
            const refreshToken = userdata.generateRefreshToken();
            const option = {
              path: '/',
              httpOnly:true,   
              secure:true,
              sameSite: "Lax" 
            }
            
            
            //  console.log("this is accesstoken "+accessToken);
            //  console.log("this is refresh token "+refreshToken);
            res.setHeader('Access-Control-Allow-Credentials', 'true');
            res.cookie('accessToken', accessToken, option)
            res.cookie('refreshToken', refreshToken, option)
            res.status(200)
            res.json({ "token": key, "userdetails": userdata });
          }
          else {
            res.status(403).json({ 'message': "Wrong Password", 'success': false })
          }
        }
      });
    }
    else {
      // const nonverify = { ...req.body }
      const userdata = await User.findOne({ email });
      // console.log(userdata);
      // console.log("this is user data " + userdata.password);
      let tictalk = userdata.password;
      // console.log(" and this is hashpassword " + tictalk);
      await bcrypt.compare(userPassword, tictalk, (err, isMatch) => {
        if (err) {
          // console.log("this in the bcrypt");
          res.status(500).json({ 'message': "internal error", 'success': false });
          console.log("bcrypt error ", err);
        }
        else {
          if (isMatch) {
            res.status(400).json({ "message": "Email is not verify" });
          }
          else {
            res.status(403).json({ "message": "Wrong password", 'success': false });
          }
        }
      });
    }
  }
  catch (error) {
    res.status(500).json(error);
    console.log("this is error at login ",error);
  }
}


export const logOut=async(req,res)=>{
    //  console.log("this is logout ")
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    path: '/',
  });

  res.clearCookie('accessToken', {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    path: '/',
  });
  
res.status(200).json({"message":"Logout succesfully","success":true});

}


export const generateNewAccessToken = async (req,res)=>{
   try{  
   
    // console.log(req.cookies.refreshToken) ;
  const refreshToken=req.cookies.refreshToken ;
  if(!refreshToken){
    return res.status(403).json({"message":'Invalid or expired refresh token'});
}
  const isMatch =jwt.verify(refreshToken,process.env.JWT_SECRET);
  console.log(`this is the jwt verify data ${isMatch}`);
  if(!isMatch){
      return res.status(403).json({"message":'Invalid or expired refresh token'});
  }

  const user = await User.findOne(isMatch._id); 
   console.log(user);
  if(user){
    const option = {
      path: '/',
      httpOnly:true,   
      secure:true,
      sameSite: "Lax" 
    }
    const accessToken= user.generateAccessToken();
    res.cookie('accessToken', accessToken, option);
    res.status(200).json({"message":"successfully set accesToken"});
  }

}
catch(err){
  console.log(err);
  res.status(500).json({"message":"internal server error"});
} 
      
}


// npm install mongodb
//mongodb+srv://Ashish:<db_password>@tender-cluster.0vaviwt.mongodb.net/?retryWrites=true&w=majority&appName=Tender-Cluster