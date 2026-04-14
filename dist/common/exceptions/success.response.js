"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuccessResponse = void 0;
const SuccessResponse = ({ res, message = "success", data, status = 200, }) => {
    return res.status(status).json({ message, data });
};
exports.SuccessResponse = SuccessResponse;
