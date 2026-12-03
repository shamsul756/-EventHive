import bcrypt from "bcryptjs";
import { RequestHandler } from "express";
import { password_helpers } from "../../utils/password_helpers";
import { pool } from "../../config/db";
import { auth_service } from "./auth.service";

const register: RequestHandler = async (req, res, next) => {
  try {
    const result = await auth_service.register(req.body);
    res.send({
      message: "User registered successfully",
      data: result,
    });
  } catch (error: unknown) {
    res.send({
      message:
        error instanceof Error ? error.message : "something went wrong!!!!",
      data: error,
    });
  }
};

const login: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { user, token } = await auth_service.login(email, password);

    res.send({
      message: "Login successful",
      data: {
        user,
        token,
      },
    });
  } catch (error: unknown) {
    res.send({
      message:
        error instanceof Error ? error.message : "something went wrong!!!!",
      data: error,
    });
  }
};

export const auth_controller = { register, login };
