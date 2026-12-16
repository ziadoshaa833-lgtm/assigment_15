"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBaseReposatory = void 0;
class DataBaseReposatory {
    model;
    constructor(model) {
        this.model = model;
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
    findall({ filter, select, populate, limit }) {
        let query = this.model.find(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    findById({ id, select, populate }) {
        let query = this.model.findById(id);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    update({ filter, update, options, }) {
        return this.model.updateOne(filter, update, options);
    }
    updateMany({ filter, update, options, }) {
        return this.model.updateMany(filter, update, options);
    }
    findOneAndUpdate({ filter, update, options, }) {
        return this.model.findOneAndUpdate(filter, update, { ...options, returnDocument: 'after' });
    }
    findByIdAndUpdate({ id, update, options, }) {
        return this.model.findByIdAndUpdate(id, update, { ...options, returnDocument: 'after' });
    }
    deleteOne({ filter, options }) {
        return this.model.deleteOne(filter, options);
    }
    deleteMany({ filter, options }) {
        return this.model.deleteMany(filter, options);
    }
}
exports.DataBaseReposatory = DataBaseReposatory;
