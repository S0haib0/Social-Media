import { deleteUserData, updateUser } from "./user.mutations";
import { getUser, getUsers } from "./user.query";

class UserSchema {
  constructor() {}
  getUserQueries() {
    return {
      getUser,
      getUsers,
    };
  }

  getUserMutations() {
    return {
      updateUser,
      deleteUserData,
    };
  }
}

export default new UserSchema();
