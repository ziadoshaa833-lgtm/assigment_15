
import mongoose from "mongoose"
import {env} from "../service/env.service"



export const databaseConnection=()=>{
    // console.log(env.DATABASE_URI)
    mongoose.connect(env.DATABASE_URI as string).then(()=>{
        console.log("DATABASE CONNECTED");
    }).catch((err)=>{
        console.log(err);
        
    })
}