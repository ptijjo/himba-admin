import { Flag } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { ReportsTable } from "@/components/reports/reports-table";
import { EmptyState } from "@/components/shared/empty-state";
import { listReports } from "@/lib/api/moderation";

export default async function SignalementsPage() {
  const data = await listReports({ limit: 50 });

  return (
    <div>
      <PageHeader
        title="Signalements"
        description="File de modération — titres, albums, artistes et utilisateurs signalés depuis l’app."
      />
      {data.items.length === 0 ? (
        <EmptyState
          icon={Flag}
          title="Aucun signalement"
          description="La file est vide pour le moment."
        />
      ) : (
        <ReportsTable items={data.items} />
      )}
    </div>
  );
}
