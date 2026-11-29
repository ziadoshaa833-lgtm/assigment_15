"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBaseReposatory = void 0;
class DataBaseReposatory {
    model; // private authreposatory:databasereposatory
    constructor(model) {
        this.model = model; //this.authreposatory= new datareposatory<iuser>(usermodel)
    }
    create(data) {
        return this.model.create(data);
    }
    findone({ filter, select, populate }) {
        let query = this.model.findOne(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    find({ filter, select, populate }) {
        let qurey = this.model.find(filter);
        if (select) {
            qurey = qurey.select(select);
        }
        if (populate) {
            qurey = qurey.populate(populate);
        }
    }
}
exports.DataBaseReposatory = DataBaseReposatory;
