import type { Request, Response, NextFunction, RequestHandler } from "express";

const catchAsync = (
  func: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler => {
  return (req, res, next) => {
    func(req, res, next).catch(next);
  }
};

export default catchAsync;