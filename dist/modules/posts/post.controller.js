"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const post_service_1 = require("./post.service");
const success_response_1 = require("../../common/exceptions/success.response");
const cloud_1 = require("../../common/utils/multer/cloud");
const multer_enums_1 = require("../../common/enums/multer.enums");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/", auth_middleware_1.auth, (0, cloud_1.uploadFile)({ storageKey: multer_enums_1.MulterEnum.diskStorage }).array("attachments", 5), async (req, res, next) => {
    let data = await post_service_1.postService.createPost(req);
    (0, success_response_1.SuccessResponse)({ res, message: "Post created successfully", data });
});
router.get("/getPosts", auth_middleware_1.auth, async (req, res, next) => {
    if (!req.userId) {
        throw new Error("User id is required");
    }
    let data = await post_service_1.postService.getPosts(req.userId, req.query);
    (0, success_response_1.SuccessResponse)({ res, message: "Posts fetched successfully", data });
});
exports.default = router;
