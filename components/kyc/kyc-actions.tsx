"use client";

import { useRouter } from "next/navigation";

import {
  approveArtistKycAction,
  rejectArtistKycAction,
} from "@/app/actions/moderation";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

type KycActionsProps = {
  artistId: string;
  alreadyVerified: boolean;
};

export function KycActions({ artistId, alreadyVerified }: KycActionsProps) {
  const router = useRouter();

  return (
    <div className="flex flex-wrap gap-2">
      {!alreadyVerified ? (
        <ConfirmDialog
          title="Valider le KYC"
          description="L’artiste passera en statut VERIFIED et obtiendra le rôle ARTIST s’il est encore auditeur."
          triggerLabel="Valider"
          confirmLabel="Valider le dossier"
          triggerVariant="default"
          onConfirm={async () => {
            const result = await approveArtistKycAction(artistId);
            if (result.ok) router.refresh();
            return result;
          }}
        />
      ) : null}
      <ConfirmDialog
        title="Refuser le KYC"
        description="Le dossier passera en RESTRICTED. L’artiste pourra renvoyer de nouveaux documents."
        triggerLabel="Refuser"
        confirmLabel="Refuser"
        triggerVariant="destructive"
        noteLabel="Motif du refus (obligatoire)"
        notePlaceholder="Ex. Pièce illisible, selfie non conforme, document expiré…"
        noteRequired
        noteMinLength={3}
        onConfirm={async ({ note }) => {
          const result = await rejectArtistKycAction(artistId, note ?? "");
          if (result.ok) router.refresh();
          return result;
        }}
      />
      {alreadyVerified ? (
        <p className="w-full text-xs text-mist">Dossier déjà validé.</p>
      ) : null}
    </div>
  );
}
