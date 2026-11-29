"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usermodel = exports.userSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const user_enum_1 = require("../../enums/user.enum");
exports.userSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    Isverfied: {
        type: Boolean,
        default: false
    },
    age: {
        type: Number,
    },
    phone: {
        type: String
    },
    role: {
        type: String,
        enum: user_enum_1.RoleEnums,
        default: user_enum_1.RoleEnums.user
    },
    _id: {
        type: String
    }
});
exports.usermodel = mongoose_1.default.model("user", exports.userSchema);
