"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserArgs = void 0;
const graphql_1 = require("graphql");
exports.getUserArgs = {
    userId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
};
