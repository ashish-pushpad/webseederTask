// import '../connection.js';
import Product from '../model/product.model.js';
import rs from 'randomstring'
import url from 'url';
import path from 'path';


const __dirname= url.fileURLToPath(new URL('.',import.meta.url)); // here the mete import the file location with all the details and fiel url to pate convet the location in the simple path


export const save =async(req,res)=>{

    const {uid,orderby,discription,subcategory_name,c_name,baseprice,title}=req.body;
    const file_info=req.files.file; 
   if(!uid|| !expdate|| !discription|| !subcategory_name|| !c_name ||!baseprice || !title || !file_info){
    res.status(400).json({"message":"All Credentials Are Require","success":false});
    return 
   }

const product_data= await Tender.find();
const l=product_data.length;
const _id= l==0?1:product_data[l-1]._id+1;
// console.log(__dirname);
try{
    // console.log(req.body);
    // console.log(req.file);

const  product_icon_name=`${rs.generate()}-${Date.now()}-${file_info.name}`;
// console.log(tendericon_name);
const filepath=path.join(__dirname,'../../webseeder/public/uploads', tendericon_name)
const user_input = {...req.body,"icon":product_icon_name,"_id":_id,info:Date()} 
// console.log(user_input);
const isSave= await Tender.create(user_input);
if(isSave){

    file_info.mv(filepath);
    res.status(201).json({'message':'Date insert successfully'});
}
}
catch(e){
    console.log(e);
    res.status(500).json({'message':'something is wrong in the server controller'})
}
}

export const fetch = async (req,res)=>{

    // console.log(req)
    // console.log(req.query);
    try{
        const user_input=req.query.condition_obj;
        // console.log(user_req)
        if(!user_req){
          user_input={};
        }

    // console.log(user_input);
    const fetch_data= await Product.find(user_input);
    if(fetch_data.length!=0){
        res.status(200).json(fetch_data);
    }
    else{
        res.status(404).json({"message":"data not found"});
    }
   }
   catch(error){
    res.status(500).json({"message":"Something went wrong"});
    console.log(error);
   }
}

