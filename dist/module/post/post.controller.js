"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../common/middleware/auth.middleware");
const post_service_1 = __importDefault(require("./post.service"));
const Success_responce_1 = require("../../common/exciption/Success.responce");
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.post("/createPost", auth_middleware_1.auth, async (req, res, next) => {
    console.log(req.userid);
    let data = await post_service_1.default.CreatePost(req.body, new mongoose_1.Types.ObjectId(req.userid));
    (0, Success_responce_1.successResponce)({ res, message: "posted create", data: data });
});
router.get("/getallposts", auth_middleware_1.auth, async (req, res, next) => {
    let data = await post_service_1.default.getallpost(req.userid);
    (0, Success_responce_1.successResponce)({ res, message: "get posts", data: data });
});
router.get("/getpost/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await post_service_1.default.getpost(req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "get post", data: data });
});
router.patch("/updatepost/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await post_service_1.default.updatepost(req.params.id, req.body);
    (0, Success_responce_1.successResponce)({ res, message: "updated user", data: data });
});
router.delete("/deletepost/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await post_service_1.default.deletepost(req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "delete post", data: data });
});
exports.default = router;
