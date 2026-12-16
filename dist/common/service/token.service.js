"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = exports.generateAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const Erorr_exciptions_1 = require("../exciption/Erorr.exciptions");
const env_service_1 = require("./env.service");
const generateAccessToken = (RefreshToken) => {
    let data = jsonwebtoken_1.default.decode(RefreshToken);
    let signture;
    let aud = "user";
    let refershsignture;
    if (!data) {
        throw new Erorr_exciptions_1.BadRequestException("token is not valid");
    }
    switch (data.aud) {
        case "admin":
            signture = env_service_1.env.adminsignture;
            refershsignture = env_service_1.env.adminRefreshsignture;
            aud = "admin";
            break;
        default:
            signture = env_service_1.env.usersignture;
            refershsignture = env_service_1.env.userRefreshsignture;
            aud = "user";
    }
    let decodedRefreshToken = jsonwebtoken_1.default.verify(RefreshToken, refershsignture);
    let AccessToken = jsonwebtoken_1.default.sign({ id: decodedRefreshToken.id }, signture, { expiresIn: "30 min", audience: aud });
    return AccessToken;
};
exports.generateAccessToken = generateAccessToken;
const generateToken = (user) => {
    let aud = "user";
    let signture;
    let refereshsignture;
    switch (user.role) {
        case "admin":
            signture = env_service_1.env.adminsignture;
            refereshsignture = env_service_1.env.adminRefreshsignture;
            aud = "admin";
            break;
        default:
            signture = env_service_1.env.usersignture;
            refereshsignture = env_service_1.env.userRefreshsignture;
            aud = "user";
    }
    let AccessToken = jsonwebtoken_1.default.sign({ id: user._id }, signture, { expiresIn: "30m", audience: aud });
    let RefreshToken = jsonwebtoken_1.default.sign({ id: user._id }, refereshsignture, { expiresIn: "1y", audience: aud });
    return { AccessToken, RefreshToken };
};
exports.generateToken = generateToken;
