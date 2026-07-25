"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const user_schema_1 = __importDefault(require("./user/gql/user.schema"));
exports.schema = new graphql_1.GraphQLSchema({
    query: new graphql_1.GraphQLObjectType({
        name: "Query",
        fields: {
            ...user_schema_1.default.getUserQueries(),
        },
    }),
    mutation: new graphql_1.GraphQLObjectType({
        name: "mutation",
        fields: {
            ...user_schema_1.default.getUserMutations(),
        },
    }),
});
