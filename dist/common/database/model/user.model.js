"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.usermodel = exports.userSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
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
    following: [{
            type: mongoose_1.Types.ObjectId,
            ref: "user",
            default: []
        }],
    followers: [{
            type: mongoose_1.Types.ObjectId,
            ref: "user",
            default: []
        }],
    _id: {
        type: mongoose_1.Types.ObjectId,
        default: () => new mongoose_1.Types.ObjectId()
    },
    isprivate: {
        type: Boolean,
        default: false
    },
    followRequest: [{
            senderId: { type: mongoose_1.default.Schema.ObjectId, ref: "user" },
            status: { type: String, enum: Object.values(user_enum_1.StatusEnum), default: user_enum_1.StatusEnum.pending },
        }],
});
console.log(user_enum_1.StatusEnum.pending);
exports.usermodel = mongoose_1.default.model("user", exports.userSchema);
