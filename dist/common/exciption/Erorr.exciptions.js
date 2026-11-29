"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForbiddenException = exports.UnAuthorizedException = exports.ConflictException = exports.NotfoundException = exports.BadRequestException = exports.ApplicationException = void 0;
class ApplicationException extends Error {
    status;
    constructor(message, status, cause) {
        super(message, { cause });
        this.status = status;
        this.name = this.constructor.name;
    }
}
exports.ApplicationException = ApplicationException;
class BadRequestException extends ApplicationException {
    constructor(message = "Bad Request", status = 400, cause) {
        super(message, status, cause);
    }
}
exports.BadRequestException = BadRequestException;
class NotfoundException extends ApplicationException {
    constructor(message = "Not found", status = 404, cause) {
        super(message, status, cause);
    }
}
exports.NotfoundException = NotfoundException;
class ConflictException extends ApplicationException {
    constructor(message = "Conflict Error", status = 409, cause) {
        super(message, status, cause);
    }
}
exports.ConflictException = ConflictException;
class UnAuthorizedException extends ApplicationException {
    constructor(message = "UnAuthorized Error", status = 401, cause) {
        super(message, status, cause);
    }
}
exports.UnAuthorizedException = UnAuthorizedException;
class ForbiddenException extends ApplicationException {
    constructor(message = "Forbidden Erroe", status = 403, cause) {
        super(message, status, cause);
    }
}
exports.ForbiddenException = ForbiddenException;
