import { z } from "zod";

export const loginSchema = z.object({
  email: z.email().trim(),
  password: z.string().min(1),
  next: z.union([z.enum(["/", "/rooms", "/mybookings"]), z.string().regex(/^\/rooms\/[0-9a-f-]{36}$/i)]).catch("/"),
});

export type LoginState = {
  error?: string;
};
