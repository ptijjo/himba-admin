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

export type ConfirmSelectOption = {
  value: string;
  label: string;
};

type ConfirmDialogProps = {
  title: string;
  description: string;
  confirmLabel?: string;
  triggerLabel: string;
  triggerVariant?: "default" | "outline" | "destructive" | "secondary" | "ghost";
  noteLabel?: string;
  notePlaceholder?: string;
  /** Note obligatoire (ex. motif de refus KYC). */
  noteRequired?: boolean;
  noteMinLength?: number;
  /** Select obligatoire si fourni (ex. sanction). */
  selectLabel?: string;
  selectOptions?: ConfirmSelectOption[];
  selectRequired?: boolean;
  onConfirm: (payload: {
    note?: string;
    selectValue?: string;
  }) => Promise<{ ok: boolean; message?: string }>;
};

export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirmer",
  triggerLabel,
  triggerVariant = "outline",
  noteLabel,
  notePlaceholder,
  noteRequired = false,
  noteMinLength = 0,
  selectLabel,
  selectOptions,
  selectRequired = false,
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [selectValue, setSelectValue] = useState(
    selectOptions?.[0]?.value ?? "",
  );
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
          setSelectValue(selectOptions?.[0]?.value ?? "");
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
        {selectOptions && selectOptions.length > 0 ? (
          <div className="space-y-2">
            <Label htmlFor={`select-${triggerLabel}`}>
              {selectLabel ?? "Choix"}
            </Label>
            <select
              id={`select-${triggerLabel}`}
              value={selectValue}
              onChange={(e) => setSelectValue(e.target.value)}
              disabled={pending}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {selectOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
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
              if (selectRequired && selectOptions?.length && !selectValue) {
                setError("Choisis une option");
                return;
              }
              startTransition(async () => {
                const trimmedNote = noteLabel ? note.trim() : undefined;
                if (noteRequired) {
                  if (!trimmedNote) {
                    setError("Indique un motif");
                    return;
                  }
                  if (
                    noteMinLength > 0 &&
                    trimmedNote.length < noteMinLength
                  ) {
                    setError(
                      `Le motif doit contenir au moins ${noteMinLength} caractères`,
                    );
                    return;
                  }
                }
                const result = await onConfirm({
                  note: trimmedNote || undefined,
                  selectValue: selectOptions?.length ? selectValue : undefined,
                });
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
