import express from "express"
import { IResponce } from "../Interface/responce.interface"


export const successResponce=({res,message="done",status=200,data}:IResponce)=>{
    res.status(status).json({message,data})


}