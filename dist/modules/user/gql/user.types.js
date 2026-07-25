"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserResponseType = exports.updateProfileInputType = exports.getUserType = void 0;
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
exports.updateProfileInputType = new graphql_1.GraphQLInputObjectType({
    name: "updateProfileInput",
    fields: {
        firstName: { type: graphql_1.GraphQLString },
        lastName: { type: graphql_1.GraphQLString },
        phone: { type: graphql_1.GraphQLString },
        gendre: { type: graphql_1.GraphQLInt },
    },
});
exports.deleteUserResponseType = new graphql_1.GraphQLObjectType({
    name: "deleteUserResponse",
    fields: {
        success: { type: graphql_1.GraphQLBoolean },
        message: { type: graphql_1.GraphQLString },
    },
});
