"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserDataResolver = exports.updateProfileResolver = exports.getUsersResolver = exports.getUserResolver = void 0;
const application_exception_1 = require("../../../common/exceptions/application.exception");
const token_service_1 = require("../../../common/services/token.service");
const user_model_1 = __importDefault(require("../../../database/models/user.model"));
let tokenService = new token_service_1.TokenService();
let getAuthenticatedUserId = (context) => {
    let authorization = context?.req?.headers?.authorization;
    if (!authorization) {
        throw new application_exception_1.UnauthorizedException("not authorized");
    }
    let [flag, token] = authorization.split(" ");
    if (!flag || !token || flag !== "Bearer") {
        throw new application_exception_1.UnauthorizedException("not authorized");
    }
    let decoded = tokenService.decodeToken(token);
    return decoded.id;
};
let getUserResolver = async (_, args, context, info) => {
    getAuthenticatedUserId(context);
    let user = await user_model_1.default.findById(args.userId);
    return user;
};
exports.getUserResolver = getUserResolver;
let getUsersResolver = async (_, args) => {
    let users = await user_model_1.default.find({});
    return users;
};
exports.getUsersResolver = getUsersResolver;
let updateProfileResolver = async (_, args, context) => {
    let userId = getAuthenticatedUserId(context);
    let updates = Object.fromEntries(Object.entries(args.input).filter(([, value]) => value !== undefined));
    let user = await user_model_1.default.findByIdAndUpdate(userId, updates, {
        new: true,
    });
    if (!user) {
        throw new application_exception_1.NotFoundException("User not found");
    }
    return user;
};
exports.updateProfileResolver = updateProfileResolver;
let deleteUserDataResolver = async (_, args, context) => {
    let userId = getAuthenticatedUserId(context);
    let deleted = await user_model_1.default.findByIdAndDelete(userId);
    return {
        message: deleted
            ? "Your account and data have been deleted."
            : "User not found",
    };
};
exports.deleteUserDataResolver = deleteUserDataResolver;
