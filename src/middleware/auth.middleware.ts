
import { RequestHandler, Request, Response, NextFunction } from "express";
import { jwt_helpers } from "../utils/jwt_helpers.js";
import { JwtPayload } from "jsonwebtoken";

const verifyToken: RequestHandler = async (req, res, next) => {
  const auth_headers = req.headers.authorization;

  if (!auth_headers) {
    throw new Error("Access Denied! token not found");
  }
  try {
    const decoded = jwt_helpers.verify_token(auth_headers);
    console.log({ decoded });
    req.user = decoded as JwtPayload;
    next();
  } catch {
    throw new Error("Invalid or expired token!");
  }
};
const authorized_roles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const error = new Error("Forviden : you dont have access !!");
      error.statusCode = 403;
      throw error;
    }
    next();
  };
};

export const auth_middleware = {
  verifyToken,
  authorized_roles,
};
