"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfileArgs = exports.getUserArgs = void 0;
const graphql_1 = require("graphql");
const user_types_1 = require("./user.types");
exports.getUserArgs = {
    userId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
};
exports.updateProfileArgs = {
    input: { type: new graphql_1.GraphQLNonNull(user_types_1.updateProfileInputType) },
};
