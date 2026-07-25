"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserData = exports.updateUser = void 0;
const user_args_1 = require("./user.args");
const user_resolve_1 = require("./user.resolve");
const user_types_1 = require("./user.types");
exports.updateUser = {
    type: user_types_1.getUserType,
    args: user_args_1.updateProfileArgs,
    resolve: user_resolve_1.updateProfileResolver,
};
exports.deleteUserData = {
    type: user_types_1.deleteUserResponseType,
    resolve: user_resolve_1.deleteUserDataResolver,
};
