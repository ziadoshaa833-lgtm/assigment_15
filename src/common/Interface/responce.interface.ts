
import express from "express"


export interface IResponce{
    res:express.Response,
    message:string,
    status?:number,
    data?:unknown
}