import type,{ Request } from "express"



 export interface IReq extends Request {
    userid?:string 
}
 