import mongoose from "mongoose";

const ProductSchema=mongoose.Schema({
    _id:Number,
    title:{
        type:String,
        lowercase:true,
        trim:true,
        require:[true,'Title Name is require']
    },
    c_name:{
        trim:true,
        lowercase:true,
        require:[true,'Category Name is require'],
        type:String,
    },
    subcategory_name:{
        type:String,
        lowercase:true,
        require:[true,'Sub cate Name is require'],
        trim:true,
    },
   icon:{
        type:String,
        trim:true,
        lowercase:true,
        require:[true,'Tender Icon Name is require']
    },
    discription:{
        type:String,
        lowercase:true,
        trim:true,     
    },
    orderby:{
        type:String,
        trim:true,
        require:[true,'Expiry date is require ']
    },
    price:{
        type:Number,
        require:[true,'Please provide the Base Price']
    },
    isDeliverd: {
        type: Boolean,
        default: false
      },
    uid:String,
    info:String
},{timestamps:true});

const Product=mongoose.model('Product',ProductSchema);
// console.log(TenderSchemaModel);

export default Product;