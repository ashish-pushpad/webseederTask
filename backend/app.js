import express from "express" ;
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import cookieParser from 'cookie-parser'; 
import connectDb from "./connection.js"


const app=express()
dotenv.config()

app.use(express.json()); 
app.use(bodyParser.urlencoded({extended:true})); 
app.use(cookieParser()); 

import User from "./routers/user.router.js"
import Product from "./routers/product.router.js";
 
app.get("/",(req,res)=>{
    res.send("app is working")
})
app.use("/user",User);
app.use("/product",Product)

app.use(cors({
    origin: process.env.APP_URI, 
    credentials: true  ,      
}));


connectDb().then(()=>{
app.listen(process.env.PORT||3001,()=>{
    console.log("server is listing on the port "+process.env.PORT)
})

}).catch((e)=>{
    console.log("error to connect the db ",e)
})