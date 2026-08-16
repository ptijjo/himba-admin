import type {
  ArtistKycDocType,
  ArtistKycStatus,
  ContentReviewOutcome,
  ReportReason,
  ReportSanction,
  ReportStatus,
  ReportTargetType,
  UserRole,
  UserStatus,
} from "@/lib/api/types";

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  OPEN: "Ouvert",
  REVIEWING: "En revue",
  RESOLVED: "Résolu",
  DISMISSED: "Rejeté",
};

export const REPORT_TARGET_LABELS: Record<ReportTargetType, string> = {
  TRACK: "Titre",
  ALBUM: "Album",
  ARTIST: "Artiste",
  USER: "Utilisateur",
};

export const REPORT_REASON_LABELS: Record<ReportReason, string> = {
  INAPPROPRIATE_CONTENT: "Contenu inapproprié",
  FRAUD_SCAM: "Fraude / arnaque",
  IMPERSONATION: "Usurpation d’identité",
  SPAM: "Spam",
  COPYRIGHT: "Droits d’auteur",
  OTHER: "Autre",
};

export const REPORT_SANCTION_LABELS: Record<ReportSanction, string> = {
  WARNING: "Avertissement",
  CONTENT_REMOVED: "Retrait du contenu (suppression catalogue)",
  RESTRICTED: "Accès limité",
  BANNED: "Compte suspendu",
};

export const CONTENT_REVIEW_OUTCOME_LABELS: Record<
  ContentReviewOutcome,
  string
> = {
  OK: "Conforme",
  WARNING: "Avertissement",
  CONTENT_REMOVED: "Retrait du contenu",
  COVER_REMOVED: "Retrait de la cover",
  RESTRICTED: "Accès limité",
  BANNED: "Compte suspendu",
};

export const LOGIN_REASON_LABELS: Record<string, string> = {
  SUCCESS: "Succès",
  INVALID_CREDENTIALS: "Identifiants invalides",
  LOCKED: "Verrouillé",
  BANNED: "Compte banni",
  EMAIL_UNVERIFIED: "Email non vérifié",
};

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  LISTENER: "Auditeur",
  ARTIST: "Artiste",
  ADMIN: "Admin",
};

export const USER_STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: "Actif",
  RESTRICTED: "Accès limité",
  BANNED: "Suspendu",
};

export const ARTIST_KYC_STATUS_LABELS: Record<ArtistKycStatus, string> = {
  PENDING: "En attente",
  RESTRICTED: "Refusé",
  VERIFIED: "Validé",
};

export const ARTIST_KYC_DOC_LABELS: Record<ArtistKycDocType, string> = {
  ID_FRONT: "CNI — recto",
  ID_BACK: "CNI — verso",
  SELFIE: "Selfie",
};

export function labelLoginReason(reason: string | null): string {
  if (!reason) return "—";
  return LOGIN_REASON_LABELS[reason] ?? reason;
}
