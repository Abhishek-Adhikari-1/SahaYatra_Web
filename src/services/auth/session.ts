import { env } from "@/lib/env/client";
import {
  authUserSchema,
  loginResponseSchema,
  type AuthUser,
} from "@/schemas/auth/login.schema";

function request(path: string, method: "GET" | "POST") {
  return fetch(`${env.NEXT_PUBLIC_API_URL}/auth/${path}`, {
    method,
    credentials: "include",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
}

async function readSession(): Promise<AuthUser | null> {
  const current = await request("me", "GET");
  if (current.ok) {
    return authUserSchema.parse((await current.json()).data);
  }
  if (current.status !== 401) throw new Error("Session check failed");

  const refreshed = await request("refresh", "POST");
  if (refreshed.status === 401) return null;
  if (!refreshed.ok) throw new Error("Session refresh failed");
  return loginResponseSchema.parse(await refreshed.json()).data.user;
}

let pending: Promise<AuthUser | null> | undefined;

export function restoreSession() {
  // Refresh tokens are single-use. Each tab must recheck /me inside the lock.
  if (!pending) {
    const check = navigator.locks
      ? navigator.locks.request("sahayatra-session", readSession)
      : readSession();
    pending = Promise.resolve(check).finally(() => {
      pending = undefined;
    });
  }
  return pending;
}

export async function logout() {
  const response = await request("logout", "POST");
  if (!response.ok) throw new Error("Sign-out failed");
}
