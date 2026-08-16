"use server";

import { revalidatePath } from "next/cache";

import {
  approveArtistKyc,
  createContentReview,
  deleteAlbum,
  deleteTrack,
  deleteUser,
  markAllNotificationsRead,
  markNotificationRead,
  rejectArtistKyc,
  unlockLogin,
  updateReportStatus,
  updateUser,
} from "@/lib/api/moderation";
import type {
  ContentReviewOutcome,
  ContentReviewTargetType,
  ReportItem,
  ReportSanction,
  ReportStatus,
  ReportTargetType,
  UserRole,
  UserStatus,
} from "@/lib/api/types";

export type ActionResult = {
  ok: boolean;
  message?: string;
};

/** Retourne un message d’erreur, ou undefined si OK / non applicable. */
async function applyContentRemoval(
  targetType: ReportTargetType,
  targetId: string,
): Promise<string | undefined> {
  try {
    if (targetType === "TRACK") {
      await deleteTrack(targetId);
      return undefined;
    }
    if (targetType === "ALBUM") {
      await deleteAlbum(targetId);
      return undefined;
    }
  } catch (e) {
    return e instanceof Error
      ? `Signalement résolu, mais retrait catalogue échoué : ${e.message}`
      : "Signalement résolu, mais retrait catalogue échoué.";
  }
  return undefined;
}

export async function updateReportStatusAction(
  id: string,
  status: ReportStatus,
  options?: { moderatorNote?: string; sanction?: ReportSanction },
): Promise<ActionResult> {
  try {
    const updated: ReportItem = await updateReportStatus(id, status, options);

    if (
      status === "RESOLVED" &&
      options?.sanction === "CONTENT_REMOVED" &&
      (updated.targetType === "TRACK" || updated.targetType === "ALBUM")
    ) {
      const removalError = await applyContentRemoval(
        updated.targetType,
        updated.targetId,
      );
      if (removalError) {
        revalidatePath("/signalements");
        revalidatePath("/");
        revalidatePath("/alertes");
        return { ok: false, message: removalError };
      }
    }

    revalidatePath("/signalements");
    revalidatePath("/");
    revalidatePath("/alertes");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Mise à jour impossible",
    };
  }
}

export async function unlockLoginAction(login: string): Promise<ActionResult> {
  try {
    const result = await unlockLogin(login);
    revalidatePath("/verrouillages");
    return { ok: true, message: result.message };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Déblocage impossible",
    };
  }
}

export async function updateUserStatusAction(
  id: string,
  status: UserStatus,
): Promise<ActionResult> {
  try {
    await updateUser(id, { status });
    revalidatePath("/utilisateurs");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Mise à jour impossible",
    };
  }
}

export async function updateUserRoleAction(
  id: string,
  role: Exclude<UserRole, "ADMIN">,
): Promise<ActionResult> {
  try {
    await updateUser(id, { role });
    revalidatePath("/utilisateurs");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Mise à jour impossible",
    };
  }
}

export async function deleteUserAction(id: string): Promise<ActionResult> {
  try {
    const result = await deleteUser(id);
    revalidatePath("/utilisateurs");
    return { ok: true, message: result.message };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Suppression impossible",
    };
  }
}

export async function markNotificationReadAction(
  id: string,
): Promise<ActionResult> {
  try {
    await markNotificationRead(id);
    revalidatePath("/alertes");
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Lecture impossible",
    };
  }
}

export async function markAllNotificationsReadAction(): Promise<ActionResult> {
  try {
    await markAllNotificationsRead();
    revalidatePath("/alertes");
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Action impossible",
    };
  }
}

export async function createContentReviewAction(input: {
  targetType: ContentReviewTargetType;
  targetId: string;
  outcome: ContentReviewOutcome;
  note?: string;
}): Promise<ActionResult> {
  try {
    await createContentReview(input);
    revalidatePath("/controles");
    revalidatePath("/signalements");
    revalidatePath("/utilisateurs");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Contrôle impossible",
    };
  }
}

export async function approveArtistKycAction(
  artistId: string,
): Promise<ActionResult> {
  try {
    await approveArtistKyc(artistId);
    revalidatePath("/kyc");
    revalidatePath(`/kyc/${artistId}`);
    revalidatePath("/utilisateurs");
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Validation KYC impossible",
    };
  }
}

export async function rejectArtistKycAction(
  artistId: string,
  reason: string,
): Promise<ActionResult> {
  try {
    const trimmed = reason.trim();
    if (trimmed.length < 3) {
      return {
        ok: false,
        message: "Le motif doit contenir au moins 3 caractères",
      };
    }
    await rejectArtistKyc(artistId, trimmed);
    revalidatePath("/kyc");
    revalidatePath(`/kyc/${artistId}`);
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Refus KYC impossible",
    };
  }
}
