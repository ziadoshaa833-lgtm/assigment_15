"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Postservice = void 0;
const database_reposatory_1 = require("../../common/database/reposatory/database.reposatory");
const post_model_1 = require("../../common/database/model/post.model");
const Erorr_exciptions_1 = require("../../common/exciption/Erorr.exciptions");
class Postservice {
    postrebosatory;
    constructor() {
        this.postrebosatory = new database_reposatory_1.DataBaseReposatory(post_model_1.Postmodel);
    }
    async CreatePost(body, userid) {
        let { content, comments } = body;
        const existuser = this.postrebosatory.create({ content, comments, creatorId: userid });
        return existuser;
    }
    async getallpost(id) {
        let client = await this.postrebosatory.findall({ filter: { creatorId: id } });
        if (!client) {
            throw new Erorr_exciptions_1.NotfoundException("post not found");
        }
        return client;
    }
    async getpost(id) {
        let userexist = await this.postrebosatory.findById({ id });
        if (!userexist) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return userexist;
    }
    async updatepost(id, body) {
        let { content, comments } = body;
        let user = await this.postrebosatory.findByIdAndUpdate({ id, update: { content, comments }, options: {} });
        console.log(user);
        if (!user) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return user;
    }
    async deletepost(id) {
        let client = await this.postrebosatory.deleteOne({ filter: { _id: id } });
        if (!client) {
            throw new Erorr_exciptions_1.NotfoundException("post not found");
        }
        return client;
    }
}
exports.Postservice = Postservice;
const postservice = new Postservice();
exports.default = postservice;
