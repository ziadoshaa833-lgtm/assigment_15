"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const multer_enums_js_1 = require("../enums/multer.enums.js");
const os_1 = require("os");
const upload = ({ storagekey = multer_enums_js_1.MulterEnums.DiskStorage }) => {
    const Storage = storagekey == multer_enums_js_1.MulterEnums.MemoryStorage ? multer_1.default.memoryStorage() : multer_1.default.diskStorage({
        destination: (req, file, cb) => {
            cb(null, (0, os_1.tmpdir)());
        },
        filename: (req, file, cb) => {
            const uniquename = `${Date.now}-${file.originalname}`;
            cb(null, uniquename);
        }
    });
    return (0, multer_1.default)({ storage: Storage });
};
exports.upload = upload;
