"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const application_exception_1 = require("../common/exceptions/application.exception");
const validation = (schema) => {
    return (req, res, next) => {
        let validationErrors = [];
        if (req.files)
            req.body.files = req.files;
        if (req.file)
            req.body.file = req.file;
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            const value = schema[key].safeParse(req[key]);
            if (!value.success) {
                validationErrors.push({ key, issue: value.error.issues });
            }
            if (validationErrors.length > 0) {
                throw new application_exception_1.BadRequestException("Validation failed", validationErrors);
            }
            next();
        }
    };
};
exports.validation = validation;
