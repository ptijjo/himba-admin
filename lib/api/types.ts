export type UserRole = "LISTENER" | "ARTIST" | "ADMIN";
export type UserStatus = "ACTIVE" | "RESTRICTED" | "BANNED";

export type ArtistKycStatus = "PENDING" | "RESTRICTED" | "VERIFIED";
export type ArtistKycDocType = "ID_FRONT" | "ID_BACK" | "SELFIE";

export type ArtistKycListItem = {
  id: string;
  displayName: string;
  kycStatus: ArtistKycStatus;
  kycRejectReason: string | null;
  manualKycSubmittedAt: string | null;
  userId: string;
  email: string;
  username: string;
  documentsCount: number;
};

export type ArtistKycDocument = {
  docType: ArtistKycDocType;
  mimeType: string;
  createdAt: string;
  signedUrl: string;
};

export type ArtistKycDetail = {
  id: string;
  displayName: string;
  kycStatus: ArtistKycStatus;
  kycRejectReason: string | null;
  manualKycSubmittedAt: string | null;
  email: string;
  username: string;
  documents: ArtistKycDocument[];
};

export type AuthUser = {
  id: string;
  username: string;
  email: string;
  role: UserRole | string;
  status: string;
  bio: string | null;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AuthLoginResponse = {
  accessToken: string;
  refreshToken: string;
  sessionId: string;
  user: AuthUser;
};

export type ReportStatus = "OPEN" | "REVIEWING" | "RESOLVED" | "DISMISSED";
export type ReportTargetType = "TRACK" | "ALBUM" | "ARTIST" | "USER";
export type ReportSanction =
  | "WARNING"
  | "CONTENT_REMOVED"
  | "RESTRICTED"
  | "BANNED";
export type ReportReason =
  | "INAPPROPRIATE_CONTENT"
  | "FRAUD_SCAM"
  | "IMPERSONATION"
  | "SPAM"
  | "COPYRIGHT"
  | "OTHER";

export type ReportItem = {
  id: string;
  reporterId: string;
  targetType: ReportTargetType;
  targetId: string;
  reason: ReportReason;
  details: string | null;
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
  reporter: { id: string; username: string };
};

export type CursorPage<T> = {
  items: T[];
  nextCursor: string | null;
};

export type PageResult<T> = {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type LoginAttemptItem = {
  id: string;
  userId: string | null;
  loginNormalized: string;
  success: boolean;
  reason: string | null;
  ip: string | null;
  userAgent: string | null;
  createdAt: string;
};

export type LoginLockItem = {
  loginNormalized: string;
  ttlSeconds: number | null;
  failCount: number | null;
};

export type AdminUserItem = {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  bio: string | null;
  avatarUrl: string | null;
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  artistId: string | null;
};

export type SalesBucket = {
  count: number;
  amount: number;
  tracks: number;
  albums: number;
};

export type SalesPoint = SalesBucket & {
  key: string;
  label: string;
};

export type SalesStats = {
  totals: {
    today: SalesBucket;
    week: SalesBucket;
    month: SalesBucket;
  };
  series: {
    daily: SalesPoint[];
    weekly: SalesPoint[];
    monthly: SalesPoint[];
  };
};

export type SignupPoint = {
  key: string;
  label: string;
  count: number;
};

export type SignupStats = {
  totals: {
    all: number;
    today: number;
    week: number;
    month: number;
  };
  series: {
    daily: SignupPoint[];
    weekly: SignupPoint[];
    monthly: SignupPoint[];
  };
};

export type SaleListItem = {
  id: string;
  kind: "TRACK" | "ALBUM";
  amount: number;
  createdAt: string;
  buyer: { id: string; username: string; email: string };
  productId: string;
  productTitle: string;
  artistName: string;
};

export type NotificationType =
  | "TRACK_RELEASE"
  | "ALBUM_RELEASE"
  | "NEW_FOLLOWER"
  | "REPORT_UPDATE"
  | "REPORT_SANCTION"
  | "REPORT_CREATED";

export type NotificationAudience = "reporter" | "target" | "admin";

export type AppNotification = {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  data: {
    artistId?: string;
    trackId?: string;
    albumId?: string;
    followerId?: string;
    followerUsername?: string;
    reportId?: string;
    reportStatus?: ReportStatus;
    targetType?: ReportTargetType;
    targetId?: string;
    reason?: ReportReason;
    sanction?: ReportSanction;
    audience?: NotificationAudience;
  };
  readAt: string | null;
  createdAt: string;
};

export type ContentReviewOutcome =
  | "OK"
  | "WARNING"
  | "CONTENT_REMOVED"
  | "COVER_REMOVED"
  | "RESTRICTED"
  | "BANNED";

export type ContentReviewTargetType =
  | "TRACK"
  | "ALBUM"
  | "TRACK_COVER"
  | "ALBUM_COVER";

export type ModerationTrackItem = {
  id: string;
  title: string;
  genre: string;
  price: number | null;
  coverUrl: string | null;
  durationMs: number | null;
  createdAt: string;
  albumId: string | null;
  album: { id: string; title: string; coverUrl: string } | null;
  artist: { id: string; displayName: string; userId: string };
};

export type ModerationTrackDetail = ModerationTrackItem & {
  ownCoverUrl?: string | null;
  streamUrl: string;
  streamExpiresInSeconds: number;
  recentReviews: ContentReviewItem[];
};

export type ModerationCoverItem = {
  targetType: "TRACK_COVER" | "ALBUM_COVER";
  targetId: string;
  title: string;
  coverUrl: string;
  createdAt: string;
  artist: { id: string; displayName: string; userId: string };
};

export type ModerationAlbumItem = {
  id: string;
  title: string;
  coverUrl: string;
  price: number | null;
  createdAt: string;
  trackCount: number;
  artist: { id: string; displayName: string; userId: string };
};

export type ModerationAlbumDetail = {
  id: string;
  title: string;
  description: string | null;
  coverUrl: string;
  price: number | null;
  createdAt: string;
  artist: { id: string; displayName: string; userId: string };
  tracks: Array<{
    id: string;
    title: string;
    genre: string;
    price: number | null;
    coverUrl: string | null;
    durationMs: number | null;
    createdAt: string;
    streamUrl: string;
    streamExpiresInSeconds: number;
  }>;
};

export type ContentReviewItem = {
  id: string;
  targetType: ContentReviewTargetType;
  targetId: string;
  reviewerId: string;
  outcome: ContentReviewOutcome;
  note: string | null;
  createdAt: string;
  reviewer: { id: string; username: string };
};
