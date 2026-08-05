"use server";

import { revalidatePath } from "next/cache";

import {
  deleteUser,
  unlockLogin,
  updateReportStatus,
  updateUser,
} from "@/lib/api/moderation";
import type { ReportSanction, ReportStatus, UserRole, UserStatus } from "@/lib/api/types";

export type ActionResult = {
  ok: boolean;
  message?: string;
};

export async function updateReportStatusAction(
  id: string,
  status: ReportStatus,
  options?: { moderatorNote?: string; sanction?: ReportSanction },
): Promise<ActionResult> {
  try {
    await updateReportStatus(id, status, options);
    revalidatePath("/signalements");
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
