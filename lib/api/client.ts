import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  ACCESS_COOKIE,
  ACCESS_MAX_AGE,
  REFRESH_COOKIE,
  REFRESH_MAX_AGE,
  authCookieOptions,
} from "@/lib/auth/cookies";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function apiBaseUrl(): string {
  const base = process.env.HIMBA_API_URL?.replace(/\/$/, "");
  if (!base) {
    throw new Error("HIMBA_API_URL est requis (server-only)");
  }
  return base;
}

type ApiFetchOptions = RequestInit & {
  /** Si false, ne pas rediriger vers /login sur 401 (ex. login). */
  auth?: boolean;
};

async function readErrorMessage(res: Response): Promise<string> {
  try {
    const body: unknown = await res.json();
    if (
      body &&
      typeof body === "object" &&
      "message" in body &&
      body.message != null
    ) {
      const msg = (body as { message: unknown }).message;
      if (Array.isArray(msg)) return msg.join(", ");
      if (typeof msg === "string") return msg;
    }
  } catch {
    // ignore
  }
  return `Erreur API (${res.status})`;
}

async function tryRefreshAccessToken(): Promise<string | null> {
  const jar = await cookies();
  const refreshToken = jar.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return null;

  const res = await fetch(`${apiBaseUrl()}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ refreshToken }),
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = (await res.json()) as {
    accessToken: string;
    refreshToken: string;
  };

  try {
    jar.set(ACCESS_COOKIE, data.accessToken, authCookieOptions(ACCESS_MAX_AGE));
    jar.set(
      REFRESH_COOKIE,
      data.refreshToken,
      authCookieOptions(REFRESH_MAX_AGE),
    );
  } catch {
    // cookies().set interdit hors Server Action / Route Handler
    return data.accessToken;
  }

  return data.accessToken;
}

/**
 * Fetch serveur vers himba-api avec Bearer depuis cookie httpOnly.
 */
export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { auth = true, headers: initHeaders, ...rest } = options;
  const jar = await cookies();
  let accessToken = jar.get(ACCESS_COOKIE)?.value;

  const headers = new Headers(initHeaders);
  headers.set("Accept", "application/json");
  if (rest.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (auth && accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const url = `${apiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  let res = await fetch(url, { ...rest, headers, cache: "no-store" });

  if (auth && res.status === 401) {
    const refreshed = await tryRefreshAccessToken();
    if (refreshed) {
      headers.set("Authorization", `Bearer ${refreshed}`);
      res = await fetch(url, { ...rest, headers, cache: "no-store" });
    }
  }

  if (auth && res.status === 401) {
    redirect("/api/auth/clear");
  }

  if (auth && res.status === 403) {
    throw new ApiError("Accès refusé — rôle ADMIN requis", 403);
  }

  if (!res.ok) {
    throw new ApiError(await readErrorMessage(res), res.status);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

/** Login public (sans Bearer). */
export async function apiLogin(
  login: string,
  password: string,
): Promise<import("@/lib/api/types").AuthLoginResponse> {
  return apiFetch("/auth/login", {
    method: "POST",
    auth: false,
    body: JSON.stringify({ login, password }),
  });
}
