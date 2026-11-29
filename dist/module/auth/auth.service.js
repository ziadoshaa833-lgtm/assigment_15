"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const user_model_1 = require("../../common/database/model/user.model");
const database_reposatory_1 = require("../../common/database/reposatory/database.reposatory");
const Erorr_exciptions_1 = require("../../common/exciption/Erorr.exciptions");
const email_service_1 = require("../../common/service/email.service");
const encription_service_1 = require("../../common/service/encription.service");
const redis_service_1 = require("../../common/service/redis.service");
const token_service_1 = require("../../common/service/token.service");
class AuthService {
    Authreposatory;
    constructor() {
        this.Authreposatory = new database_reposatory_1.DataBaseReposatory(user_model_1.usermodel);
    }
    async login(body) {
        let { email, password } = body;
        let ExistsUser = await this.Authreposatory.findone({ filter: { email } });
        if (!ExistsUser) {
            throw new Erorr_exciptions_1.BadRequestException("email not found");
        }
        if (!ExistsUser.Isverfied) {
            throw new Erorr_exciptions_1.BadRequestException("user not verfied");
        }
        let MatchedPassword = await (0, encription_service_1.compareHash)({ plainText: password, hashText: ExistsUser.password });
        if (!MatchedPassword) {
            throw new Erorr_exciptions_1.BadRequestException("password not match");
        }
        let { AccessToken, RefreshToken } = (0, token_service_1.generateToken)(ExistsUser);
        return { message: "LOGIN", AccessToken, RefreshToken };
    }
    async signup(body) {
        let { name, email, password, confarimpassword, age } = body;
        let existUser = await this.Authreposatory.findone({ filter: { email } });
        if (!existUser) {
            throw new Erorr_exciptions_1.BadRequestException("user already exist");
        }
        let hashpassword = await (0, encription_service_1.generateHash)({ plainText: password });
        if (!hashpassword) {
            throw new Erorr_exciptions_1.BadRequestException("something went wrong");
        }
        let otp = Math.round(Math.random() * 100000);
        let adduser = await this.Authreposatory.create({ name, email, password: hashpassword, age });
        redis_service_1.redisService.set(`${adduser.id}:otp`, (otp), 60);
        await (0, email_service_1.sendemail)({ to: adduser.email, subject: "signup", html: `<h1>${otp}</h1>` });
        return { message: "signup successfully ", adduser };
    }
    async getuserById(id) {
        let user = await this.Authreposatory.findone({ filter: { _id: id } });
        if (!user) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return { message: "user found", user };
    }
}
exports.AuthService = AuthService;
const authservice = new AuthService();
exports.default = authservice;
