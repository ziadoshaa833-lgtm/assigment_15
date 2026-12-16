"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validiaion_service_1 = require("../../common/service/validiaion.service");
const auth_validation_1 = require("./auth.validation");
const auth_service_1 = __importDefault(require("./auth.service"));
const Success_responce_1 = require("../../common/exciption/Success.responce");
const auth_middleware_1 = require("../../common/middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/LOGIN", (0, validiaion_service_1.validation)(auth_validation_1.loginschema), async (req, res) => {
    let data = await auth_service_1.default.login(req.body);
    let { AccessToken, RefreshToken, message } = data;
    (0, Success_responce_1.successResponce)({ res, message: message, data });
});
router.post("/signup", (0, validiaion_service_1.validation)(auth_validation_1.Signupschema), async (req, res) => {
    let data = await auth_service_1.default.signup(req.body);
    (0, Success_responce_1.successResponce)({ res, message: "signup", data });
});
router.get("/get_user", auth_middleware_1.auth, async (req, res, next) => {
    let data = await auth_service_1.default.getuserById(req.userid);
    (0, Success_responce_1.successResponce)({ res, message: "get all user", data });
});
router.get("/verfiy/:token", async (req, res, next) => {
    let data = await auth_service_1.default.verfiy(req.params.token);
    (0, Success_responce_1.successResponce)({ res, message: "verfiy user", data });
});
exports.default = router;
