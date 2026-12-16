import mongoose,{Types} from "mongoose";
import { IUser } from "../../Interface/Iuser.interface";
import { RoleEnums, StatusEnum } from "../../enums/user.enum";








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
    following:[{
        type:Types.ObjectId,
        ref:"user",
        default:[]
        
    }],
    followers:[{
        type:Types.ObjectId,
        ref:"user",
        default:[]
    }],
    _id:{
        type:Types.ObjectId,
        default:()=>new Types.ObjectId()

    },
    isprivate:{
        type:Boolean,
        default:false
    },
    followRequest:[{
        senderId:{type:mongoose.Schema.ObjectId,ref:"user"},
        status:{type:String,enum:Object.values(StatusEnum),default:StatusEnum.pending},
        
    }],
     

}
 
)
console.log(StatusEnum.pending)
export const usermodel= mongoose.model("user",userSchema)