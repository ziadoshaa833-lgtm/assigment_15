
import { HydratedDocument, Model, PopulateOptions, QueryFilter} from "mongoose";





export class DataBaseReposatory<TRow>{
    private readonly model:Model<TRow>      // private authreposatory:databasereposatory
    constructor(model:Model<TRow>){         //constructor
        this.model=model                    //this.authreposatory= new datareposatory<iuser>(usermodel)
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
    

}