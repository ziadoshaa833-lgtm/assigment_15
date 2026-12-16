import zod, {  ZodError, ZodType } from "zod"
import type,{Request,Response,NextFunction} from "express"
import { BadRequestException } from "../exciption/Erorr.exciptions"





type validationkey= keyof Request
type validationShema=Partial<Record<validationkey,ZodType>>


export const validation= (Schema:validationShema)=>{
    return ((req:Request,res:Response,next:NextFunction)=>{
        let validationError:{key:validationkey,issue:ZodError["issues"]}[]=[]
        for (const key of Object.keys(Schema) as validationkey[]){
            if (!Schema[key]) {
                continue;
            }
            const value= Schema[key].safeParse(req[key])//schema.body=req.body =save
            if (!value.success) {
                validationError.push({key,issue:value.error.issues})
                
            }
        }
        if (validationError.length>0) {
            throw new BadRequestException("validation Error",400,validationError)
        }
        next()
    })

}