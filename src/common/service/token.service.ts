import jwt, { JwtPayload } from "jsonwebtoken"
import { BadRequestException } from "../exciption/Erorr.exciptions";
import { env } from "./env.service";
import { IUser } from "../Interface/Iuser.interface";







export const generateAccessToken=(RefreshToken:string)=>{
    let data=jwt.decode(RefreshToken)as JwtPayload
    let signture:string;
    let aud:string="user";
    let refershsignture :string;
    if(!data){
        throw new BadRequestException("token is not valid")
    }
    switch(data.aud){
        case "admin":
        signture =env.adminsignture as string
        refershsignture=env.adminRefreshsignture as string
        aud="admin"
        break;
        default:
        signture=env.usersignture as string
        refershsignture=env.userRefreshsignture as string
        aud="user"
    }
    let decodedRefreshToken=jwt.verify(RefreshToken,refershsignture) as JwtPayload
    let AccessToken=jwt.sign({id:decodedRefreshToken.id},signture,{expiresIn:"30 min",audience:aud}) 
    return AccessToken 

}

export const generateToken=(user:IUser)=>{
    let aud:string="user"
    let signture:string;
    let refereshsignture:string
    switch(user.role){
        case "admin":
            signture=env.adminsignture as string 
            refereshsignture=env.adminRefreshsignture as string 
            aud="admin"
            break;
            default:
             signture=env.usersignture as string
             refereshsignture=env.userRefreshsignture as string 
             aud="user"  
    } 
    
             let AccessToken=jwt.sign({id:user._id},signture,{expiresIn:"30m",audience:aud}) 
             let RefreshToken=jwt.sign({id:user._id},refereshsignture,{expiresIn:"1y",audience:aud}) 
             return {AccessToken,RefreshToken}
            
    }


