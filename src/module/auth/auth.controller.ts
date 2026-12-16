import {  Router } from "express";
import  {Request,NextFunction,Response}from "express"
import { validation } from "../../common/service/validiaion.service";
import { loginschema, Signupschema } from "./auth.validation";
import authservice from "./auth.service";
import { successResponce } from "../../common/exciption/Success.responce";
import { IReq } from "../../common/Interface/Ireq.interface";
import { auth } from "../../common/middleware/auth.middleware";







const router =Router()

router.post("/LOGIN",validation(loginschema),async (req:Request,res:Response):Promise<void> =>{
   let data=await authservice.login(req.body)
   let{AccessToken,RefreshToken,message}=data
   successResponce({res,message:message,data})

})
router.post("/signup",validation(Signupschema),async (req:Request,res:Response)=>{
   let data= await authservice.signup(req.body)
   successResponce({res,message:"signup",data})
})

router.get("/get_user",auth, async (req:IReq,res:Response,next:NextFunction)=>{
   let data=await authservice.getuserById(req.userid as string)
   successResponce({res,message:"get all user",data})
})

router.get("/verfiy/:token",async (req:Request,res:Response,next:NextFunction)=>{
   let data=await authservice.verfiy(req.params.token)
   successResponce({res,message:"verfiy user",data})
})












export default router