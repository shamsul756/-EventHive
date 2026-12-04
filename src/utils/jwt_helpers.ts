import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env.js";
// import config from "../config/env";

const generate_token = (payload: JwtPayload) => {
  return jwt.sign(payload, config.jwt_secret as string, {
    expiresIn: "7d",
  });
};

const verify_token = (token: string) => {
  return jwt.verify(token, config.jwt_secret as string);
};

export const jwt_helpers = { 
    generate_token,
    verify_token 
    };
