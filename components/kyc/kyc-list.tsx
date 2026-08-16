import Link from "next/link";

import { KycStatusBadge } from "@/components/kyc/kyc-status-badge";
import { Button } from "@/components/ui/button";
import type { ArtistKycListItem } from "@/lib/api/types";

type KycListProps = {
  items: ArtistKycListItem[];
};

export function KycList({ items }: KycListProps) {
  return (
    <ul className="himba-glass divide-y divide-border rounded-2xl border border-border/80">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate font-medium">{item.displayName}</p>
              <KycStatusBadge status={item.kycStatus} />
            </div>
            <p className="truncate text-sm text-mist">
              @{item.username} · {item.email}
            </p>
            <p className="text-xs text-mist">
              Soumis le{" "}
              {item.manualKycSubmittedAt
                ? new Date(item.manualKycSubmittedAt).toLocaleString("fr-FR")
                : "—"}
              {` · ${item.documentsCount} document${item.documentsCount > 1 ? "s" : ""}`}
            </p>
            {item.kycRejectReason ? (
              <p className="text-xs text-destructive">
                Motif : {item.kycRejectReason}
              </p>
            ) : null}
          </div>
          <Button
            size="sm"
            variant="outline"
            className="shrink-0"
            render={<Link href={`/kyc/${item.id}`} />}
            nativeButton={false}
          >
            Examiner
          </Button>
        </li>
      ))}
    </ul>
  );
}
