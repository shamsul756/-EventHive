import { NextFunction, Request, Response } from "express";

const error_handler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = err.statusCode ?? 500;
  let message = err.message || "Internal server error";
  let errDetails = err;

  res.status(statusCode).send({
    message,
    error: errDetails,
  });
};


export default error_handler;