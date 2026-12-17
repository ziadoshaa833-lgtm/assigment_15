"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../common/middleware/auth.middleware");
const com_service_1 = __importDefault(require("./com.service"));
const mongoose_1 = require("mongoose");
const Success_responce_1 = require("../../common/exciption/Success.responce");
const router = (0, express_1.Router)();
router.post("/create_comment", auth_middleware_1.auth, async (req, res, next) => {
    let data = await com_service_1.default.createComment(req.body, new mongoose_1.Types.ObjectId(req.userid));
    (0, Success_responce_1.successResponce)({ res, message: "comment dane", data: data });
});
router.get("/getallcomments", auth_middleware_1.auth, async (req, res, next) => {
    let data = await com_service_1.default.getallcomments(req.userid);
    (0, Success_responce_1.successResponce)({ res, message: "get posts", data: data });
});
router.get("/getcomment/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await com_service_1.default.getcomment(req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "get post", data: data });
});
router.patch("/updatecomment/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await com_service_1.default.updatecomment(req.params.id, req.body);
    (0, Success_responce_1.successResponce)({ res, message: "updated comment", data: data });
});
router.delete("/deletecomment/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await com_service_1.default.deletecomment(req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "delete comment", data: data });
});
exports.default = router;
