import { apiFetch } from "@/lib/api/client";
import type {
  AdminUserItem,
  AppNotification,
  ContentReviewItem,
  ContentReviewOutcome,
  ContentReviewTargetType,
  CursorPage,
  LoginAttemptItem,
  LoginLockItem,
  ModerationAlbumDetail,
  ModerationCoverItem,
  ModerationTrackDetail,
  ModerationTrackItem,
  ReportItem,
  ReportSanction,
  ReportStatus,
  SalesStats,
  UserRole,
  UserStatus,
} from "@/lib/api/types";

export function listReports(params?: { cursor?: string; limit?: number }) {
  const q = new URLSearchParams();
  if (params?.cursor) q.set("cursor", params.cursor);
  if (params?.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return apiFetch<CursorPage<ReportItem>>(
    `/moderation/reports${qs ? `?${qs}` : ""}`,
  );
}

export function updateReportStatus(
  id: string,
  status: ReportStatus,
  options?: { moderatorNote?: string; sanction?: ReportSanction },
) {
  return apiFetch<ReportItem>(`/moderation/reports/${id}`, {
    method: "PATCH",
    body: JSON.stringify({
      status,
      ...(options?.moderatorNote
        ? { moderatorNote: options.moderatorNote }
        : {}),
      ...(options?.sanction ? { sanction: options.sanction } : {}),
    }),
  });
}

export function listLoginAttempts(params?: {
  cursor?: string;
  limit?: number;
  success?: boolean;
  login?: string;
}) {
  const q = new URLSearchParams();
  if (params?.cursor) q.set("cursor", params.cursor);
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.success !== undefined) q.set("success", String(params.success));
  if (params?.login) q.set("login", params.login);
  const qs = q.toString();
  return apiFetch<CursorPage<LoginAttemptItem>>(
    `/moderation/login-attempts${qs ? `?${qs}` : ""}`,
  );
}

export function listLoginLocks() {
  return apiFetch<{ locks: LoginLockItem[] }>("/moderation/login-locks");
}

export function unlockLogin(login: string) {
  return apiFetch<{ message: string }>("/moderation/login-unlock", {
    method: "POST",
    body: JSON.stringify({ login }),
  });
}

export function listUsers(params?: {
  cursor?: string;
  limit?: number;
  q?: string;
  role?: UserRole;
  status?: UserStatus;
}) {
  const q = new URLSearchParams();
  if (params?.cursor) q.set("cursor", params.cursor);
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.q) q.set("q", params.q);
  if (params?.role) q.set("role", params.role);
  if (params?.status) q.set("status", params.status);
  const qs = q.toString();
  return apiFetch<CursorPage<AdminUserItem>>(
    `/moderation/users${qs ? `?${qs}` : ""}`,
  );
}

export function updateUser(
  id: string,
  data: { status?: UserStatus; role?: Exclude<UserRole, "ADMIN"> },
) {
  return apiFetch<AdminUserItem>(`/moderation/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deleteUser(id: string) {
  return apiFetch<{ message: string }>(`/moderation/users/${id}`, {
    method: "DELETE",
  });
}

export function getSalesStats() {
  return apiFetch<SalesStats>("/moderation/sales/stats");
}

/** Suppression contenu (ADMIN) — matérialise CONTENT_REMOVED. */
export function deleteTrack(id: string) {
  return apiFetch<void>(`/tracks/${id}`, { method: "DELETE" });
}

export function deleteAlbum(id: string) {
  return apiFetch<void>(`/albums/${id}`, { method: "DELETE" });
}

export function listNotifications(params?: { cursor?: string; limit?: number }) {
  const q = new URLSearchParams();
  if (params?.cursor) q.set("cursor", params.cursor);
  if (params?.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return apiFetch<CursorPage<AppNotification>>(
    `/notifications${qs ? `?${qs}` : ""}`,
  );
}

export function markNotificationRead(id: string) {
  return apiFetch<AppNotification>(`/notifications/${id}/read`, {
    method: "PATCH",
  });
}

export function markAllNotificationsRead() {
  return apiFetch<{ updated: number }>("/notifications/read-all", {
    method: "PATCH",
  });
}

export function sampleContent(params?: {
  limit?: number;
  days?: number;
  pricing?: "all" | "paid" | "free";
}) {
  const q = new URLSearchParams();
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.days) q.set("days", String(params.days));
  if (params?.pricing) q.set("pricing", params.pricing);
  const qs = q.toString();
  return apiFetch<{ items: ModerationTrackItem[]; sampledAt: string }>(
    `/moderation/content/sample${qs ? `?${qs}` : ""}`,
  );
}

export function sampleCovers(params?: {
  limit?: number;
  days?: number;
  kind?: "all" | "track" | "album";
}) {
  const q = new URLSearchParams();
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.days) q.set("days", String(params.days));
  if (params?.kind) q.set("kind", params.kind);
  const qs = q.toString();
  return apiFetch<{ items: ModerationCoverItem[]; sampledAt: string }>(
    `/moderation/content/sample-covers${qs ? `?${qs}` : ""}`,
  );
}

export function getModerationTrack(id: string) {
  return apiFetch<ModerationTrackDetail>(`/moderation/content/tracks/${id}`);
}

export function getModerationAlbum(id: string) {
  return apiFetch<ModerationAlbumDetail>(`/moderation/content/albums/${id}`);
}

export function createContentReview(data: {
  targetType: ContentReviewTargetType;
  targetId: string;
  outcome: ContentReviewOutcome;
  note?: string;
}) {
  return apiFetch<ContentReviewItem>("/moderation/content/reviews", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function listContentReviews(params?: {
  cursor?: string;
  limit?: number;
}) {
  const q = new URLSearchParams();
  if (params?.cursor) q.set("cursor", params.cursor);
  if (params?.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return apiFetch<CursorPage<ContentReviewItem>>(
    `/moderation/content/reviews${qs ? `?${qs}` : ""}`,
  );
}
