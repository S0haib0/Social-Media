"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsersResolver = exports.getUserResolver = void 0;
const token_service_1 = require("../../../common/services/token.service");
const user_model_1 = __importDefault(require("../../../database/models/user.model"));
let tokenService = new token_service_1.TokenService();
let getUserResolver = async (_, args, context, info) => {
    let token = context.req.headers.authorization.split(" ")[1];
    let data = tokenService.decodeToken(token);
    let user = await user_model_1.default.findById(args.userId);
    return user;
};
exports.getUserResolver = getUserResolver;
let getUsersResolver = async (_, args) => {
    let users = await user_model_1.default.find({});
    return users;
};
exports.getUsersResolver = getUsersResolver;
