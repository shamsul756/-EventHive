import bcrypt from "bcryptjs";
import { RequestHandler } from "express";
import { password_helpers } from "../../utils/password_helpers";
import { pool } from "../../config/db";

const register: RequestHandler = async (req, res, next) => {
  try {
    const { name, email, password, role, created_at, updated_at } = req.body;

    const hashed_password = password_helpers.hash_password(password);

    const result = await pool.query(
      `    

  INSERT INTO users (name , email, password, role ) VALUES ($1, $2, $3, $4) RETURNING id, name , email, role, created_at, updated_at
    `,
      [name, email, hashed_password, role]
    );

    res.send({
      message: "User registered successfully",
      data: result.rows[0],
    });
  } catch (error: unknown) {
    res.send({
      message:
        error instanceof Error ? error.message : "something went wrong!!!!",
      data: error,
    });
  }
};

export const auth_controller = { register };
