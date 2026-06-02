"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const application_exception_1 = require("../../common/exceptions/application.exception");
const user_model_1 = __importDefault(require("../../database/models/user.model"));
const base_repository_1 = require("../../database/repository/base.repository");
const security_service_1 = require("../../common/services/security.service");
const sendEmail_1 = require("../../common/utils/email/sendEmail");
const redis_service_1 = require("../../common/services/redis.service");
const enums_1 = require("../../common/enums");
const token_service_1 = require("../../common/services/token.service");
const google_auth_library_1 = require("google-auth-library");
class AuthService {
    securityService;
    redisService;
    userModel;
    userRepository;
    tokenService;
    constructor() {
        this.userModel = user_model_1.default;
        this.userRepository = new base_repository_1.DatabaseRepostitory(this.userModel);
        this.securityService = new security_service_1.SecurityService();
        this.tokenService = new token_service_1.TokenService();
        this.redisService = redis_service_1.redisService;
    }
    async login(data) {
        let { email, password } = data;
        console.log(data);
        let userExists = await this.userRepository.findOne({
            email,
            provider: enums_1.ProviderEnum.System,
        });
        if (userExists) {
            let isMatched = await this.securityService.compareHash({
                planeText: password,
                hash: userExists.password,
            });
            if (isMatched) {
                let { accessToken, refreshToken } = this.tokenService.generateToken(userExists);
                return { userExists, accessToken, refreshToken };
            }
            else {
                throw new application_exception_1.BadRequestException("password is incorrect");
            }
        }
        throw new application_exception_1.BadRequestException("Invalid credentials");
    }
    async signup(data) {
        data.password = await this.securityService.generateHash(data.password);
        let result = await this.userRepository.create(data);
        if (!result) {
            throw new application_exception_1.BadRequestException("Signup failed");
        }
        let code = Math.floor(Math.random() * 10000);
        let hashOTP = await this.securityService.generateHash(String(code));
        await this.redisService.set({
            key: `otp::${result._id}`,
            value: hashOTP,
            ttl: 5 * 60,
        });
        await (0, sendEmail_1.sendEmail)({
            to: data.email,
            subject: "signup",
            html: `<h1>hello ${data.userName}</h1>`,
        });
        return result;
    }
    async verifyEmail({ code, email }) {
        let user = await this.userRepository.findOne({ email });
        if (user?.confirmEmail) {
            return { message: "email already verified" };
        }
        if (!user) {
            return new application_exception_1.NotFoundException("user not found");
        }
        let redisCode = await this.redisService.get(`otp::${user._id}`);
        if (!redisCode) {
            return new application_exception_1.BadRequestException("Invalid or expired code");
        }
        if (await this.securityService.compareHash({
            planeText: code,
            hash: redisCode,
        })) {
            await this.userRepository.findOneAndUpdate({ _id: user._id }, { confirmEmail: true }, { new: true });
            this.redisService.redisDelete(`otp::${user._id}`);
        }
        else {
            return new application_exception_1.BadRequestException("invalid code");
        }
        return user;
    }
    async signupMail(token) {
        const client = new google_auth_library_1.OAuth2Client();
        const ticket = await client.verifyIdToken({
            idToken: token.idToken,
            audience: "1081862317057-huft7nnknul845ekgcf7c580bukktv4d.apps.googleusercontent.com",
        });
        const payload = ticket.getPayload();
        if (!payload || !payload.email) {
            throw new application_exception_1.BadRequestException("Invalid token");
        }
        if (!payload.email_verified) {
            throw new application_exception_1.BadRequestException("Email not verified");
        }
        let userExists = await this.userRepository.findOne({
            email: payload.email,
        });
        if (userExists) {
            throw new application_exception_1.ConflictException("User already exists");
        }
        else {
            let addedUser = await this.userRepository.create({
                userName: payload.name,
                email: payload.email,
                provider: enums_1.ProviderEnum.Google,
            });
            if (addedUser) {
                return addedUser;
            }
            else {
                throw new application_exception_1.BadRequestException("Signup failed");
            }
        }
    }
}
exports.default = new AuthService();
