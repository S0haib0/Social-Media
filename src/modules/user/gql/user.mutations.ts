import { updateProfileArgs } from "./user.args";
import { deleteUserDataResolver, updateProfileResolver } from "./user.resolve";
import { deleteUserResponseType, getUserType } from "./user.types";

export let updateUser = {
  type: getUserType,
  args: updateProfileArgs,
  resolve: updateProfileResolver,
};

export let deleteUserData = {
  type: deleteUserResponseType,
  resolve: deleteUserDataResolver,
};