export const PAGE_SIZE = 15;

export function parsePageParam(value?: string): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.floor(n);
}

/** Construit une URL relative à partir de query params (ignore undefined / vides). */
export function withQuery(
  pathname: string,
  params: Record<string, string | undefined>,
): string {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      q.set(key, value);
    }
  }
  const qs = q.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

/** Construit une URL relative en préservant les query params et en forçant `page`. */
export function withPage(
  pathname: string,
  current: Record<string, string | undefined>,
  page: number,
): string {
  return withQuery(pathname, { ...current, page: String(page) });
}
