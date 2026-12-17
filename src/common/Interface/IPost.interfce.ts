import { Types } from "mongoose"
import { Rection } from "../enums/enum.rection"




export interface Ipost{
    content:string |undefined,
    reaction?:Rection,
    creatorId:Types.ObjectId |undefined,
    comments?:String|undefined,
    replay?:Types.ObjectId,
    share?:number,
    Draft?:boolean,
    Archive?:boolean,
    blookComments?:boolean,
    hideReaction?:boolean,
    hideshare?:boolean,
    mention?:Types.ObjectId,
    attachment?:string,
    
}

