import { name } from "nodemailer/lib/package-info.js"
import z, { email, string } from "zod"





export const Signupschema={
    body:z.object({
        name:z.string(),
        email:z.string().email(),
        password:z.string().min(6),
        confirmpassword:z.string().min(6),
        age:z.number().min(10).max(50)
    }).superRefine((data,ctx)=>{
        if(data.password!=data.confirmpassword){
            ctx.addIssue({
                code:"custom",
                message:"password not match confirm password"
                
            })
        }

    }) 
}

export const loginschema={
    body:z.object({
        email:z.string().email(),
        password:z.string().min(6)
    })
}