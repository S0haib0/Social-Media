"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserType = void 0;
const graphql_1 = require("graphql");
exports.getUserType = new graphql_1.GraphQLObjectType({
    name: "userResponse",
    fields: {
        name: { type: graphql_1.GraphQLString },
        email: { type: graphql_1.GraphQLString },
        phone: { type: graphql_1.GraphQLString },
        profilePicture: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
    },
});
