import loginSchema from "@/schemas/loginSchema";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

const users = path.join(process.cwd(), "app", "data", "users.json");
interface User {
  name: string;
  email: string;
  password: string;
}

function getUsers(): Array<User> {
  return JSON.parse(fs.readFileSync(users, "utf-8"));
}

export async function authenticateUser(credentials: User) {
  const parsed = loginSchema.safeParse(credentials);
  if (!parsed.success) return { error: parsed.error.issues };

  const { email, password } = parsed.data;

  const users = getUsers();
  const user = users.find(u => u.email === email);
  if (!user) return { error: { email: { _errors: ["User not found"] } } };

  const isValidPassword = bcrypt.compareSync(password, user.password);
  if (!isValidPassword) return { error: { password: { _errors: ["Invalid password"] } } };

  return { user };
}
