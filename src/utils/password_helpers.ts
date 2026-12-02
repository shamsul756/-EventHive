import bcrypt from "bcryptjs";

const hash_password = async (plain_password: string) => {
  return await bcrypt.hash(plain_password, 10);
};

const compare_hash = async (plain_password: string, hash_password: string) => {
  return await bcrypt.compare(plain_password, hash_password);
};

export const password_helpers = {
  hash_password,
  compare_hash,
};
