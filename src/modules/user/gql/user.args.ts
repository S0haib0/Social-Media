import { GraphQLID, GraphQLNonNull } from "graphql";

export let getUserArgs = {
  userId: { type: new GraphQLNonNull(GraphQLID) },
};