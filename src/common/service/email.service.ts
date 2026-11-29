import nodemailer from "nodemailer";
import { env } from "./env.service";







export const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:env.emailuser,
        pass:env.apppassword

    }

})



export const sendemail=({to,subject,html}:{to:string,subject:string,html:string})=>{
    transporter.sendMail({
        from:"socailMediaApp@gmail.com",
        to,
        subject,
        html
    })
}