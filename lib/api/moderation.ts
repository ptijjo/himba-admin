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
  ModerationAlbumItem,
  ModerationCoverItem,
  ModerationTrackDetail,
  ModerationTrackItem,
  PageResult,
  ReportItem,
  ReportSanction,
  ReportStatus,
  SaleListItem,
  SalesStats,
  SignupStats,
  ArtistKycDetail,
  ArtistKycListItem,
  ArtistKycStatus,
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
  page?: number;
  limit?: number;
  success?: boolean;
  login?: string;
}) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.success !== undefined) q.set("success", String(params.success));
  if (params?.login) q.set("login", params.login);
  const qs = q.toString();
  return apiFetch<PageResult<LoginAttemptItem>>(
    `/moderation/login-attempts${qs ? `?${qs}` : ""}`,
  );
}

export function listLoginLocks(params?: { page?: number; limit?: number }) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return apiFetch<PageResult<LoginLockItem> & { locks: LoginLockItem[] }>(
    `/moderation/login-locks${qs ? `?${qs}` : ""}`,
  );
}

export function unlockLogin(login: string) {
  return apiFetch<{ message: string }>("/moderation/login-unlock", {
    method: "POST",
    body: JSON.stringify({ login }),
  });
}

export function listUsers(params?: {
  page?: number;
  limit?: number;
  q?: string;
  role?: UserRole;
  status?: UserStatus;
}) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.q) q.set("q", params.q);
  if (params?.role) q.set("role", params.role);
  if (params?.status) q.set("status", params.status);
  const qs = q.toString();
  return apiFetch<PageResult<AdminUserItem>>(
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

export function getSignupStats() {
  return apiFetch<SignupStats>("/moderation/users/stats");
}

export function listSales(params?: { page?: number; limit?: number }) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return apiFetch<PageResult<SaleListItem>>(
    `/moderation/sales${qs ? `?${qs}` : ""}`,
  );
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

export function listContentCatalog(params?: {
  page?: number;
  limit?: number;
  pricing?: "all" | "paid" | "free";
  q?: string;
}) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.pricing) q.set("pricing", params.pricing);
  if (params?.q) q.set("q", params.q);
  const qs = q.toString();
  return apiFetch<PageResult<ModerationTrackItem>>(
    `/moderation/content/tracks${qs ? `?${qs}` : ""}`,
  );
}

export function listAlbumsCatalog(params?: {
  page?: number;
  limit?: number;
  q?: string;
}) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.q) q.set("q", params.q);
  const qs = q.toString();
  return apiFetch<PageResult<ModerationAlbumItem>>(
    `/moderation/content/albums${qs ? `?${qs}` : ""}`,
  );
}

export function listCoversCatalog(params?: {
  page?: number;
  limit?: number;
  kind?: "all" | "track" | "album";
  q?: string;
}) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.kind) q.set("kind", params.kind);
  if (params?.q) q.set("q", params.q);
  const qs = q.toString();
  return apiFetch<PageResult<ModerationCoverItem>>(
    `/moderation/content/covers${qs ? `?${qs}` : ""}`,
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
  page?: number;
  limit?: number;
}) {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return apiFetch<PageResult<ContentReviewItem>>(
    `/moderation/content/reviews${qs ? `?${qs}` : ""}`,
  );
}

export function listArtistKyc(params?: { status?: ArtistKycStatus }) {
  const q = new URLSearchParams();
  if (params?.status) q.set("status", params.status);
  const qs = q.toString();
  return apiFetch<{ items: ArtistKycListItem[] }>(
    `/moderation/artists/kyc${qs ? `?${qs}` : ""}`,
  );
}

export function getArtistKyc(artistId: string) {
  return apiFetch<ArtistKycDetail>(`/moderation/artists/${artistId}/kyc`);
}

export function approveArtistKyc(artistId: string) {
  return apiFetch<{ ok: boolean }>(
    `/moderation/artists/${artistId}/kyc/approve`,
    { method: "POST" },
  );
}

export function rejectArtistKyc(artistId: string, reason: string) {
  return apiFetch<{ ok: boolean }>(
    `/moderation/artists/${artistId}/kyc/reject`,
    {
      method: "POST",
      body: JSON.stringify({ reason }),
    },
  );
}
