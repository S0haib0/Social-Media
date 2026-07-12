import type { NextFunction, Request, Response } from "express";
import { BadRequestException } from "../common/exceptions/application.exception";
import { ZodError, ZodType } from "zod";

type ValidationKey = keyof Request;
type ValidationSchema = Partial<Record<ValidationKey, ZodType>>;
export const validation = (schema: ValidationSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    let validationErrors: { key: ValidationKey; issue: ZodError["issues"] }[] =
      [];
    if (req.files) req.body.files = req.files as Express.Multer.File[];
    if (req.file) req.body.file = req.file as Express.Multer.File;
    for (const key of Object.keys(schema) as ValidationKey[]) {
      if (!schema[key]) {
        continue;
      }
      const value = schema[key].safeParse(req[key]);
      if (!value.success) {
        validationErrors.push({ key, issue: value.error.issues });
      }
      if (validationErrors.length > 0) {
        throw new BadRequestException("Validation failed", validationErrors);
      }
      next();
    }
  };
};
