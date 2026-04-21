"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_service_1 = require("../../../config/env.service");
// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const transporter = nodemailer_1.default.createTransport({
    host: "gmail.com",
    port: 587,
    secure: false, // Use true for port 465, false for port 587
    auth: {
        user: env_service_1.env.appGmail,
        pass: env_service_1.env.appPassword,
    },
});
// Send an email using async/await
let sendEmail = async ({ to, subject, html, }) => {
    const info = await transporter.sendMail({
        from: `"Sohaib Tarek" <${env_service_1.env.appGmail}>`,
        to,
        subject,
        html,
    });
    console.log("Message sent:", info.messageId);
};
exports.sendEmail = sendEmail;
