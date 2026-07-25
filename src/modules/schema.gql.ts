import {
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from "graphql";
import userModel from "../database/models/user.model";
import userSchema from "./user/gql/user.schema";

export let schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: "Query",
    fields: {
      ...userSchema.getUserQueries(),
    },
  }),
  //   mutation: new GraphQLObjectType({
  //     name: "mutation",
  //     fields: {
  //       ...userSchema.getUserMutations(),
  //     },
  //   }),
});
