import Router, { NextFunction,Request,Response } from 'express';
import userservice from './user.service';
import { successResponce } from '../../common/exciption/Success.responce';
import { IReq } from '../../common/Interface/Ireq.interface';
import { auth } from '../../common/middleware/auth.middleware';
import { BadRequestException } from '../../common/exciption/Erorr.exciptions';
import { ObjectId, Types } from 'mongoose';






const router=Router()

router.get("/get_user/:id",auth,async (req:Request,res:Response,next:NextFunction)=>{
     let data=await userservice.getMyProfile(req.params.id as string)
     successResponce({res,message:"get all user",data})
})

router.patch("/update_user/:id",auth,async (req:Request,res:Response,Next:NextFunction)=>{
    let data= await userservice.UpadteProfile(req.params.id as string,req.body)
    successResponce({res,message:"done_update",data})
})

router.post("/follow_user/:id",auth,async (req:IReq,res:Response,Next:NextFunction)=>{
    let data=await userservice.followUser(new Types.ObjectId(req.userid) , req.params.id as string)
    successResponce({res,message:"followed successfully",data})
})
router.post("/unfollow_user/:id",auth,async (req:IReq,res:Response,Next:NextFunction)=>{
    let data=await userservice.unfollowUser(new Types.ObjectId(req.userid) , req.params.id as string)
    successResponce({res,message:"unfollowed user",data})
})

router.get("/search",auth,async(req:IReq,res:Response,next:NextFunction)=>{
    const{q}=req.query
    if (typeof q!=="string") {
        throw new BadRequestException("SEARCH MUST  ME A STRING")
    }
    const result=await userservice.searchUser( new Types.ObjectId (req.userid),q,20)
    successResponce({res,message:"user not found",data:result})
})
router.get("/suggestion",async(req:IReq,res:Response,next:NextFunction)=>{
    let data=await userservice.suggestionsUser(new Types.ObjectId (req.userid) )
    successResponce({res,message:"suggestionsUser",data:data})
})




















export default router