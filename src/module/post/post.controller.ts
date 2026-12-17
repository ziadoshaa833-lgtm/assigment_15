import { Router } from "express";
import { Request,Response,NextFunction } from "express";
import { auth } from "../../common/middleware/auth.middleware";
import postservice from "./post.service";
import { successResponce } from "../../common/exciption/Success.responce";
import { IReq } from "../../common/Interface/Ireq.interface";
import { Types } from "mongoose";




const router=Router()


router.post("/createPost",auth, async (req:IReq,res:Response,next:NextFunction)=>{
    console.log(req.userid);
    let data=await postservice.CreatePost(req.body,new Types.ObjectId(req.userid))
    successResponce({res,message:"posted create",data:data})

})
router.get("/getallposts",auth,async (req:IReq,res:Response,next:NextFunction)=>{
    let data=await postservice.getallpost(req.userid as string)
    successResponce({res,message:"get posts",data:data})

})
router.get("/getpost/:id",auth,async (req:IReq,res:Response,next:NextFunction)=>{
    let data=await postservice.getpost(req.params.id as string)
    successResponce({res,message:"get post",data:data})
})

router.patch("/updatepost/:id",auth,async(req:IReq,res:Response,next:NextFunction)=>{
    let data=await postservice.updatepost(req.params.id as string,req.body )
    successResponce({res,message:"updated user",data:data})
})
router.delete("/deletepost/:id",auth,async(req:IReq,res:Response,next:NextFunction)=>{
    let data= await postservice.deletepost(req.params.id as string)
    successResponce({res,message:"delete post",data:data})
})

















export default router