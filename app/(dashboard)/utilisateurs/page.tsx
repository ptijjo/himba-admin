import { UserPlus, Users } from "lucide-react";

import { SignupsChart } from "@/components/charts/signups-chart";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { StatCard } from "@/components/shared/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UsersFilters } from "@/components/users/users-filters";
import { UsersTable } from "@/components/users/users-table";
import { getSignupStats, listUsers } from "@/lib/api/moderation";
import type { UserRole, UserStatus } from "@/lib/api/types";
import { PAGE_SIZE, parsePageParam, withPage } from "@/lib/navigation";

type PageProps = {
  searchParams: Promise<{
    q?: string;
    role?: string;
    status?: string;
    page?: string;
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
  const page = parsePageParam(params.page);

  const [data, signupStats] = await Promise.all([
    listUsers({
      page,
      limit: PAGE_SIZE,
      q,
      role,
      status,
    }),
    getSignupStats(),
  ]);

  const query = {
    q,
    role,
    status,
  };

  return (
    <div>
      <PageHeader
        title="Utilisateurs"
        description="Comptes Himba et rythme d’inscriptions (jour, semaine, mois)."
      />

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total comptes"
          value={signupStats.totals.all}
          hint="Tous les utilisateurs"
          accent="violet"
          icon={Users}
        />
        <StatCard
          title="Aujourd’hui"
          value={signupStats.totals.today}
          hint="Nouvelles inscriptions"
          accent="ember"
          icon={UserPlus}
        />
        <StatCard
          title="Cette semaine"
          value={signupStats.totals.week}
          hint="Lundi → aujourd’hui (UTC)"
          accent="saffron"
          icon={UserPlus}
        />
        <StatCard
          title="Ce mois"
          value={signupStats.totals.month}
          hint="Depuis le 1er du mois (UTC)"
          accent="teal"
          icon={UserPlus}
        />
      </div>

      <UsersFilters q={q} role={role} status={status} />
      {data.items.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Aucun utilisateur"
          description="Aucun compte ne correspond à ces filtres."
        />
      ) : (
        <>
          <UsersTable items={data.items} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            prevHref={withPage("/utilisateurs", query, data.page - 1)}
            nextHref={withPage("/utilisateurs", query, data.page + 1)}
          />
        </>
      )}

      <div className="mt-8 grid gap-4">
        <Card className="himba-glass border-border/80">
          <CardHeader>
            <CardTitle>30 derniers jours</CardTitle>
            <CardDescription>Inscriptions par jour</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-70">
              <SignupsChart data={signupStats.series.daily} variant="line" />
            </div>
          </CardContent>
        </Card>

        <Card className="himba-glass border-border/80">
          <CardHeader>
            <CardTitle>12 dernières semaines</CardTitle>
            <CardDescription>
              Agrégation hebdomadaire (lundi → dimanche UTC)
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-70">
              <SignupsChart data={signupStats.series.weekly} variant="bar" />
            </div>
          </CardContent>
        </Card>

        <Card className="himba-glass border-border/80">
          <CardHeader>
            <CardTitle>12 derniers mois</CardTitle>
            <CardDescription>Tendance mensuelle des inscriptions</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-70">
              <SignupsChart data={signupStats.series.monthly} variant="line" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
