"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const env_service_1 = require("./env.service");
const generateHash = async ({ plainText, Salt = env_service_1.env.SALT_Rounds }) => {
    let hashdata = await bcrypt_1.default.hash(plainText, Number(Salt));
    return hashdata;
};
exports.generateHash = generateHash;
const compareHash = async ({ plainText, hashText }) => {
    return await bcrypt_1.default.compare(plainText, hashText);
};
exports.compareHash = compareHash;
