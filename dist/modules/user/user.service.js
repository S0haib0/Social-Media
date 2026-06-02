"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const application_exception_1 = require("../../common/exceptions/application.exception");
const user_model_1 = __importDefault(require("../../database/models/user.model"));
const base_repository_1 = require("../../database/repository/base.repository");
const s3_service_1 = require("../../common/services/s3.service");
const multer_enums_1 = require("../../common/enums/multer.enums");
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
    async updateProfile(data, file) {
        let userData = await this.userRepository.findById(data).select("-password");
        if (!userData) {
            throw new application_exception_1.NotFoundException("User not found");
        }
        if (userData.profilePicture) {
            await s3_service_1.s3Service.deleteAsset({ Key: userData.profilePicture });
        }
        let { url, key } = await s3_service_1.s3Service.createPreSignedUrl({
            path: `${userData._id}/profile-pic`,
        });
        userData.profilePicture = key;
        await userData.save();
        return { userData, url };
    }
    async updateCoverPic(userId, files) {
        let userData = await this.userRepository
            .findById(userId)
            .select("-password");
        if (!userData) {
            throw new application_exception_1.NotFoundException("User not found");
        }
        if (files.length > 0) {
            let { key, result } = await s3_service_1.s3Service.uploadAssets({
                storageKey: multer_enums_1.MulterEnum.diskStorage,
                path: `${userData._id}/cover-pic`,
                files,
            });
            userData.coverPicture = result;
        }
        await userData.save();
        return userData;
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
