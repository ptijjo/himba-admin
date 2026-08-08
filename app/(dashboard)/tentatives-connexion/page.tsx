import { KeyRound } from "lucide-react";

import { AttemptsTable } from "@/components/login-attempts/attempts-table";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { listLoginAttempts } from "@/lib/api/moderation";
import { PAGE_SIZE, parsePageParam, withPage } from "@/lib/navigation";

type PageProps = {
  searchParams: Promise<{
    success?: string;
    login?: string;
    page?: string;
  }>;
};

export default async function TentativesConnexionPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;
  const success =
    params.success === "true"
      ? true
      : params.success === "false"
        ? false
        : undefined;
  const login = params.login?.trim() || undefined;
  const page = parsePageParam(params.page);

  const data = await listLoginAttempts({
    page,
    limit: PAGE_SIZE,
    success,
    login,
  });

  return (
    <div>
      <PageHeader
        title="Tentatives de connexion"
        description="Audit des succès et échecs de login (IP, raison)."
      />
      {data.items.length === 0 ? (
        <EmptyState
          icon={KeyRound}
          title="Aucune tentative"
          description="Aucun résultat pour ces filtres."
        />
      ) : (
        <>
          <AttemptsTable items={data.items} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            prevHref={withPage(
              "/tentatives-connexion",
              {
                success: params.success,
                login,
              },
              data.page - 1,
            )}
            nextHref={withPage(
              "/tentatives-connexion",
              {
                success: params.success,
                login,
              },
              data.page + 1,
            )}
          />
        </>
      )}
    </div>
  );
}
