"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_mutations_1 = require("./user.mutations");
const user_query_1 = require("./user.query");
class UserSchema {
    constructor() { }
    getUserQueries() {
        return {
            getUser: user_query_1.getUser,
            getUsers: user_query_1.getUsers,
        };
    }
    getUserMutations() {
        return {
            updateUser: user_mutations_1.updateUser,
            deleteUserData: user_mutations_1.deleteUserData,
        };
    }
}
exports.default = new UserSchema();
