import { z } from "zod";

export const signUpBackendSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  consent: z.boolean().refine(val => val, "You must accept the terms")
});

export type SignUpBackendData = z.infer<typeof signUpBackendSchema>;
