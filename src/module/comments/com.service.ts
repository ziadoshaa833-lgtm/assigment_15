import { DataBaseReposatory } from "../../common/database/reposatory/database.reposatory";
import { Icom } from "../../common/Interface/Icom.tnterface";
import {Commentmodel} from "../../common/database/model/comment.model"
import { Types } from "mongoose";
import { NotfoundException } from "../../common/exciption/Erorr.exciptions";







export class CommentServiece{
    private CommentRebosatory:DataBaseReposatory<Icom>
    constructor(){
        this.CommentRebosatory=new DataBaseReposatory<Icom>(Commentmodel)
    }


    async createComment(body:Icom,userid:Types.ObjectId){
        let {content}=body
        let client=await this.CommentRebosatory.create({content,creatorId:userid,postId:userid})
        return client

    }
     async getallcomments(id:string){
            let client =await this.CommentRebosatory.findall({filter:{creatorId:id}})
            if (!client) {
                throw new NotfoundException("comment not found")
            }
            return client
        }
    
        async getcomment(id:string){
            let userexist=await this.CommentRebosatory.findById({id})
            if (!userexist) {
                throw new NotfoundException("comment not found")
            }
            return userexist
    
    
        }
        async updatecomment(id:string,body:Icom){
            let {content}=body
            let user= await this.CommentRebosatory.findByIdAndUpdate({id,update:{content},options:{}})
            console.log(user);
            
            if(!user){
                throw new NotfoundException("user not found")
    
            }
           return user
    
        }
        async deletecomment(id:string){
            let client =await this.CommentRebosatory.deleteOne({filter:{_id:id}})
            if (!client) {
                throw new NotfoundException("post not found")
            }
            return client
        }
}






const commentService=new CommentServiece()
export default commentService