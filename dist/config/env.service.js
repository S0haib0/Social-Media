"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = require("dotenv");
const path_1 = __importDefault(require("path"));
(0, dotenv_1.config)({ path: path_1.default.resolve(`./.env.${process.env.NODE_ENV}`) });
const mongoURL = process.env.MONGODB_URL;
const port = process.env.PORT;
const mood = process.env.MOOD;
const salt = process.env.SALT;
const adminSignature = process.env.JWT_ADMIN_SIGNATURE;
const userSignature = process.env.JWT_USER_SIGNATURE;
const jwt_key = process.env.JWT_KEY;
const refreshAdminSignature = process.env.JWT_REFRESH_ADMIN_SIGNATURE;
const refreshUserSignature = process.env.JWT_REFRESH_USER_SIGNATURE;
const baseURl = process.env.BASE_URL;
const redisURL = process.env.REDIS_URL;
const appPassword = process.env.APP_PASSWORD;
const appGmail = process.env.APP_GMAIL;
const awsBucketName = process.env.AWS_BUCKET_NAME;
const awsRegion = process.env.AWS_REGION;
const awsAccessKey = process.env.AWS_ACCESS_KEY;
const awsSecretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
exports.env = {
    port,
    mongoURL,
    mood,
    salt,
    adminSignature,
    userSignature,
    jwt_key,
    refreshAdminSignature,
    refreshUserSignature,
    baseURl,
    redisURL,
    appPassword,
    appGmail,
    awsBucketName,
    awsRegion,
    awsAccessKey,
    awsSecretAccessKey,
};
