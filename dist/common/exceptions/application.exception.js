"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnauthorizedException = exports.NotFoundException = exports.ConflictException = exports.BadRequestException = exports.AplicationException = void 0;
class AplicationException extends Error {
    status;
    constructor(message, status, cause) {
        super(message, { cause: status });
        this.status = status;
        this.name = this.constructor.name;
    }
}
exports.AplicationException = AplicationException;
class BadRequestException extends AplicationException {
    constructor(message, cause) {
        super(message, 400, cause);
    }
}
exports.BadRequestException = BadRequestException;
class ConflictException extends AplicationException {
    constructor(message, cause) {
        super(message, 409, { cause });
    }
}
exports.ConflictException = ConflictException;
class NotFoundException extends AplicationException {
    constructor(message, cause) {
        super(message, 404, { cause });
    }
}
exports.NotFoundException = NotFoundException;
class UnauthorizedException extends AplicationException {
    constructor(message, cause) {
        super(message, 401, { cause });
    }
}
exports.UnauthorizedException = UnauthorizedException;
