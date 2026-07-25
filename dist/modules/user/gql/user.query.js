"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = exports.getUser = void 0;
const graphql_1 = require("graphql");
const user_args_1 = require("./user.args");
const user_resolve_1 = require("./user.resolve");
const user_types_1 = require("./user.types");
exports.getUser = {
    type: user_types_1.getUserType,
    args: user_args_1.getUserArgs,
    resolve: user_resolve_1.getUserResolver,
};
exports.getUsers = {
    type: new graphql_1.GraphQLList(user_types_1.getUserType),
    resolve: user_resolve_1.getUsersResolver,
};
