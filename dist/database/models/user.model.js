"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enums_1 = require("../../common/enums");
const userSchema = new mongoose_1.default.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    profilePicture: { type: String },
    coverPicture: [{ type: String }],
    password: {
        type: String,
        required: function () {
            return this.provider === enums_1.ProviderEnum.System;
        },
    },
    gendre: { type: Number, default: enums_1.GendreEnum.Male },
    role: { type: Number, default: enums_1.RoleEnum.user },
    provider: { type: Number, default: enums_1.ProviderEnum.System },
    confirmEmail: { type: Boolean, default: false },
}, {
    timestamps: true,
    toObject: {
        virtuals: true,
    },
});
userSchema
    .virtual("userName")
    .set(function (value) {
    let [firstName, lastName] = value.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
})
    .get(function () {
    return `${this.firstName} ${this.lastName}`;
});
const userModel = mongoose_1.default.model("User", userSchema);
exports.default = userModel;
