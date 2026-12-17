import { DataBaseReposatory } from "../../common/database/reposatory/database.reposatory";
import { Postmodel} from "../../common/database/model/post.model";
import { Ipost } from "../../common/Interface/IPost.interfce";
import { Query, Types } from "mongoose";
import { NotfoundException } from "../../common/exciption/Erorr.exciptions";






export class Postservice{
   private postrebosatory: DataBaseReposatory<Ipost>;
    constructor() {
        this.postrebosatory = new DataBaseReposatory<Ipost>(Postmodel);
    }
    async CreatePost(body:Ipost,userid:Types.ObjectId){
        let {content,comments}=body 
    const existuser=this.postrebosatory.create({content,comments,creatorId:userid}) 
    return existuser
    }
    async getallpost(id:string){
        let client =await this.postrebosatory.findall({filter:{creatorId:id}})
        if (!client) {
            throw new NotfoundException("post not found")
        }
        return client
    }

    async getpost(id:string){
        let userexist=await this.postrebosatory.findById({id})
        if (!userexist) {
            throw new NotfoundException("user not found")
        }
        return userexist


    }
    async updatepost(id:string,body:Ipost){
        let {content,comments}=body
        let user= await this.postrebosatory.findByIdAndUpdate({id,update:{content,comments},options:{}})
        console.log(user);
        
        if(!user){
            throw new NotfoundException("user not found")

        }
       return user

    }
    async deletepost(id:string){
        let client =await this.postrebosatory.deleteOne({filter:{_id:id}})
        if (!client) {
            throw new NotfoundException("post not found")
        }
        return client
    }











    }



    
















const postservice=new Postservice()
export default postservice


