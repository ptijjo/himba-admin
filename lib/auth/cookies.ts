export const ACCESS_COOKIE = "himba_access_token";
export const REFRESH_COOKIE = "himba_refresh_token";

export function authCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

/** Access JWT court ; refresh plus long (aligné usage typique API). */
export const ACCESS_MAX_AGE = 60 * 15;
export const REFRESH_MAX_AGE = 60 * 60 * 24 * 30;
