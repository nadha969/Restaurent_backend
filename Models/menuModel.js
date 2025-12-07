const mongoose=require('mongoose')
const menuSchema=new mongoose.Schema({
    itemName:{
        type:String,
        required:true
    },
    itemImage:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    userId:{
        type:String,
        required:true
    }

    
})
const menu=mongoose.model("menu",menuSchema)
module.exports=menu