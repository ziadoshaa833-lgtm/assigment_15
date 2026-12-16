

import mongoose, { UpdateQuery,HydratedDocument
               , Model, PopulateOptions, QueryFilter, 
               MongooseUpdateQueryOptions, 
               UpdateWriteOpResult, 
               MongooseBaseQueryOptions,
               Types
               } from "mongoose";





export class DataBaseReposatory<TRow>{
    private readonly model:Model<TRow>      
    constructor(model:Model<TRow>){         
        this.model=model                    
    }


    create(data:TRow){
        return this.model.create(data)
    }





    findone({
        filter,
        select,
        populate

    }:{
        filter:QueryFilter<TRow>,
        select?:string,
        populate?:PopulateOptions
    }):Promise<HydratedDocument<TRow> | null >
    {
        let query=this.model.findOne(filter)

        if(select){
             query=query.select(select)
        }
        if (populate) {
         query=query.populate(populate)
            
        }
        return query

    }
    find({
        filter,
        select,
        populate
    }:{
        filter:QueryFilter<TRow>,
        select:string,
        populate:PopulateOptions
    }){
        let qurey=this.model.find(filter)
        if (select) {
            qurey=qurey.select(select)
        }
        if (populate) {
            qurey=qurey.populate(populate)
            
        }

    }
    findall({
        filter,
        select,
        populate,
        limit

    }:{
        filter:QueryFilter<TRow>,
        select?:string,
        populate?:PopulateOptions,
        limit?:number
    }):Promise<HydratedDocument<TRow>[]>
    {
        let query=this.model.find(filter)
        if (select) {
            query=query.select(select)
        }
        if (populate) {
            query=query.populate(populate)
        }
        return query
    }  

    
    findById({
    id,
    select,
    populate
}: {
    id: string| Types.ObjectId,
    select?: string,
    populate?: PopulateOptions
}): Promise<HydratedDocument<TRow> | null> {

    let query = this.model.findById(id);

    if (select) {
        query= query.select(select);
    }

    if (populate) {
        query=query.populate(populate)
    }

    return query;
}    
                 







    update({
        filter,
        update,
        options,

    }:{
        filter:QueryFilter<TRow>,
        update:UpdateQuery<TRow>,
        options?:MongooseUpdateQueryOptions 
        }):Promise<UpdateWriteOpResult>{
        return this.model.updateOne(filter,update,options)
    }
    updateMany({
        filter,
        update,
        options,
    }:{
        filter:QueryFilter<TRow>,
        update:UpdateQuery<TRow>,
        options?:MongooseUpdateQueryOptions
    }):Promise<UpdateWriteOpResult>{
        return this.model.updateMany(filter,update,options)
    }
    findOneAndUpdate({
        filter,
        update,
        options,
    }:{
        filter:QueryFilter<TRow>,
        update:UpdateQuery<TRow>,
        options?:MongooseUpdateQueryOptions
    }):Promise<HydratedDocument<TRow> | null>{
        return this.model.findOneAndUpdate(filter,update,{...options,returnDocument:'after'})
    }
    findByIdAndUpdate({
        id,
        update,
        options,          
    }:{
        id:string|Types.ObjectId,
        update:UpdateQuery<TRow>,
        options?:MongooseUpdateQueryOptions
    }):Promise<HydratedDocument<TRow> | null>{
        return this.model.findByIdAndUpdate(id,update,{...options,returnDocument:'after'})    
    }
    
  



    deleteOne({
        filter,
        options
    }:{
        filter?: QueryFilter<TRow>,
        options?: MongooseBaseQueryOptions<TRow>
   }):Promise<mongoose.DeleteResult>{
        return this.model.deleteOne(filter,options)
    }
    deleteMany({
        filter,
        options
    }:{
        filter?: QueryFilter<TRow>,
        options?: MongooseBaseQueryOptions<TRow>
   }):Promise<mongoose.DeleteResult>{
        return this.model.deleteMany(filter,options)
    }

    

}
