"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const application_exception_1 = require("../common/exceptions/application.exception");
const token_service_1 = require("../common/services/token.service");
const services_1 = require("../common/services");
const tokenService = new token_service_1.TokenService();
const auth = async (req, res, next) => {
    let { authorization } = req.headers;
    if (!authorization) {
        throw new application_exception_1.BadRequestException("not authorized");
    }
    let [token, flag] = authorization.split(" ");
    console.log(token, flag);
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
