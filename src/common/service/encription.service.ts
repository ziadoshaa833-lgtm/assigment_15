import bcrybt from "bcrypt"
import { env } from "./env.service"



export const generateHash= async ({plainText,Salt=env.SALT_Rounds as string}:{ plainText:string,Salt?:string})=>{
    let hashdata=await bcrybt.hash(plainText,Number(Salt))
    return hashdata

}

export const compareHash=async ({plainText,hashText}:{plainText:string,hashText:string})=>{
    return  await  bcrybt.compare(plainText,hashText)
}
