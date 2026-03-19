import { ZodError } from "zod";
import type { AnyZodObject, ZodTypeAny } from "zod/v3";
import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../errors/http.error";

type Schema = AnyZodObject | ZodTypeAny;
type QueryRecord = Record<string, unknown>;
type ParamsRecord = Record<string, string>;

const formattedError = (error: ZodError) =>
  error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message
  }))

export interface RequestValidationSchemas {
  body?: Schema;
  params?: Schema;
  query?: Schema;
}

export const ValidateRequest = (schemas: RequestValidationSchemas) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schemas.body) {
        const parseBody = schemas.body.parse(req.body) as unknown;
        req.body = parseBody;
      }
      if (schemas.params) {
        const parsedParams = schemas.params.parse(req.body) as ParamsRecord;
        req.params = parsedParams as Request["params"];

      }
      if (schemas.query) {
        const parsedQuery = schemas.query.parse(req.query) as QueryRecord;
        req.query = parsedQuery as Request["query"]
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(
          new HttpError(422, "Validation Error", {
            issues: formattedError(error)
          })
        )
      }
      next(error)
    }
  }
}

