import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .max(254, "Email must be at most 254 characters.")
    .min(1, "Enter your email address.")
    .pipe(z.email("Enter a valid email address.")),

  password: z
    .string()
    .min(1, "Enter your password.")
    .refine((value) => Array.from(value).length <= 200, {
      message: "Password must be at most 200 characters.",
    }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const authUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.enum(["platform_admin", "super_admin", "admin", "viewer"]),
  schoolId: z.string().optional(),
});

export type AuthUser = z.infer<typeof authUserSchema>;

export const loginResponseSchema = z.object({
  statusCode: z.literal(200),
  data: z.object({
    expiresIn: z.number(),
    user: authUserSchema,
  }),
});
