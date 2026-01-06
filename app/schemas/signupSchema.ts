import { z } from "zod";

const signUpSchema = z
  .object({
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    repeatPassword: z.string().min(6, "Repeat password must be at least 6 characters"),
    consent: z.boolean().refine(val => val, "You must accept the terms")
  })
  .refine(data => data.password === data.repeatPassword, {
    message: "Passwords do not match",
    path: ["repeatPassword"]
  });

export type SignUpFormData = z.infer<typeof signUpSchema>;
export default signUpSchema;
