"use server";

import { redirect } from "next/navigation";

import { apiFetch, apiLogin } from "@/lib/api/client";
import {
  clearSessionTokens,
  setSessionTokens,
} from "@/lib/auth/session";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const login = String(formData.get("login") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!login || !password) {
    return { error: "Identifiant et mot de passe requis." };
  }

  try {
    const result = await apiLogin(login, password);

    if (result.user.role !== "ADMIN") {
      return {
        error: "Accès réservé au compte administrateur Himba.",
      };
    }

    await setSessionTokens(result.accessToken, result.refreshToken);
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Échec de la connexion.";
    return { error: message };
  }

  redirect("/");
}

export async function logoutAction(): Promise<void> {
  try {
    await apiFetch<void>("/auth/logout", { method: "POST" });
  } catch {
    // session déjà invalide
  }
  await clearSessionTokens();
  redirect("/login");
}
