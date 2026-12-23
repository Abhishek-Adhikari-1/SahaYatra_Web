import { env } from "@/lib/env/client";
import {
  loginResponseSchema,
  type LoginFormValues,
} from "@/schemas/auth/login.schema";

const errorMessages: Record<number, string> = {
  400: "Check your email and password and try again.",
  401: "Email or password is incorrect.",
  403: "Sign-in is unavailable from this site.",
  429: "Too many sign-in attempts. Please wait and try again.",
};

export async function login(credentials: LoginFormValues) {
  const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/admin/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    return {
      error:
        errorMessages[response.status] ?? "Sign-in failed. Please try again.",
    };
  }

  const result = loginResponseSchema.safeParse(await response.json());
  if (!result.success) {
    return { error: "Could not confirm sign-in. Please try again." };
  }

  return { session: result.data.data };
}
