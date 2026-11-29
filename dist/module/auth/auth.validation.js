"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginschema = exports.Signupschema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.Signupschema = {
    body: zod_1.default.object({
        name: zod_1.default.string(),
        email: zod_1.default.string().email(),
        password: zod_1.default.string().min(6),
        confirmpassword: zod_1.default.string().min(6),
        age: zod_1.default.number().min(10).max(50)
    }).superRefine((data, ctx) => {
        if (data.password != data.confirmpassword) {
            ctx.addIssue({
                code: "custom",
                message: "password not match confirm password"
            });
        }
    })
};
exports.loginschema = {
    body: zod_1.default.object({
        email: zod_1.default.string().email(),
        password: zod_1.default.string().min(6)
    })
};
