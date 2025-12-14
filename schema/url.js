import mongoose from "mongoose"



const urlschema=new mongoose.Schema({
    originalurl:{
        type:String,
        required:true,
        unique:true
    },
    shorturl:{
        type:String,
        required:true,
        unique:true
        
    }
})

export const url=mongoose.models.Url||mongoose.model("Url",urlschema)