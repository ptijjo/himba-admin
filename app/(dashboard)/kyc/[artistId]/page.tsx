import Link from "next/link";
import { notFound } from "next/navigation";
import { IdCard } from "lucide-react";

import { KycDetail } from "@/components/kyc/kyc-detail";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { getArtistKyc } from "@/lib/api/moderation";

type PageProps = {
  params: Promise<{ artistId: string }>;
};

export default async function KycDetailPage({ params }: PageProps) {
  const { artistId } = await params;

  let detail;
  try {
    detail = await getArtistKyc(artistId);
  } catch {
    notFound();
  }

  if (!detail) {
    return (
      <EmptyState
        icon={IdCard}
        title="Dossier introuvable"
        description="Ce KYC manuel n’existe pas ou n’est plus disponible."
      />
    );
  }

  return (
    <div>
      <PageHeader
        title="Examen KYC"
        description="Vérifie les documents puis valide ou refuse le dossier."
        actions={
          <Button
            size="sm"
            variant="outline"
            render={<Link href="/kyc" />}
            nativeButton={false}
          >
            Retour à la file
          </Button>
        }
      />
      <KycDetail detail={detail} />
    </div>
  );
}
