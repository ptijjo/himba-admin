export type UserRole = "LISTENER" | "ARTIST" | "ADMIN";
export type UserStatus = "ACTIVE" | "RESTRICTED" | "BANNED";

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
