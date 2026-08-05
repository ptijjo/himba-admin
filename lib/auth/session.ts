import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { apiFetch } from "@/lib/api/client";
import type { AuthUser } from "@/lib/api/types";
import {
  ACCESS_COOKIE,
  ACCESS_MAX_AGE,
  REFRESH_COOKIE,
  REFRESH_MAX_AGE,
  authCookieOptions,
} from "@/lib/auth/cookies";

export async function setSessionTokens(
  accessToken: string,
  refreshToken: string,
): Promise<void> {
  const jar = await cookies();
  jar.set(ACCESS_COOKIE, accessToken, authCookieOptions(ACCESS_MAX_AGE));
  jar.set(REFRESH_COOKIE, refreshToken, authCookieOptions(REFRESH_MAX_AGE));
}

export async function clearSessionTokens(): Promise<void> {
  const jar = await cookies();
  jar.delete(ACCESS_COOKIE);
  jar.delete(REFRESH_COOKIE);
}

export async function hasAccessToken(): Promise<boolean> {
  const jar = await cookies();
  return Boolean(jar.get(ACCESS_COOKIE)?.value);
}

/** Charge le profil courant ; exige role ADMIN. */
export async function requireAdmin(): Promise<AuthUser> {
  const user = await apiFetch<AuthUser>("/users/me");
  if (user.role !== "ADMIN") {
    redirect("/api/auth/clear?error=forbidden");
  }
  return user;
}
