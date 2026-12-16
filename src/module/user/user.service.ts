import { DataBaseReposatory } from "../../common/database/reposatory/database.reposatory";
import { usermodel } from "../../common/database/model/user.model";
import { IUser } from "../../common/Interface/Iuser.interface";
import { BadRequestException, NotfoundException } from "../../common/exciption/Erorr.exciptions";
import { Types } from "mongoose";
import { IReq } from "../../common/Interface/Ireq.interface";
import {  FollowRequestInterface } from "../../common/Interface/follow.req.interface";
import { StatusEnum } from "../../common/enums/user.enum";










export class UserService {
    private userreposatory:DataBaseReposatory<IUser>
    constructor(){
        this.userreposatory=new DataBaseReposatory<IUser>(usermodel)
    }

    async getMyProfile(id:string){
        console.log("id",id)
        let client=await this.userreposatory.findById({id})
        console.log(client);
        
        if(!client){
            throw new NotfoundException("user not found")
        }
        return client;

    }

    async UpadteProfile(id:string,body:IUser){
        let {name,email,age}=body
        let user= await this.userreposatory.findByIdAndUpdate({id,update:{name,email,age},options:{}})
        console.log(user);
        
        if(!user){
            throw new NotfoundException("user not found")

        }
       return user

    }

    async followUser(userId:Types.ObjectId, targetuser:string) {

    if (userId._id.toString()===targetuser) {
        throw new BadRequestException(" u Cannot follow yourself");
    }
    const user = await this.userreposatory.findById({id:userId});

    const client = await this.userreposatory.findById({id:targetuser});

    if (!client) {
        throw new BadRequestException("User not found");
    }
    if(user?.following?.includes(new Types.ObjectId(targetuser))){
        throw new BadRequestException("Already follwoing this user")


    }
    if (client.isprivate) {
        const existingReq=client.followRequest?.find((item:FollowRequestInterface)=>{
            item.senderId.toString()===userId._id.toString()
        })
        if (existingReq) {
            throw new BadRequestException("follow request already sent ")
        }
        await this.userreposatory.findByIdAndUpdate({id:targetuser,update:{
            $addToSet:{
                followRequest:{
                    senderId:userId._id,
                    status:StatusEnum.pending
                }
            },
           
        }}
        
    )
     return {status:"pending",message:"followed request send"}
    }
    await Promise.all([
    this.userreposatory.findByIdAndUpdate({id:userId,
        update:{$addToSet:{
            following:new Types.ObjectId(targetuser)
        }}
    }),
    this.userreposatory.findByIdAndUpdate({id:userId,
        update:{$addToSet:{
            followers:new Types.ObjectId(userId)
          }}
    })
])
    return { status:"follwing",message:"user followed succesfully"};
    }

    async unfollowUser(userId:Types.ObjectId, targetuser:string) {

    if (userId._id.toString()===targetuser) {
        throw new BadRequestException(" u Cannot follow yourself");
    }
    const user = await this.userreposatory.findById({id:userId});

    const client = await this.userreposatory.findById({id:targetuser});

    if (!client) {
        throw new BadRequestException("User not found");
    }
    const isFollowing=user?.following?.includes(new Types.ObjectId(targetuser))
    if (!isFollowing) {
        throw new BadRequestException("u are not following this user")
        
    }
        

    await Promise.all([
    this.userreposatory.findByIdAndUpdate({id:userId,
        update:{$pull:{
            following:new Types.ObjectId(targetuser)
        }}
    }),
    this.userreposatory.findByIdAndUpdate({id:userId,
        update:{$pull:{
            followers:new Types.ObjectId(userId)
          }}
    })
])
    return { status:"follwing",message:"user unfollowed succesfully"};
    }







async searchUser(user:Types.ObjectId,query:string,limit:20){
    if(!query?.trim()){
        return []
    }
    const regex= new RegExp(query.trim(),"i")
    const users=await this.userreposatory.findall
    ({filter:{
        id:{$ne:user._id},
        $or:[{name:regex},
            {email:regex},

        ]
    },
    select:"-password",
    limit
     
    })
    return users
}


async suggestionsUser(user:Types.ObjectId){
     const existuser = await this.userreposatory.findById({id: user});
   
   const includes=[user,
   ...existuser?.following || [],
   ...existuser?.followers ||[]
]
const users=await this.userreposatory.findall
    ({filter:{
        id:{$nin:includes},
        

     
    }       
})
return users

}








}







    








const userservice=new UserService()
export default userservice

