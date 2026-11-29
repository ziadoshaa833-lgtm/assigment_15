import mongoose,{Types} from "mongoose";
import { IUser } from "../../Interface/Iuser.interface";
import { RoleEnums } from "../../enums/user.enum";
import { string } from "zod";






export const userSchema=new mongoose.Schema<IUser>({
   
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    Isverfied:{
        type:Boolean,
        default:false

    },
    age:{
        type:Number,
        
    },
    phone:{
        type:String
    },
    role:{
        type:String,
        enum:RoleEnums,
        default:RoleEnums.user

    },
    _id:{
        type:String

    }

})

export const usermodel= mongoose.model("user",userSchema)