import { z } from "zod";
export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().pipe(z.email().max(254)),
  topic: z.enum(["beratung", "termin", "newsletter"]),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal("yes"),
  website: z.string().max(0).optional(),
});
