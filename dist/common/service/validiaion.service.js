"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const Erorr_exciptions_1 = require("../exciption/Erorr.exciptions");
const validation = (Schema) => {
    return ((req, res, next) => {
        let validationError = [];
        for (const key of Object.keys(Schema)) {
            if (!Schema[key]) {
                continue;
            }
            const value = Schema[key].safeParse(req[key]); //schema.body=req.body =save
            if (!value.success) {
                validationError.push({ key, issue: value.error.issues });
            }
        }
        if (validationError.length > 0) {
            throw new Erorr_exciptions_1.BadRequestException("validation Error", 400, validationError);
        }
        next();
    });
};
exports.validation = validation;
