import { z } from "zod";

export const waitingListSchema = z.object({
  email: z.string().email(),
  newsletter: z.boolean().optional(),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions"
  })
});
export type WaitingListFormData = z.infer<typeof waitingListSchema>;
