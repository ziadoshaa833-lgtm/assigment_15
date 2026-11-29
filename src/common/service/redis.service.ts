import { createClient, RedisClientType } from "redis";
import { env } from "./env.service";
import { keyof } from "zod";



export class RedisService{
    private client:RedisClientType
    constructor(){
        this.client=createClient({
            url:env.redis_url as string
        })
        this.handlConnection()
    }
    handlConnection(){
        this.client.on("error" ,(error)=>{
            console.log(error);
            
        })
    }
    connect(){
        this.client.connect()
        console.log("REDIS CONNECTED");
        
    }
    get(key:string){
        return this.client.get(key)
    }
    
    set(key:string,value:number,EX:number){
        return this.client.set(key,value,{EX:EX})
    }

    del(key:string){
         return this.client.del(key)
    }

    exists(key:string){
        return this.client.exists(key)
    }

    ttl(key:string){
        return this.client.ttl(key)
    }

    incr(key:string){
        return this.client.incr(key)
    }

    decr(key:string){
        return this.client.decr(key)
    }










}

export const redisService=new RedisService()