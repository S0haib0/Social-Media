"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.graphQLAuth = exports.auth = void 0;
const application_exception_1 = require("../common/exceptions/application.exception");
const token_service_1 = require("../common/services/token.service");
const services_1 = require("../common/services");
const user_model_1 = __importDefault(require("../database/models/user.model"));
const graphql_1 = require("graphql");
const tokenService = new token_service_1.TokenService();
const auth = async (req, res, next) => {
    let { authorization } = req.headers;
    if (!authorization) {
        throw new application_exception_1.BadRequestException("not authorized");
    }
    let [flag, token] = authorization.split(" ");
    if (!flag || !token) {
        throw new application_exception_1.BadRequestException("not authorized bozo");
    }
    switch (flag) {
        case "Basic":
            let basicData = Buffer.from(token, "base64").toString();
            let [email, password] = basicData.split(":");
            console.log(email, "  ", password);
            break;
        case "Bearer":
            if (!authorization) {
                throw new application_exception_1.BadRequestException("not authorized");
            }
            let data = tokenService.decodeToken(token);
            console.log(data);
            let revoked = await services_1.redisService.get(services_1.redisService.createRevokeKey({ userId: data.id, token }));
            if (revoked !== null) {
                throw new application_exception_1.BadRequestException("already logged out");
            }
            req.userId = data.id;
            req.token = token;
            req.decoded = data;
            next();
        default:
            break;
    }
};
exports.auth = auth;
let graphQLAuth = async (authorization) => {
    if (!authorization) {
        throw new application_exception_1.BadRequestException("not authorized");
    }
    let [flag, token] = authorization.split(" ");
    let data = tokenService.decodeToken(token);
    let user = await user_model_1.default.findById(data.id).select("-password");
    if (!user) {
        throw new graphql_1.GraphQLError("User not found");
    }
    return user;
};
exports.graphQLAuth = graphQLAuth;
