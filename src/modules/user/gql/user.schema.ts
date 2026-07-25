import { getUser, getUsers } from "./user.query";

class UserSchema {
  constructor() {}
  getUserQueries() {
    return {
      getUser,
      getUsers
    };
  }

    // getUserMutations() {
    //   return {
    //     updateUser,
    //   };
    // }
}

export default new UserSchema();
