import Link from "next/link";
import {
  Bell,
  Flag,
  Headphones,
  KeyRound,
  Lock,
  ShoppingCart,
  Users,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import {
  getSalesStats,
  listLoginAttempts,
  listLoginLocks,
  listNotifications,
  listReports,
  listUsers,
} from "@/lib/api/moderation";

export default async function DashboardHomePage() {
  const [reports, attempts, locks, users, sales, notifications] =
    await Promise.all([
      listReports({ limit: 20 }),
      listLoginAttempts({ limit: 20 }),
      listLoginLocks(),
      listUsers({ limit: 50 }),
      getSalesStats(),
      listNotifications({ limit: 30 }),
    ]);

  const openReports = reports.items.filter(
    (r) => r.status === "OPEN" || r.status === "REVIEWING",
  ).length;
  const failedAttempts = attempts.items.filter((a) => !a.success).length;
  const unreadAlerts = notifications.items.filter(
    (n) =>
      !n.readAt &&
      (n.type === "REPORT_CREATED" || n.data?.audience === "admin"),
  ).length;

  return (
    <div>
      <PageHeader
        title="Vue d’ensemble"
        description="Modération et sécurité Himba."
      />

      {unreadAlerts > 0 ? (
        <div className="mb-6 flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium">
              {unreadAlerts} alerte{unreadAlerts > 1 ? "s" : ""} non lue
              {unreadAlerts > 1 ? "s" : ""}
            </p>
            <p className="text-sm text-muted-foreground">
              Nouveaux signalements depuis l’app.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button render={<Link href="/alertes" />} nativeButton={false}>
              Voir les alertes
            </Button>
            <Button
              variant="outline"
              render={<Link href="/signalements" />}
              nativeButton={false}
            >
              Traiter
            </Button>
          </div>
        </div>
      ) : null}

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Alertes non lues"
          value={unreadAlerts}
          hint="Nouveaux signalements"
          icon={Bell}
        />
        <StatCard
          title="Utilisateurs"
          value={users.items.length}
          hint={
            users.nextCursor
              ? "Échantillon (plus de comptes)"
              : "Comptes chargés"
          }
          icon={Users}
        />
        <StatCard
          title="Ventes (aujourd’hui)"
          value={sales.totals.today.count}
          hint={`${sales.totals.today.amount.toFixed(2)} €`}
          icon={ShoppingCart}
        />
        <StatCard
          title="Signalements actifs"
          value={openReports}
          hint="Ouverts ou en revue"
          icon={Flag}
        />
        <StatCard
          title="Échecs de connexion"
          value={failedAttempts}
          hint="Dernières tentatives"
          icon={KeyRound}
        />
        <StatCard
          title="Logins verrouillés"
          value={locks.locks.length}
          hint="Lockout Redis"
          icon={Lock}
        />
      </div>

      <section className="rounded-lg border border-border bg-card p-4">
        <p className="mb-3 text-sm font-medium text-muted-foreground">
          Accès rapide
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            render={<Link href="/alertes" />}
            nativeButton={false}
          >
            <Bell className="size-4" />
            Alertes
          </Button>
          <Button
            variant="outline"
            render={<Link href="/controles" />}
            nativeButton={false}
          >
            <Headphones className="size-4" />
            Contrôles
          </Button>
          <Button
            variant="outline"
            render={<Link href="/utilisateurs" />}
            nativeButton={false}
          >
            <Users className="size-4" />
            Utilisateurs
          </Button>
          <Button
            variant="outline"
            render={<Link href="/ventes" />}
            nativeButton={false}
          >
            <ShoppingCart className="size-4" />
            Ventes
          </Button>
          <Button
            variant="outline"
            render={<Link href="/signalements" />}
            nativeButton={false}
          >
            <Flag className="size-4" />
            Signalements
          </Button>
          <Button
            variant="outline"
            render={<Link href="/tentatives-connexion" />}
            nativeButton={false}
          >
            <KeyRound className="size-4" />
            Tentatives
          </Button>
          <Button
            variant="outline"
            render={<Link href="/verrouillages" />}
            nativeButton={false}
          >
            <Lock className="size-4" />
            Verrouillages
          </Button>
        </div>
      </section>
    </div>
  );
}
