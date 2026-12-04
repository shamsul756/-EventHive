import { pool } from "../../config/db.js";
import { jwt_helpers } from "../../utils/jwt_helpers.js";
import { password_helpers } from "../../utils/password_helpers.js";

interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

const register = async (payload: IUser) => {
  const { name, email, password, role } = payload;
  const hashed_password = password_helpers.hash_password(password);

  const result = await pool.query(
    `    

  INSERT INTO users (name , email, password, role ) VALUES ($1, $2, $3, $4) RETURNING id, name , email, role, created_at, updated_at
    `,
    [name, email, hashed_password, role]
  );
  return result.rows[0];
};

const login = async (email: string, password: string) => {
  const is_user_exists = await pool.query<IUser>(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  const user = is_user_exists.rows[0];

  if (!user || !password_helpers.compare_hash(password, user.password)) {
    const error = new Error("invalid data");
    throw error;
  }
  const token = jwt_helpers.generate_token({
    id: user.id,
    email: user.email,
    role: user.role,
  });
  return { token, user };
};

export const auth_service = {
  register,
  login
};
