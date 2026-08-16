import Link from "next/link";
import { IdCard } from "lucide-react";

import { KycList } from "@/components/kyc/kyc-list";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { listArtistKyc } from "@/lib/api/moderation";
import type { ArtistKycStatus } from "@/lib/api/types";
import { ARTIST_KYC_STATUS_LABELS } from "@/lib/domain/labels";
import { withQuery } from "@/lib/navigation";

const STATUS_FILTERS: Array<ArtistKycStatus | "all"> = [
  "PENDING",
  "RESTRICTED",
  "VERIFIED",
  "all",
];

type PageProps = {
  searchParams: Promise<{ status?: string }>;
};

function parseStatus(value?: string): ArtistKycStatus | undefined {
  if (value === "PENDING" || value === "RESTRICTED" || value === "VERIFIED") {
    return value;
  }
  return undefined;
}

export default async function KycPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const status =
    params.status === "all" ? undefined : (parseStatus(params.status) ?? "PENDING");
  const filterKey = params.status === "all" ? "all" : (status ?? "PENDING");

  const data = await listArtistKyc({ status });

  return (
    <div>
      <PageHeader
        title="KYC artistes"
        description="Validation manuelle des pièces d’identité (CNI / selfie) pour les artistes UEMOA."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {STATUS_FILTERS.map((key) => {
          const active = filterKey === key;
          const href = withQuery("/kyc", {
            status: key === "PENDING" ? undefined : key,
          });
          const label =
            key === "all" ? "Tous" : ARTIST_KYC_STATUS_LABELS[key];
          return (
            <Button
              key={key}
              size="sm"
              variant={active ? "default" : "outline"}
              render={<Link href={href} />}
              nativeButton={false}
            >
              {label}
            </Button>
          );
        })}
      </div>

      {data.items.length === 0 ? (
        <EmptyState
          icon={IdCard}
          title="Aucun dossier"
          description={
            filterKey === "PENDING"
              ? "Aucun dossier KYC manuel en attente pour le moment."
              : "Aucun dossier pour ce filtre."
          }
        />
      ) : (
        <KycList items={data.items} />
      )}
    </div>
  );
}
