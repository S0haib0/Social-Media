"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeRefreshToken = exports.decodeToken = exports.generateToken = exports.compareHash = exports.generateHash = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const env_service_1 = require("../../../config/env.service");
const generateHash = async (planeText) => {
    const hashPassword = await bcrypt_1.default.hash(planeText, +env_service_1.env.salt);
    return hashPassword;
};
exports.generateHash = generateHash;
const compareHash = async ({ planeText, hash, }) => {
    const isMatched = await bcrypt_1.default.compare(planeText, hash);
    return isMatched;
};
exports.compareHash = compareHash;
const generateToken = (user) => {
    let signature = undefined;
    let audience = undefined;
    let refreshSignature = undefined;
    switch (user.role) {
        case "0":
            signature = env_service_1.env.adminSignature;
            refreshSignature = env_service_1.env.refreshAdminSignature;
            audience = "Admin";
            break;
        default:
            signature = env_service_1.env.userSignature;
            refreshSignature = env_service_1.env.refreshUserSignature;
            audience = "User";
            break;
    }
    let token = jsonwebtoken_1.default.sign({ id: user._id }, signature, {
        audience,
        expiresIn: "30m",
    });
    let refreshToken = jsonwebtoken_1.default.sign({ id: user._id }, refreshSignature, {
        expiresIn: "1y",
        audience,
    });
    return { token, refreshToken };
};
exports.generateToken = generateToken;
const decodeToken = ({ token, decoded, }) => {
    let signature = undefined;
    switch (decoded.aud) {
        case "Admin":
            signature = env_service_1.env.adminSignature;
            break;
        default:
            signature = env_service_1.env.userSignature;
            break;
    }
    let decodedData = jsonwebtoken_1.default.verify(token, signature);
    return decodedData;
};
exports.decodeToken = decodeToken;
const decodeRefreshToken = (refreshToken) => {
    let decoded = jsonwebtoken_1.default.decode(refreshToken);
    let refreshSignature = undefined;
    if (!decoded) {
        throw new Error("Invalid refresh token");
    }
    switch (decoded) {
        case "Admin":
            refreshSignature = env_service_1.env.refreshAdminSignature;
            break;
        default:
            refreshSignature = env_service_1.env.refreshUserSignature;
            break;
    }
    let decodedData = jsonwebtoken_1.default.verify(refreshToken, refreshSignature);
    return decodedData;
};
exports.decodeRefreshToken = decodeRefreshToken;
