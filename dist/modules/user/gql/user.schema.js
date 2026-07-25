"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_query_1 = require("./user.query");
class UserSchema {
    constructor() { }
    getUserQueries() {
        return {
            getUser: user_query_1.getUser,
            getUsers: user_query_1.getUsers
        };
    }
}
exports.default = new UserSchema();
