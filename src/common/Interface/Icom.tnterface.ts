
import mongoose from "mongoose"
import { Types } from "mongoose";







export interface Icom{
    postId:Types.ObjectId,
    creatorId: Types.ObjectId,
    content:string,
    replay?:Types.ObjectId,

}

