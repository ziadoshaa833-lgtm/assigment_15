


import { OAuth2Client, TokenPayload } from "google-auth-library";
import { usermodel } from "../../common/database/model/user.model";
import { DataBaseReposatory } from "../../common/database/reposatory/database.reposatory";
import { BadRequestException, NotfoundException } from "../../common/exciption/Erorr.exciptions";
import { IUser } from "../../common/Interface/Iuser.interface";
import { sendemail } from "../../common/service/email.service";
import { compareHash, generateHash } from "../../common/service/encription.service";
import { redisService } from "../../common/service/redis.service";
import jwt, { JwtPayload } from "jsonwebtoken"
import { generateToken} from "../../common/service/token.service";






export class AuthService{
    private Authreposatory:DataBaseReposatory<IUser>
    constructor(){
        this.Authreposatory=new DataBaseReposatory<IUser>(usermodel)
    }
  



   async signup(body:IUser){
    let {name,email,password,confirmpassword,age}=body
    let existUser=  await this.Authreposatory.findone({filter:{email}})
    if (existUser) {
        throw new BadRequestException("user already exist")
    }
    let hashpassword= await generateHash({plainText:password})
    if (!hashpassword) {
        throw new BadRequestException("something went wrong")
    }
    let otp= Math.round(Math.random()*100000)
    let adduser=await this.Authreposatory.create({name,email,password:hashpassword,age})
    let adduserjson=adduser.toJSON()
    redisService.set(`${adduser.id}:otp`,(otp),60)
    let token=generateToken(adduser)
    let html=`<h1>${otp}</h1><a href="http://localhost:3008/auth/verfiy/${token.RefreshToken}">click here to verfiy</a>`

    await sendemail({to:adduser.email,subject:"signup",html:html})
    return {message:"signup successfully ",adduserjson}
    }
    

    async login(body:IUser):Promise<{AccessToken:string,RefreshToken:string,message:string}>{
    let{email,password}=body
    let ExistsUser=await this.Authreposatory.findone({filter:{email}})
    if (!ExistsUser) {
         throw new BadRequestException("email not found")
    }
    // if (!ExistsUser.Isverfied) {
    //     throw new BadRequestException("user not verfied",400)
    // }
    let MatchedPassword= await compareHash({plainText:password,hashText:ExistsUser.password})
    if (!MatchedPassword) {
        throw new BadRequestException("password not match")
    }
    let {AccessToken,RefreshToken}=generateToken(ExistsUser) 
    return{message:"LOGIN",AccessToken,RefreshToken}
    }


    async getuserById(id:string){
        let user=await this.Authreposatory.findone({filter:{_id:id}})
        if (!user) {
            throw new NotfoundException("user not found")
        }
        return {message:"user found",user}
    }


    async verfiy(params:any){
        let {token}=params
        let decoded=jwt.decode(token) as JwtPayload
        if(!decoded || !decoded?.id){
            throw new BadRequestException("invalid token ")
        }
        let user =await this.Authreposatory.update({filter:{_id:decoded.id},update:{Isverfied:true}})
        return {message:"user verified",user}
    }
    



    }









    // async verifyGoogleId(TokenId:string){
    //     const client=new OAuth2Client()
    //     const ticket=await client.verifyIdToken({idToken:TokenId,audience:"YOUR_CLIENT_ID"})
    //     const  payload=ticket.getPayload()
    //     if (!payload) {
    //         throw new BadRequestException("invalid token")
    //     }
    //     if (!payload.email_verified) {
    //         throw new BadRequestException("email not verified")
    //     }
    //     return {message:"google id verified",payload}
    // }




    // async loginWithGoogle({IdToken}: {IdToken: string},issue: string){
    //     let {payload:TokenPayload}=await this.verifyGoogleId(IdToken)
    //     let {email,first_name,last_name,picture}=payload
        
    //     let user=await this.Authreposatory.findone({filter:{email}})
    //     if(user){
    //         let {AccessToken,RefreshToken}=generateToken(user.id.toString(),)
    //         return {message:"login with google",AccessToken,RefreshToken}
    //     }

//   }
 //}







const authservice=new AuthService()
export default authservice
