"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_service_js_1 = require("../service/env.service.js");
const Erorr_exciptions_js_1 = require("../exciption/Erorr.exciptions.js");
const auth = (req, res, next) => {
    const authheaders = req.headers.authorization;
    if (!req.headers.authorization) {
        throw new Erorr_exciptions_js_1.BadRequestException("Token not found");
    }
    let [flag, token] = req.headers.authorization.split(" ");
    if (!token) {
        throw new Erorr_exciptions_js_1.BadRequestException("token not found");
    }
    switch (flag) {
        case "Basic":
            const Basicdata = Buffer.from(token, "base64").toString();
            let [email, password] = Basicdata.split(":");
            console.log({ email, password });
            break;
        case "Bearer":
            let decoded = jsonwebtoken_1.default.decode(token);
            let signture;
            switch (decoded.aud) {
                case "admin":
                    signture = env_service_js_1.env.adminsignture;
                    break;
                default:
                    signture = env_service_js_1.env.usersignture;
                    break;
            }
            let decodeddata = jsonwebtoken_1.default.verify(token, signture);
            if (decodeddata) {
                req.userid = decodeddata.id;
                next();
            }
            else {
                throw new Erorr_exciptions_js_1.BadRequestException("invalid token");
            }
        default:
    }
};
exports.auth = auth;
