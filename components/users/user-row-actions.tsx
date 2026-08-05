"use client";

import {
  deleteUserAction,
  updateUserRoleAction,
  updateUserStatusAction,
} from "@/app/actions/moderation";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import type { AdminUserItem } from "@/lib/api/types";

type UserRowActionsProps = {
  user: AdminUserItem;
};

export function UserRowActions({ user }: UserRowActionsProps) {
  if (user.role === "ADMIN") {
    return (
      <span className="text-xs text-muted-foreground">Protégé</span>
    );
  }

  return (
    <div className="flex flex-wrap justify-end gap-1">
      {user.status !== "ACTIVE" ? (
        <ConfirmDialog
          title="Réactiver le compte ?"
          description={`Remettre « ${user.username} » en statut actif.`}
          triggerLabel="Activer"
          confirmLabel="Activer"
          onConfirm={() => updateUserStatusAction(user.id, "ACTIVE")}
        />
      ) : null}
      {user.status !== "RESTRICTED" ? (
        <ConfirmDialog
          title="Limiter l’accès ?"
          description={`Passer « ${user.username} » en accès limité.`}
          triggerLabel="Restreindre"
          confirmLabel="Restreindre"
          onConfirm={() => updateUserStatusAction(user.id, "RESTRICTED")}
        />
      ) : null}
      {user.status !== "BANNED" ? (
        <ConfirmDialog
          title="Suspendre le compte ?"
          description={`Bannir « ${user.username} » (plus de connexion).`}
          triggerLabel="Bannir"
          confirmLabel="Bannir"
          triggerVariant="destructive"
          onConfirm={() => updateUserStatusAction(user.id, "BANNED")}
        />
      ) : null}
      {user.role === "LISTENER" ? (
        <ConfirmDialog
          title="Passer en artiste ?"
          description={`Attribuer le rôle Artiste à « ${user.username} ».`}
          triggerLabel="→ Artiste"
          confirmLabel="Confirmer"
          onConfirm={() => updateUserRoleAction(user.id, "ARTIST")}
        />
      ) : null}
      {user.role === "ARTIST" ? (
        <ConfirmDialog
          title="Repasser en auditeur ?"
          description={`Retirer le rôle Artiste de « ${user.username} ».`}
          triggerLabel="→ Auditeur"
          confirmLabel="Confirmer"
          onConfirm={() => updateUserRoleAction(user.id, "LISTENER")}
        />
      ) : null}
      <ConfirmDialog
        title="Supprimer définitivement ?"
        description={`Supprimer « ${user.username} » et ses données liées (cascade). Irréversible.`}
        triggerLabel="Supprimer"
        confirmLabel="Supprimer"
        triggerVariant="destructive"
        onConfirm={() => deleteUserAction(user.id)}
      />
    </div>
  );
}
