"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const user_model_1 = require("../../common/database/model/user.model");
const database_reposatory_1 = require("../../common/database/reposatory/database.reposatory");
const Erorr_exciptions_1 = require("../../common/exciption/Erorr.exciptions");
const email_service_1 = require("../../common/service/email.service");
const encription_service_1 = require("../../common/service/encription.service");
const redis_service_1 = require("../../common/service/redis.service");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const token_service_1 = require("../../common/service/token.service");
class AuthService {
    Authreposatory;
    constructor() {
        this.Authreposatory = new database_reposatory_1.DataBaseReposatory(user_model_1.usermodel);
    }
    async signup(body) {
        let { name, email, password, confirmpassword, age } = body;
        let existUser = await this.Authreposatory.findone({ filter: { email } });
        if (existUser) {
            throw new Erorr_exciptions_1.BadRequestException("user already exist");
        }
        let hashpassword = await (0, encription_service_1.generateHash)({ plainText: password });
        if (!hashpassword) {
            throw new Erorr_exciptions_1.BadRequestException("something went wrong");
        }
        let otp = Math.round(Math.random() * 100000);
        let adduser = await this.Authreposatory.create({ name, email, password: hashpassword, age });
        let adduserjson = adduser.toJSON();
        redis_service_1.redisService.set(`${adduser.id}:otp`, (otp), 60);
        let token = (0, token_service_1.generateToken)(adduser);
        let html = `<h1>${otp}</h1><a href="http://localhost:3008/auth/verfiy/${token.RefreshToken}">click here to verfiy</a>`;
        await (0, email_service_1.sendemail)({ to: adduser.email, subject: "signup", html: html });
        return { message: "signup successfully ", adduserjson };
    }
    async login(body) {
        let { email, password } = body;
        let ExistsUser = await this.Authreposatory.findone({ filter: { email } });
        if (!ExistsUser) {
            throw new Erorr_exciptions_1.BadRequestException("email not found");
        }
        // if (!ExistsUser.Isverfied) {
        //     throw new BadRequestException("user not verfied",400)
        // }
        let MatchedPassword = await (0, encription_service_1.compareHash)({ plainText: password, hashText: ExistsUser.password });
        if (!MatchedPassword) {
            throw new Erorr_exciptions_1.BadRequestException("password not match");
        }
        let { AccessToken, RefreshToken } = (0, token_service_1.generateToken)(ExistsUser);
        return { message: "LOGIN", AccessToken, RefreshToken };
    }
    async getuserById(id) {
        let user = await this.Authreposatory.findone({ filter: { _id: id } });
        if (!user) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return { message: "user found", user };
    }
    async verfiy(params) {
        let { token } = params;
        let decoded = jsonwebtoken_1.default.decode(token);
        if (!decoded || !decoded?.id) {
            throw new Erorr_exciptions_1.BadRequestException("invalid token ");
        }
        let user = await this.Authreposatory.update({ filter: { _id: decoded.id }, update: { Isverfied: true } });
        return { message: "user verified", user };
    }
}
exports.AuthService = AuthService;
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
const authservice = new AuthService();
exports.default = authservice;
