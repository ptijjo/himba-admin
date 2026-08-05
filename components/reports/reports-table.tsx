"use client";

import { updateReportStatusAction } from "@/app/actions/moderation";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ReportItem, ReportStatus } from "@/lib/api/types";
import {
  REPORT_REASON_LABELS,
  REPORT_TARGET_LABELS,
} from "@/lib/domain/labels";

const NEXT_ACTIONS: {
  status: ReportStatus;
  label: string;
  confirm: string;
}[] = [
  {
    status: "REVIEWING",
    label: "En revue",
    confirm: "Passer ce signalement en revue ?",
  },
  {
    status: "RESOLVED",
    label: "Résoudre",
    confirm: "Marquer ce signalement comme résolu ?",
  },
  {
    status: "DISMISSED",
    label: "Rejeter",
    confirm: "Rejeter ce signalement ?",
  },
];

type ReportsTableProps = {
  items: ReportItem[];
};

export function ReportsTable({ items }: ReportsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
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
                    {REPORT_TARGET_LABELS[row.targetType]}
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
                  {NEXT_ACTIONS.filter((a) => a.status !== row.status).map(
                    (action) => (
                      <ConfirmDialog
                        key={action.status}
                        title={action.label}
                        description={`${action.confirm} L’auteur recevra une notification dans Actus.`}
                        triggerLabel={action.label}
                        confirmLabel={action.label}
                        triggerVariant={
                          action.status === "DISMISSED"
                            ? "destructive"
                            : "outline"
                        }
                        noteLabel="Message à l’auteur (optionnel)"
                        notePlaceholder="Ex. Merci, le contenu a été retiré."
                        onConfirm={(note) =>
                          updateReportStatusAction(row.id, action.status, note)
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
