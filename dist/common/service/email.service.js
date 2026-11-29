"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendemail = exports.transporter = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_service_1 = require("./env.service");
exports.transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: env_service_1.env.emailuser,
        pass: env_service_1.env.apppassword
    }
});
const sendemail = ({ to, subject, html }) => {
    exports.transporter.sendMail({
        from: "socailMediaApp@gmail.com",
        to,
        subject,
        html
    });
};
exports.sendemail = sendemail;
