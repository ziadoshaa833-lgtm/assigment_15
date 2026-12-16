import jwt, { JwtPayload } from "jsonwebtoken"
import { env } from "../service/env.service.js"
import { BadRequestException } from "../exciption/Erorr.exciptions.js"
import { NextFunction,Response } from "express"
import { IReq } from "../Interface/Ireq.interface.js"





export const auth=(req:IReq,res:Response,next:NextFunction)=>{
    const authheaders=req.headers.authorization
    if (!req.headers.authorization) {                       
        throw  new BadRequestException("Token not found")
        
    }
   let[flag,token]=req.headers.authorization.split(" ") 
   if (!token) {
    throw new BadRequestException("token not found")
   }
   switch (flag) {
    case "Basic":
        const Basicdata=Buffer.from(token,"base64").toString() 
        let[email,password]=Basicdata.split(":")
    
        console.log({email,password});
            break;
        case "Bearer":
            let decoded=jwt.decode(token) as JwtPayload
            let signture :string
            switch (decoded.aud) {
                case "admin":
                    signture=env.adminsignture as string
                    break;
                default:
                    signture=env.usersignture as string
                    break;
            }
            let decodeddata=jwt.verify(token,signture) as JwtPayload
            if(decodeddata){
                req.userid=decodeddata.id
             next()
            }else{
                throw new BadRequestException("invalid token")
            }
            default:

        }
        
    }
    