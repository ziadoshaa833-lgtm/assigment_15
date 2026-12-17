import mongoose, { Types } from "mongoose";
import { Ipost } from "../../Interface/IPost.interfce";
import { Rection } from "../../enums/enum.rection";








export const postschema=new mongoose.Schema<Ipost>({
    content:{
        type:String,
        required:true,
        trim:true
    },
    reaction:{
        type:Types.ObjectId,
        ref:"user",
        enum:Rection
    },
    creatorId:{
        type:Types.ObjectId,
        required:true,
        ref:"user",
        unique:true

    },
    comments:{
        type:String,
        required:true

    },
    replay:{
        type:Types.ObjectId,
        ref:"comments"
    },
    share:{
        type:Number,
        default:0
    },
    Draft:{
        type:Boolean,
        default:false
    },
    Archive:{
        type:Boolean,
        default:false

    },
    blookComments:{
        type:Boolean,
        default:false
    },
    hideReaction:{
        type:Boolean,
        default:false
    },
    hideshare:{
        type:Boolean,
        default:false
    },
    mention:{
        type:Types.ObjectId,
        ref:"user"
    },
    attachment:{
        type:String,
        
    }
    
},{ timestamps:true,}

)


export const Postmodel=mongoose.model<Ipost>("post",postschema)