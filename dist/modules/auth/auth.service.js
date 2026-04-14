"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const application_exception_1 = require("../../common/exceptions/application.exception");
const user_model_1 = __importDefault(require("../../database/models/user.model"));
const base_repository_1 = require("../../database/repository/base.repository");
class AuthService {
    userModel;
    userRepository;
    constructor() {
        this.userModel = user_model_1.default;
        this.userRepository = new base_repository_1.DatabaseRepostitory(this.userModel);
    }
    async login(data) {
        let result = await this.userRepository.findOne({
            email: data.email,
            password: data.password,
        }, { password: 0 });
        return result;
    }
    async signup(data) {
        let result = await this.userRepository.create(data);
        if (!result) {
            throw new application_exception_1.BadRequestException("Signup failed");
        }
        return result;
    }
}
exports.default = new AuthService();
