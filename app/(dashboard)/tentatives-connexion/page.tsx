import { KeyRound } from "lucide-react";

import { AttemptsTable } from "@/components/login-attempts/attempts-table";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { listLoginAttempts } from "@/lib/api/moderation";

type PageProps = {
  searchParams: Promise<{ success?: string; login?: string }>;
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

  const data = await listLoginAttempts({
    limit: 50,
    success,
    login: params.login?.trim() || undefined,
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
        <AttemptsTable items={data.items} />
      )}
    </div>
  );
}
