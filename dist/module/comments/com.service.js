"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentServiece = void 0;
const database_reposatory_1 = require("../../common/database/reposatory/database.reposatory");
const comment_model_1 = require("../../common/database/model/comment.model");
const Erorr_exciptions_1 = require("../../common/exciption/Erorr.exciptions");
class CommentServiece {
    CommentRebosatory;
    constructor() {
        this.CommentRebosatory = new database_reposatory_1.DataBaseReposatory(comment_model_1.Commentmodel);
    }
    async createComment(body, userid) {
        let { content } = body;
        let client = await this.CommentRebosatory.create({ content, creatorId: userid, postId: userid });
        return client;
    }
    async getallcomments(id) {
        let client = await this.CommentRebosatory.findall({ filter: { creatorId: id } });
        if (!client) {
            throw new Erorr_exciptions_1.NotfoundException("comment not found");
        }
        return client;
    }
    async getcomment(id) {
        let userexist = await this.CommentRebosatory.findById({ id });
        if (!userexist) {
            throw new Erorr_exciptions_1.NotfoundException("comment not found");
        }
        return userexist;
    }
    async updatecomment(id, body) {
        let { content } = body;
        let user = await this.CommentRebosatory.findByIdAndUpdate({ id, update: { content }, options: {} });
        console.log(user);
        if (!user) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return user;
    }
    async deletecomment(id) {
        let client = await this.CommentRebosatory.deleteOne({ filter: { _id: id } });
        if (!client) {
            throw new Erorr_exciptions_1.NotfoundException("post not found");
        }
        return client;
    }
}
exports.CommentServiece = CommentServiece;
const commentService = new CommentServiece();
exports.default = commentService;
