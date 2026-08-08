"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { createContentReviewAction } from "@/app/actions/moderation";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import type {
  ContentReviewOutcome,
  ContentReviewTargetType,
} from "@/lib/api/types";
import { CONTENT_REVIEW_OUTCOME_LABELS } from "@/lib/domain/labels";

const AUDIO_SANCTIONS: ContentReviewOutcome[] = [
  "WARNING",
  "CONTENT_REMOVED",
  "RESTRICTED",
  "BANNED",
];

const COVER_SANCTIONS: ContentReviewOutcome[] = [
  "WARNING",
  "COVER_REMOVED",
  "RESTRICTED",
  "BANNED",
];

type ContentReviewActionsProps = {
  targetType: ContentReviewTargetType;
  targetId: string;
  mode?: "audio" | "cover";
  onDone?: () => void;
};

export function ContentReviewActions({
  targetType,
  targetId,
  mode = "audio",
  onDone,
}: ContentReviewActionsProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const sanctions = mode === "cover" ? COVER_SANCTIONS : AUDIO_SANCTIONS;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          disabled={pending}
          onClick={() => {
            setError(null);
            startTransition(async () => {
              const result = await createContentReviewAction({
                targetType,
                targetId,
                outcome: "OK",
              });
              if (!result.ok) {
                setError(result.message ?? "Action impossible");
                return;
              }
              onDone?.();
              router.refresh();
            });
          }}
        >
          {pending ? "…" : "Conforme"}
        </Button>
        <ConfirmDialog
          title={
            mode === "cover"
              ? "Sanction sur la couverture"
              : "Sanction suite au contrôle"
          }
          description={
            mode === "cover"
              ? "L’artiste sera notifié. « Retrait de la cover » enlève l’image sans supprimer le titre/album."
              : "L’artiste sera notifié. Le retrait supprime le contenu du catalogue."
          }
          triggerLabel="Sanctionner"
          confirmLabel="Appliquer"
          triggerVariant="destructive"
          selectLabel="Décision"
          selectOptions={sanctions.map((value) => ({
            value,
            label: CONTENT_REVIEW_OUTCOME_LABELS[value],
          }))}
          selectRequired
          noteLabel="Message pour l’artiste (optionnel)"
          notePlaceholder={
            mode === "cover"
              ? "Ex. Image inappropriée / hors sujet / haine."
              : "Ex. Contenu à caractère haineux / soupçon de plagiat."
          }
          onConfirm={async ({ note, selectValue }) => {
            const result = await createContentReviewAction({
              targetType,
              targetId,
              outcome: selectValue as ContentReviewOutcome,
              note,
            });
            if (result.ok) {
              onDone?.();
              router.refresh();
            }
            return result;
          }}
        />
      </div>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
