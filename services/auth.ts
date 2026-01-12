import NextAuth from "next-auth";
import path from "path";
import fs from "fs";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

const users = path.join(process.cwd(), "app", "data", "users.json");

function getUsers() {
  return JSON.parse(fs.readFileSync(users, "utf-8"));
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {}
      },
      authorize: async credentials => {
        const users = getUsers();
        //eslint-disable-next-line @typescript-eslint/no-explicit-any
        const user = users.find((u: any) => u.email === credentials?.email);
        if (!user) return null;
        const isValidPassword = bcrypt.compareSync(credentials!.password as string, user.password);
        if (!isValidPassword) return null;
        return user;
      }
    })
  ],
  session: { strategy: "jwt" }
});
