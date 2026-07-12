"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postService = exports.PostService = void 0;
const post_model_1 = __importDefault(require("../../database/models/post.model"));
const base_repository_1 = require("../../database/repository/base.repository");
const user_model_1 = __importDefault(require("../../database/models/user.model"));
const application_exception_1 = require("../../common/exceptions/application.exception");
const s3_service_1 = require("../../common/services/s3.service");
const enums_1 = require("../../common/enums");
class PostService {
    postRepository;
    userRepository;
    s3;
    constructor() {
        this.postRepository = new base_repository_1.DatabaseRepostitory(post_model_1.default);
        this.userRepository = new base_repository_1.DatabaseRepostitory(user_model_1.default);
        this.s3 = new s3_service_1.S3Service();
    }
    async createPost(req) {
        if (!req.body && req.files?.length == 0) {
            throw new application_exception_1.BadRequestException("Post data is required");
        }
        let { tags, } = req.body;
        req.body.userId = req.userId;
        tags = Array.from(new Set(tags));
        if (tags && tags.length) {
            let result = await Promise.all(tags.map((id) => {
                return this.userRepository.findById(id).select("");
            }));
            if (result.length != tags.length) {
                throw new application_exception_1.NotFoundException("not all ids are valid");
            }
            req.body.tags = tags;
        }
        if (req.files && req.files.length) {
            let { result } = await this.s3.uploadAssets({
                storageKey: enums_1.MulterEnum.diskStorage,
                path: `post/${req.userId}`,
                files: req.files,
            });
            req.body.attachments = result;
        }
        return await this.postRepository.create(req.body);
    }
    async getPosts(userId, query) {
        let { page = 1, limit = 2, search, } = query;
        page = Number(page);
        limit = Number(limit);
        if (page < 1 || limit < 1) {
            throw new application_exception_1.BadRequestException("Page number and limit must be positive");
        }
        let skip = (page - 1) * limit;
        let user = await this.userRepository.findById(userId).select("friends");
        if (!user) {
            throw new application_exception_1.NotFoundException("User not found");
        }
        let filter = search
            ? { content: { $regex: search, $options: "i" }, admin: true }
            : { admin: true };
        if (user && user.role !== enums_1.RoleEnum.admin) {
            filter = {
                ...filter,
                admin: false,
                $or: [
                    { visibility: enums_1.VisibilityEnum.Public },
                    {
                        userId: {
                            $in: [...[userId, ...user?.friends]],
                        },
                        visibility: enums_1.VisibilityEnum.Friends,
                    },
                    { tags: userId },
                ],
            };
        }
        let posts = await this.postRepository.find(filter).skip(skip).limit(limit);
        let pageCount = await post_model_1.default.countDocuments(filter);
        return {
            posts,
            count: posts.length,
            currentpage: page,
            pages: Math.ceil(pageCount / limit),
        };
    }
}
exports.PostService = PostService;
exports.postService = new PostService();
