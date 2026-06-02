"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const success_response_1 = require("../../common/exceptions/success.response");
const auth_validation_1 = require("./auth.validation");
const validation_middleware_1 = require("../../middleware/validation.middleware");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/signup", (0, validation_middleware_1.validation)(auth_validation_1.signupSchema), async (req, res) => {
    let userData = await auth_service_1.default.signup(req.body);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "Signup successful",
        status: 201,
        data: userData,
    });
});
router.post("/login", (0, validation_middleware_1.validation)(auth_validation_1.loginSchema), async (req, res) => {
    let userData = await auth_service_1.default.login(req.body);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "Login successful",
        status: 201,
        data: userData,
    });
});
router.put("/verify-email", async (req, res) => {
    const data = await auth_service_1.default.verifyEmail(req.body);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "Email verified successfully",
        status: 200,
        data,
    });
});
router.post("/signup/gmail", auth_middleware_1.auth, async (req, res) => {
    const data = await auth_service_1.default.signupMail(req.body);
    (0, success_response_1.SuccessResponse)({
        res,
        message: "Signup successful",
        status: 201,
        data,
    });
});
exports.default = router;
