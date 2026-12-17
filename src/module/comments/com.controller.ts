import {  Router } from "express";
import { auth } from "../../common/middleware/auth.middleware";
import { Request ,Response,NextFunction} from "express";
import commentService from "./com.service";
import { IReq } from "../../common/Interface/Ireq.interface";
import { Types } from "mongoose";
import { success } from "zod";
import { successResponce } from "../../common/exciption/Success.responce";

const router=Router()



router.post("/create_comment",auth, async (req:IReq,res:Response,next:NextFunction)=>{
    let data= await commentService.createComment(req.body, new Types.ObjectId (req.userid) )
    successResponce({res,message:"comment dane",data:data})
    
})
router.get("/getallcomments",auth,async (req:IReq,res:Response,next:NextFunction)=>{
    let data=await commentService.getallcomments(req.userid as string)
    successResponce({res,message:"get posts",data:data})

})
router.get("/getcomment/:id",auth,async (req:IReq,res:Response,next:NextFunction)=>{
    let data=await commentService.getcomment(req.params.id as string)
    successResponce({res,message:"get post",data:data})
})

router.patch("/updatecomment/:id",auth,async(req:IReq,res:Response,next:NextFunction)=>{
    let data=await commentService.updatecomment(req.params.id as string,req.body )
    successResponce({res,message:"updated comment",data:data})
})
router.delete("/deletecomment/:id",auth,async(req:IReq,res:Response,next:NextFunction)=>{
    let data= await commentService.deletecomment(req.params.id as string)
    successResponce({res,message:"delete comment",data:data})
})


















export default router






















