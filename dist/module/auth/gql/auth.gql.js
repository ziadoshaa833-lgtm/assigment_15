"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_type_1 = require("./auth.type");
const auth_args_1 = require("./auth.args");
const auth_resolve_1 = require("./auth.resolve");
class AuthGql {
    constructor() {
    }
    register() {
        return {
            sayhi: {
                ...auth_type_1.authtype,
                ...auth_args_1.authargs,
                ...auth_resolve_1.authresolve
            }
        };
    }
}
