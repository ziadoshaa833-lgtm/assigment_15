"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_service_1 = __importDefault(require("./user.service"));
const Success_responce_1 = require("../../common/exciption/Success.responce");
const auth_middleware_1 = require("../../common/middleware/auth.middleware");
const Erorr_exciptions_1 = require("../../common/exciption/Erorr.exciptions");
const mongoose_1 = require("mongoose");
const router = (0, express_1.default)();
router.get("/get_user/:id", auth_middleware_1.auth, async (req, res, next) => {
    let data = await user_service_1.default.getMyProfile(req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "get all user", data });
});
router.patch("/update_user/:id", auth_middleware_1.auth, async (req, res, Next) => {
    let data = await user_service_1.default.UpadteProfile(req.params.id, req.body);
    (0, Success_responce_1.successResponce)({ res, message: "done_update", data });
});
router.post("/follow_user/:id", auth_middleware_1.auth, async (req, res, Next) => {
    let data = await user_service_1.default.followUser(new mongoose_1.Types.ObjectId(req.userid), req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "followed successfully", data });
});
router.post("/unfollow_user/:id", auth_middleware_1.auth, async (req, res, Next) => {
    let data = await user_service_1.default.unfollowUser(new mongoose_1.Types.ObjectId(req.userid), req.params.id);
    (0, Success_responce_1.successResponce)({ res, message: "unfollowed user", data });
});
router.get("/search", auth_middleware_1.auth, async (req, res, next) => {
    const { q } = req.query;
    if (typeof q !== "string") {
        throw new Erorr_exciptions_1.BadRequestException("SEARCH MUST  ME A STRING");
    }
    const result = await user_service_1.default.searchUser(new mongoose_1.Types.ObjectId(req.userid), q, 20);
    (0, Success_responce_1.successResponce)({ res, message: "user not found", data: result });
});
router.get("/suggestion", async (req, res, next) => {
    let data = await user_service_1.default.suggestionsUser(new mongoose_1.Types.ObjectId(req.userid));
    (0, Success_responce_1.successResponce)({ res, message: "suggestionsUser", data: data });
});
exports.default = router;
