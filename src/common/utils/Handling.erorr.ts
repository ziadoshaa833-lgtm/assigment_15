import { IError } from "../Interface/IError.interface";
import { env } from "../service/env.service";
import express from "express";








export const globalHandlingError=((err:IError,req:express.Request,res:express.Response,next:express.NextFunction)=>{
console.log(err);
let stack=env.Mood=="dev"?err.stack:null
const status=err.satatus ||500
//const extra=err.cause?err.cause.extra:null
res.status(status).json({message:err.message,cause:err.cause,stack:err.stack})
})
