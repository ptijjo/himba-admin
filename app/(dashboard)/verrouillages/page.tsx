import { Lock } from "lucide-react";

import { LocksTable } from "@/components/locks/locks-table";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { listLoginLocks } from "@/lib/api/moderation";

export default async function VerrouillagesPage() {
  const data = await listLoginLocks();

  return (
    <div>
      <PageHeader
        title="Verrouillages"
        description="Lockouts Redis après trop d’échecs — distincts d’un ban de compte."
      />
      {data.locks.length === 0 ? (
        <EmptyState
          icon={Lock}
          title="Aucun verrouillage"
          description="Aucun login n’est temporairement bloqué."
        />
      ) : (
        <LocksTable locks={data.locks} />
      )}
    </div>
  );
}
