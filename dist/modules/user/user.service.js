"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const application_exception_1 = require("../../common/exceptions/application.exception");
const user_model_1 = __importDefault(require("../../database/models/user.model"));
const base_repository_1 = require("../../database/repository/base.repository");
class UserService {
    userRepository;
    constructor() {
        this.userRepository = new base_repository_1.DatabaseRepostitory(user_model_1.default);
    }
    async getUserProfile(data) {
        let userData = await this.userRepository.findById(data).select("-password");
        if (!userData) {
            throw new application_exception_1.NotFoundException("User not found");
        }
        return userData;
    }
    async updateProfile(data) {
        let userData = await this.userRepository.findById(data).select("-password");
        if (!userData) {
            throw new application_exception_1.NotFoundException("User not found");
        }
        return userData;
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
