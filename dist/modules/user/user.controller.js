"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const success_response_1 = require("../../common/exceptions/success.response");
const user_service_1 = require("./user.service");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const cloud_1 = require("../../common/utils/multer/cloud");
const multer_enums_1 = require("../../common/enums/multer.enums");
const router = (0, express_1.Router)();
router.get("/get-user-profile", auth_middleware_1.auth, async (req, res) => {
    let data = await user_service_1.userService.getUserProfile(req.userId);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "User profile fetched successfully",
        status: 200,
        data,
    });
});
router.patch("/update-profile", auth_middleware_1.auth, (0, cloud_1.uploadFile)({ storageKey: multer_enums_1.MulterEnum.diskStorage }).single("file"), async (req, res) => {
    console.log(req.file);
    let data = await user_service_1.userService.updateProfile(req.userId, req.file);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "User profile fetched successfully",
        status: 200,
        data,
    });
});
router.patch("/update-cover-pic", auth_middleware_1.auth, (0, cloud_1.uploadFile)({ storageKey: multer_enums_1.MulterEnum.diskStorage }).array("files"), async (req, res) => {
    console.log(req.file);
    let data = await user_service_1.userService.updateCoverPic(req.userId, req.files);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "User cover picture updated successfully",
        status: 200,
        data,
    });
});
router.post("/notification", auth_middleware_1.auth, async (req, res, next) => {
    let userData = await user_service_1.userService.sendNotification(req.userId, req.body.token);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "User notification token updated successfully",
        data: userData,
    });
});
exports.default = router;
