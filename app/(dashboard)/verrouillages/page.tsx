import { Lock } from "lucide-react";

import { LocksTable } from "@/components/locks/locks-table";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { listLoginLocks } from "@/lib/api/moderation";
import { PAGE_SIZE, parsePageParam, withPage } from "@/lib/navigation";

type PageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function VerrouillagesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  const data = await listLoginLocks({ page, limit: PAGE_SIZE });

  return (
    <div>
      <PageHeader
        title="Verrouillages"
        description="Lockouts Redis après trop d’échecs — distincts d’un ban de compte."
      />
      {data.items.length === 0 ? (
        <EmptyState
          icon={Lock}
          title="Aucun verrouillage"
          description="Aucun login n’est temporairement bloqué."
        />
      ) : (
        <>
          <LocksTable locks={data.items} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            prevHref={withPage("/verrouillages", {}, data.page - 1)}
            nextHref={withPage("/verrouillages", {}, data.page + 1)}
          />
        </>
      )}
    </div>
  );
}
