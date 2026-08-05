"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

type ConfirmDialogProps = {
  title: string;
  description: string;
  confirmLabel?: string;
  triggerLabel: string;
  triggerVariant?: "default" | "outline" | "destructive" | "secondary" | "ghost";
  /** Champ texte optionnel (ex. message Actus à l’auteur). */
  noteLabel?: string;
  notePlaceholder?: string;
  onConfirm: (note?: string) => Promise<{ ok: boolean; message?: string }>;
};

export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirmer",
  triggerLabel,
  triggerVariant = "outline",
  noteLabel,
  notePlaceholder,
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setNote("");
          setError(null);
        }
      }}
    >
      <DialogTrigger
        render={<Button type="button" variant={triggerVariant} size="sm" />}
      >
        {triggerLabel}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {noteLabel ? (
          <div className="space-y-2">
            <Label htmlFor={`note-${triggerLabel}`}>{noteLabel}</Label>
            <textarea
              id={`note-${triggerLabel}`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={notePlaceholder}
              maxLength={500}
              rows={3}
              disabled={pending}
              className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </div>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={pending}
          >
            Annuler
          </Button>
          <Button
            type="button"
            disabled={pending}
            onClick={() => {
              setError(null);
              startTransition(async () => {
                const result = await onConfirm(
                  noteLabel ? note.trim() || undefined : undefined,
                );
                if (!result.ok) {
                  setError(result.message ?? "Action impossible");
                  return;
                }
                setOpen(false);
                setNote("");
              });
            }}
          >
            {pending ? "…" : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
