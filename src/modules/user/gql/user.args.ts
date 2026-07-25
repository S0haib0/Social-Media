import { GraphQLID, GraphQLNonNull } from "graphql";
import { updateProfileInputType } from "./user.types";

export let getUserArgs = {
  userId: { type: new GraphQLNonNull(GraphQLID) },
};
export let updateProfileArgs = {
  input: { type: new GraphQLNonNull(updateProfileInputType) },
};