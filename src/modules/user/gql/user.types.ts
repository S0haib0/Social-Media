import {
  GraphQLBoolean,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from "graphql";

export let getUserType = new GraphQLObjectType({
  name: "userResponse",
  fields: {
    name: { type: GraphQLString },
    email: { type: GraphQLString },
    phone: { type: GraphQLString },
    profilePicture: { type: new GraphQLList(GraphQLString) },
  },
});
export let updateProfileInputType = new GraphQLInputObjectType({
  name: "updateProfileInput",
  fields: {
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    phone: { type: GraphQLString },
    gendre: { type: GraphQLInt },
  },
});

export let deleteUserResponseType = new GraphQLObjectType({
  name: "deleteUserResponse",
  fields: {
    success: { type: GraphQLBoolean },
    message: { type: GraphQLString },
  },
});
