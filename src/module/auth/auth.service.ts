


import { usermodel } from "../../common/database/model/user.model";
import { DataBaseReposatory } from "../../common/database/reposatory/database.reposatory";
import { BadRequestException, NotfoundException } from "../../common/exciption/Erorr.exciptions";
import { IUser } from "../../common/Interface/Iuser.interface";
import { sendemail } from "../../common/service/email.service";
import { compareHash, generateHash } from "../../common/service/encription.service";
import { redisService } from "../../common/service/redis.service";
import { generateToken } from "../../common/service/token.service";






export class AuthService{
    private Authreposatory:DataBaseReposatory<IUser>
    constructor(){
        this.Authreposatory=new DataBaseReposatory<IUser>(usermodel)
    }
   async login(body:IUser):Promise<{AccessToken:string,RefreshToken:string,message:string}>{
    let{email,password}=body
    let ExistsUser=await this.Authreposatory.findone({filter:{email}})
    if (!ExistsUser) {
         throw new BadRequestException("email not found")
    }
    if (!ExistsUser.Isverfied) {
        throw new BadRequestException("user not verfied")
    }
    let MatchedPassword= await compareHash({plainText:password,hashText:ExistsUser.password})
    if (!MatchedPassword) {
        throw new BadRequestException("password not match")
    }
    let {AccessToken,RefreshToken}=generateToken(ExistsUser) 
    return{message:"LOGIN",AccessToken,RefreshToken}
}



async signup(body:IUser){
    let {name,email,password,confarimpassword,age}=body
    let existUser=  await this.Authreposatory.findone({filter:{email}})
    if (!existUser) {
        throw new BadRequestException("user already exist")
    }
    let hashpassword= await generateHash({plainText:password})
    if (!hashpassword) {
        throw new BadRequestException("something went wrong")
    }
    let otp= Math.round(Math.random()*100000)
    let adduser=await this.Authreposatory.create({name,email,password:hashpassword,age})
    redisService.set(`${adduser.id}:otp`,(otp),60)
    await sendemail({to:adduser.email,subject:"signup",html:`<h1>${otp}</h1>`})
    return {message:"signup successfully ",adduser}
    }

    async getuserById(id:string){
        let user=await this.Authreposatory.findone({filter:{_id:id}})
        if (!user) {
            throw new NotfoundException("user not found")
        }
        return {message:"user found",user}


    }





}






const authservice=new AuthService()
export default authservice
