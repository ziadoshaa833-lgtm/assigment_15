"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Commentmodel = exports.commentschema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const mongoose_2 = require("mongoose");
exports.commentschema = new mongoose_1.default.Schema({
    content: {
        type: String,
        required: true,
        trim: true
    },
    creatorId: {
        type: mongoose_2.Types.ObjectId,
        ref: "user",
        required: true
    },
    postId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "post",
        required: true
    },
    replay: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "comment"
    }
}, { timestamps: true });
exports.Commentmodel = mongoose_1.default.model("comment", exports.commentschema);
