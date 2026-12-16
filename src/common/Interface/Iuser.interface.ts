import { ObjectId, Types } from "mongoose"
import { StatusEnum } from "../enums/user.enum"






export interface IUser{
    name:string,
    email:string,
    password:string,
    confirmpassword?:string |undefined,
    Isverfied?:boolean,
    age?:number |undefined,
    phone?:string
    role?:string 
    _id?:ObjectId | string 
    following?:Types.ObjectId[]
    followers?:Types.ObjectId[]
    status?:StatusEnum
    isprivate?:Boolean
    uniqename?:string
    username?:string
    followRequest?:[{senderId:Types.ObjectId,
                    status:StatusEnum}]

    
}