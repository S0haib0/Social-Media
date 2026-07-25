import { GraphQLList } from "graphql";
import { getUserArgs } from "./user.args";
import { getUserResolver, getUsersResolver } from "./user.resolve";
import { getUserType } from "./user.types";

export let getUser = {
  type: getUserType,
  args: getUserArgs,
  resolve: getUserResolver,
};
export let getUsers = {
  type: new GraphQLList(getUserType),
  resolve: getUsersResolver,
};
