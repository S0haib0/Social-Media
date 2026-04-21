"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityService = void 0;
const security_service_1 = require("../utils/security/security.service");
class SecurityService {
    constructor() { }
    generateHash = security_service_1.generateHash;
    compareHash = security_service_1.compareHash;
}
exports.SecurityService = SecurityService;
