import fs from "fs";
import bcrypt from "bcryptjs";
import path from "path";
import { signUpBackendSchema } from "@/schemas/signupBackendSchema";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, consent } = signUpBackendSchema.parse(body);

    const usersFile = path.join(process.cwd(), "app", "data", "users.json");
    const users = JSON.parse(fs.readFileSync(usersFile, "utf-8"));

    if (users.find((u: { email: string }) => u.email.toLocaleLowerCase() === email.toLocaleLowerCase())) {
      return new Response(JSON.stringify({ message: "User already exists" }), { status: 400 });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ email, password: hashedPassword, consent });
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    return new Response(JSON.stringify({ message: "User created successfully" }), { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response(JSON.stringify({ message: "Invalid data", errors: error.issues }), { status: 400 });
    }

    console.error("Error during signup:", error);
    return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
  }
}
