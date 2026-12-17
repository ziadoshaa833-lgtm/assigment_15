"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = __importDefault(require("./module/auth/auth.controller"));
const env_service_1 = require("./common/service/env.service");
const Handling_erorr_1 = require("./common/utils/Handling.erorr");
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const connection_1 = require("./common/database/connection");
const redis_service_1 = require("./common/service/redis.service");
const user_controller_1 = __importDefault(require("./module/user/user.controller"));
// import { gqlschema } from "./module/gql/schema.gql"
// import { createHandler } from "graphql-http/lib/use/express"
const post_controller_1 = __importDefault(require("./module/post/post.controller"));
const com_controller_1 = __importDefault(require("./module/comments/com.controller"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/auth", auth_controller_1.default);
app.use("/user", user_controller_1.default);
app.use("/post", post_controller_1.default);
app.use("/comment", com_controller_1.default);
app.use(Handling_erorr_1.globalHandlingError);
const limit = (0, express_rate_limit_1.default)({
    windowMs: 10 * 60 * 1000,
    limit: 200,
    message: "too many request"
});
app.use(limit);
app.use((0, cors_1.default)({
    origin: "*"
}));
//app.all('/graphql' , createHandler({schema:gqlschema}))
(0, connection_1.databaseConnection)();
redis_service_1.redisService.connect();
app.listen(env_service_1.env.port, () => {
    console.log(`server is running  on port ${env_service_1.env.port}`);
});
