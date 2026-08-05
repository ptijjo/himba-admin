"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Flag,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  ShoppingCart,
  Users,
} from "lucide-react";

import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Vue d’ensemble", icon: LayoutDashboard },
  { href: "/utilisateurs", label: "Utilisateurs", icon: Users },
  { href: "/ventes", label: "Ventes", icon: ShoppingCart },
  { href: "/signalements", label: "Signalements", icon: Flag },
  {
    href: "/tentatives-connexion",
    label: "Tentatives de connexion",
    icon: KeyRound,
  },
  { href: "/verrouillages", label: "Verrouillages", icon: Lock },
] as const;

type SidebarProps = {
  username: string;
};

export function Sidebar({ username }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-border bg-card">
      <div className="px-4 py-5">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Himba
        </p>
        <p className="text-lg font-semibold">Admin</p>
      </div>
      <Separator />
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <Separator />
      <div className="space-y-2 p-3">
        <p className="truncate px-1 text-xs text-muted-foreground">
          Connecté · {username}
        </p>
        <form action={logoutAction}>
          <Button type="submit" variant="outline" size="sm" className="w-full">
            <LogOut className="size-4" />
            Déconnexion
          </Button>
        </form>
      </div>
    </aside>
  );
}
