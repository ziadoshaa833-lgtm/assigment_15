import express from "express"
import authRouter from "./module/auth/auth.controller"
import { env } from "./common/service/env.service"
import { globalHandlingError } from "./common/utils/Handling.erorr"
import cors from "cors"
import rateLimit from "express-rate-limit"
import { databaseConnection } from "./common/database/connection"
import { redisService } from "./common/service/redis.service"
import userRouter from "./module/user/user.controller"
// import { gqlschema } from "./module/gql/schema.gql"
// import { createHandler } from "graphql-http/lib/use/express"
import postRouter from "./module/post/post.controller"
import commentRouter from "./module/comments/com.controller"











const app=express()
app.use(express.json())
app.use("/auth",authRouter)
app.use("/user",userRouter)
app.use("/post",postRouter)
app.use("/comment",commentRouter)
app.use(globalHandlingError)







const limit =rateLimit({
    windowMs:10*60*1000,
    limit:200,
    message:"too many request"
})
app.use(limit)
app.use(cors({
    origin:"*"
}))
//app.all('/graphql' , createHandler({schema:gqlschema}))




databaseConnection()
redisService.connect()



 





app.listen(env.port,()=>{
    console.log(`server is running  on port ${env.port}`);
    
})