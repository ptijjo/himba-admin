"use client";

import Link from "next/link";

import { updateReportStatusAction } from "@/app/actions/moderation";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ReportItem, ReportSanction, ReportStatus } from "@/lib/api/types";
import {
  REPORT_REASON_LABELS,
  REPORT_SANCTION_LABELS,
  REPORT_TARGET_LABELS,
} from "@/lib/domain/labels";

const SANCTION_OPTIONS = (
  Object.keys(REPORT_SANCTION_LABELS) as ReportSanction[]
).map((value) => ({
  value,
  label: REPORT_SANCTION_LABELS[value],
}));

const NEXT_ACTIONS: {
  status: ReportStatus;
  label: string;
  confirm: string;
  withSanction?: boolean;
}[] = [
  {
    status: "REVIEWING",
    label: "En revue",
    confirm:
      "Passer ce signalement en revue ? Le signaleur sera informé dans Actus.",
  },
  {
    status: "RESOLVED",
    label: "Résoudre",
    confirm:
      "Signalement fondé : le signaleur sera remercié, le signalé recevra la sanction. « Retrait du contenu » supprime le titre ou l’album du catalogue.",
    withSanction: true,
  },
  {
    status: "DISMISSED",
    label: "Rejeter",
    confirm:
      "Classer sans suite ? Signaleur et signalé seront informés (aucune sanction).",
  },
];

type ReportsTableProps = {
  items: ReportItem[];
};

export function ReportsTable({ items }: ReportsTableProps) {
  return (
    <div className="himba-glass overflow-x-auto rounded-2xl border border-border/80">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Cible</TableHead>
            <TableHead>Motif</TableHead>
            <TableHead>Signaleur</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {new Date(row.createdAt).toLocaleString("fr-FR")}
              </TableCell>
              <TableCell>
                <div className="space-y-0.5">
                  <p className="font-medium">
                    {REPORT_TARGET_LABELS[row.targetType] ?? row.targetType}
                  </p>
                  <p className="max-w-48 truncate font-mono text-xs text-muted-foreground">
                    {row.targetId}
                  </p>
                  {row.details ? (
                    <p className="max-w-xs text-xs text-muted-foreground">
                      {row.details}
                    </p>
                  ) : null}
                </div>
              </TableCell>
              <TableCell>{REPORT_REASON_LABELS[row.reason]}</TableCell>
              <TableCell>{row.reporter.username}</TableCell>
              <TableCell>
                <StatusBadge status={row.status} />
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap justify-end gap-1">
                  {row.targetType === "TRACK" || row.targetType === "ALBUM" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      render={
                        <Link
                          href={
                            row.targetType === "TRACK"
                              ? `/controles?trackId=${row.targetId}`
                              : `/controles?albumId=${row.targetId}`
                          }
                        />
                      }
                      nativeButton={false}
                    >
                      Écouter
                    </Button>
                  ) : null}
                  {NEXT_ACTIONS.filter((a) => a.status !== row.status).map(
                    (action) => (
                      <ConfirmDialog
                        key={action.status}
                        title={action.label}
                        description={action.confirm}
                        triggerLabel={action.label}
                        confirmLabel={action.label}
                        triggerVariant={
                          action.status === "DISMISSED"
                            ? "destructive"
                            : "outline"
                        }
                        selectLabel={
                          action.withSanction
                            ? "Sanction pour le signalé"
                            : undefined
                        }
                        selectOptions={
                          action.withSanction ? SANCTION_OPTIONS : undefined
                        }
                        selectRequired={action.withSanction}
                        noteLabel={
                          action.withSanction
                            ? "Détail pour le signalé (optionnel)"
                            : "Message (optionnel)"
                        }
                        notePlaceholder={
                          action.withSanction
                            ? "Ex. Récidive — avertissement définitif."
                            : "Message visible dans Actus"
                        }
                        onConfirm={({ note, selectValue }) =>
                          updateReportStatusAction(row.id, action.status, {
                            moderatorNote: note,
                            sanction: action.withSanction
                              ? (selectValue as ReportSanction)
                              : undefined,
                          })
                        }
                      />
                    ),
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
