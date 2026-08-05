import { Users } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { UsersFilters } from "@/components/users/users-filters";
import { UsersTable } from "@/components/users/users-table";
import { listUsers } from "@/lib/api/moderation";
import type { UserRole, UserStatus } from "@/lib/api/types";

type PageProps = {
  searchParams: Promise<{
    q?: string;
    role?: string;
    status?: string;
  }>;
};

function parseRole(value?: string): UserRole | undefined {
  if (value === "LISTENER" || value === "ARTIST" || value === "ADMIN") {
    return value;
  }
  return undefined;
}

function parseStatus(value?: string): UserStatus | undefined {
  if (value === "ACTIVE" || value === "RESTRICTED" || value === "BANNED") {
    return value;
  }
  return undefined;
}

export default async function UtilisateursPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = params.q?.trim() || undefined;
  const role = parseRole(params.role);
  const status = parseStatus(params.status);

  const data = await listUsers({
    limit: 50,
    q,
    role,
    status,
  });

  return (
    <div>
      <PageHeader
        title="Utilisateurs"
        description="Comptes de l’application Himba (auditeurs, artistes, admin)."
      />
      <UsersFilters q={q} role={role} status={status} />
      {data.items.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Aucun utilisateur"
          description="Aucun compte ne correspond à ces filtres."
        />
      ) : (
        <UsersTable items={data.items} />
      )}
    </div>
  );
}
