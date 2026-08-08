import Link from "next/link";
import { Bell } from "lucide-react";

import { AlertsList } from "@/components/alerts/alerts-list";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { listNotifications } from "@/lib/api/moderation";

export default async function AlertesPage() {
  const data = await listNotifications({ limit: 50 });
  const adminAlerts = data.items.filter(
    (n) =>
      n.type === "REPORT_CREATED" || n.data?.audience === "admin",
  );

  return (
    <div>
      <PageHeader
        title="Alertes"
        description="Notifications admin (nouveaux signalements) — synchronisées avec Actus / push API."
        actions={
          <Button
            variant="outline"
            render={<Link href="/signalements" />}
            nativeButton={false}
          >
            Voir les signalements
          </Button>
        }
      />
      {adminAlerts.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="Aucune alerte"
          description="Les nouveaux signalements apparaîtront ici dès qu’un utilisateur en crée un dans l’app."
        />
      ) : (
        <AlertsList items={adminAlerts} />
      )}
    </div>
  );
}
