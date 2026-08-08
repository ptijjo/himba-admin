import { ShoppingCart } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { SalesChart } from "@/components/charts/sales-chart";
import { StatCard } from "@/components/shared/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSalesStats } from "@/lib/api/moderation";

function formatEuro(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export default async function VentesPage() {
  const stats = await getSalesStats();

  return (
    <div>
      <PageHeader
        title="Ventes"
        description="Suivi des achats titres et albums (jour, semaine, mois)."
      />

      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        <StatCard
          title="Aujourd’hui"
          value={stats.totals.today.count}
          hint={`${formatEuro(stats.totals.today.amount)} · ${stats.totals.today.tracks} titres / ${stats.totals.today.albums} albums`}
          icon={ShoppingCart}
        />
        <StatCard
          title="Cette semaine"
          value={stats.totals.week.count}
          hint={`${formatEuro(stats.totals.week.amount)} · ${stats.totals.week.tracks} titres / ${stats.totals.week.albums} albums`}
          icon={ShoppingCart}
        />
        <StatCard
          title="Ce mois"
          value={stats.totals.month.count}
          hint={`${formatEuro(stats.totals.month.amount)} · ${stats.totals.month.tracks} titres / ${stats.totals.month.albums} albums`}
          icon={ShoppingCart}
        />
      </div>

      <div className="grid gap-4">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>30 derniers jours</CardTitle>
            <CardDescription>
              Nombre de ventes et chiffre d’affaires par jour
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[280px]">
              <SalesChart data={stats.series.daily} variant="line" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>12 dernières semaines</CardTitle>
            <CardDescription>
              Agrégation hebdomadaire (lundi → dimanche UTC)
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[280px]">
              <SalesChart data={stats.series.weekly} variant="bar" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>12 derniers mois</CardTitle>
            <CardDescription>
              Tendance mensuelle des ventes
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[280px]">
              <SalesChart data={stats.series.monthly} variant="line" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
