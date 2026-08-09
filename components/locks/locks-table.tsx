"use client";

import { unlockLoginAction } from "@/app/actions/moderation";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { LoginLockItem } from "@/lib/api/types";

type LocksTableProps = {
  locks: LoginLockItem[];
};

function formatTtl(seconds: number | null): string {
  if (seconds == null || seconds < 0) return "—";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m <= 0) return `${s}s`;
  return `${m} min ${s}s`;
}

export function LocksTable({ locks }: LocksTableProps) {
  return (
    <div className="himba-glass overflow-x-auto rounded-2xl border border-border/80">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Login</TableHead>
            <TableHead>Échecs</TableHead>
            <TableHead>TTL restant</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {locks.map((lock) => (
            <TableRow key={lock.loginNormalized}>
              <TableCell className="font-medium">
                {lock.loginNormalized}
              </TableCell>
              <TableCell>{lock.failCount ?? "—"}</TableCell>
              <TableCell>{formatTtl(lock.ttlSeconds)}</TableCell>
              <TableCell className="text-right">
                <ConfirmDialog
                  title="Débloquer ce login ?"
                  description={`Le verrouillage temporaire de « ${lock.loginNormalized} » sera levé. Ce n’est pas un déban de compte.`}
                  triggerLabel="Débloquer"
                  confirmLabel="Débloquer"
                  onConfirm={() => unlockLoginAction(lock.loginNormalized)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
