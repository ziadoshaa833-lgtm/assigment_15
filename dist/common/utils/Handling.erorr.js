"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalHandlingError = void 0;
const env_service_1 = require("../service/env.service");
exports.globalHandlingError = ((err, req, res, next) => {
    console.log(err);
    let stack = env_service_1.env.Mood == "dev" ? err.stack : null;
    const status = err.satatus || 500;
    //const extra=err.cause?err.cause.extra:null
    res.status(status).json({ message: err.message, cause: err.cause, stack: err.stack });
});
