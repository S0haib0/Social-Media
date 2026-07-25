import { GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";

export let getUserType = new GraphQLObjectType({
  name: "userResponse",
  fields: {
    name: { type: GraphQLString },
    email: { type: GraphQLString },
    phone: { type: GraphQLString },
    profilePicture: { type: new GraphQLList(GraphQLString) },
  },
});
