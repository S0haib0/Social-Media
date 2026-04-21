interface AError {
  status: number;
  message: string;
  cause?: unknown;
}

export class AplicationException extends Error {
  constructor(
    message: string,
    public status: number,
    cause?: unknown,
  ) {
    super(message, { cause : status});
    this.name = this.constructor.name;
  }
}

export class BadRequestException extends AplicationException {
  constructor(message: string, cause?: unknown) {
    super(message, 400, cause );
  }
}
export class ConflictException extends AplicationException {
  constructor(message: string, cause?: unknown) {
    super(message, 409, { cause });
  }
}
export class NotFoundException extends AplicationException {
  constructor(message: string, cause?: unknown) {
    super(message, 404, { cause });
  }
}
export class UnauthorizedException extends AplicationException {
  constructor(message: string, cause?: unknown) {
    super(message, 401, { cause });
  }
}

