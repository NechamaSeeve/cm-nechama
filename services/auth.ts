import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authenticateUser } from "./authenticateAction";
import GithubProvider from "next-auth/providers/github";

interface User {
  name: string;
  email: string;
  password: string;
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
        const result = await authenticateUser(credentials as User);

        if (result.error) {
          console.log("Sign in error:", result.error);
          throw new Error("Invalid email or password");
        }
        return result.user;
      }
    }),
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID || "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || ""
    })
  ],
  session: { strategy: "jwt" }
});
