"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusEnum = exports.RoleEnums = void 0;
var RoleEnums;
(function (RoleEnums) {
    RoleEnums[RoleEnums["user"] = 0] = "user";
    RoleEnums[RoleEnums["admin"] = 1] = "admin";
})(RoleEnums || (exports.RoleEnums = RoleEnums = {}));
var StatusEnum;
(function (StatusEnum) {
    StatusEnum["Accepted"] = "Accepted";
    StatusEnum["cancelled"] = "cancelled";
    StatusEnum["pending"] = "pending";
})(StatusEnum || (exports.StatusEnum = StatusEnum = {}));
