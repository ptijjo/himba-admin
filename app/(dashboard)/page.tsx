import Link from "next/link";
import {
  Flag,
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
  listReports,
  listUsers,
} from "@/lib/api/moderation";

export default async function DashboardHomePage() {
  const [reports, attempts, locks, users, sales] = await Promise.all([
    listReports({ limit: 20 }),
    listLoginAttempts({ limit: 20 }),
    listLoginLocks(),
    listUsers({ limit: 50 }),
    getSalesStats(),
  ]);

  const openReports = reports.items.filter(
    (r) => r.status === "OPEN" || r.status === "REVIEWING",
  ).length;
  const failedAttempts = attempts.items.filter((a) => !a.success).length;

  return (
    <div>
      <PageHeader
        title="Vue d’ensemble"
        description="Modération et sécurité de l’application Himba — en un coup d’œil."
      />
      <div className="mb-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Utilisateurs"
          value={users.items.length}
          hint={
            users.nextCursor
              ? "Échantillon (plus de comptes)"
              : "Comptes chargés"
          }
          accent="violet"
          icon={Users}
        />
        <StatCard
          title="Ventes (aujourd’hui)"
          value={sales.totals.today.count}
          hint={`${sales.totals.today.amount.toFixed(2)} €`}
          accent="saffron"
          icon={ShoppingCart}
        />
        <StatCard
          title="Signalements actifs"
          value={openReports}
          hint="Ouverts ou en revue"
          accent="ember"
          icon={Flag}
        />
        <StatCard
          title="Échecs de connexion"
          value={failedAttempts}
          hint="Dernières tentatives"
          accent="alert"
          icon={KeyRound}
        />
        <StatCard
          title="Logins verrouillés"
          value={locks.locks.length}
          hint="Lockout Redis"
          accent="teal"
          icon={Lock}
          className="sm:col-span-2 xl:col-span-1"
        />
      </div>

      <section className="himba-glass rounded-2xl border border-border/80 p-4 sm:p-6">
        <p className="mb-4 text-xs font-medium tracking-wider text-mist uppercase">
          Accès rapide
        </p>
        <div className="flex flex-wrap gap-2">
          <Button render={<Link href="/utilisateurs" />} nativeButton={false}>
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
