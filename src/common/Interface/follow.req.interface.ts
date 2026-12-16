import { Types } from "mongoose";
import { StatusEnum } from "../enums/user.enum";

export interface FollowRequestInterface{
    senderId:Types.ObjectId,
    status:StatusEnum


}