"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Flag,
  Headphones,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  ShoppingCart,
  Users,
  X,
} from "lucide-react";

import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Vue d’ensemble", icon: LayoutDashboard },
  { href: "/alertes", label: "Alertes", icon: Bell },
  { href: "/controles", label: "Contrôles", icon: Headphones },
  { href: "/utilisateurs", label: "Utilisateurs", icon: Users },
  { href: "/ventes", label: "Ventes", icon: ShoppingCart },
  { href: "/signalements", label: "Signalements", icon: Flag },
  {
    href: "/tentatives-connexion",
    label: "Tentatives",
    icon: KeyRound,
  },
  { href: "/verrouillages", label: "Verrouillages", icon: Lock },
] as const;

type SidebarProps = {
  username: string;
  mobileOpen?: boolean;
  onClose?: () => void;
};

export function Sidebar({ username, mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const content = (
    <>
      <div className="px-4 py-5">
        <p className="text-sm font-semibold text-foreground">Himba Admin</p>
        <p className="text-xs text-muted-foreground">Modération</p>
      </div>
      <Separator />
      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
                active
                  ? "bg-accent font-medium text-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>
      <Separator />
      <div className="space-y-2 p-3">
        <div className="px-1">
          <p className="text-xs text-muted-foreground">Connecté</p>
          <p className="truncate text-sm font-medium">{username}</p>
        </div>
        <form action={logoutAction}>
          <Button type="submit" variant="outline" size="sm" className="w-full">
            <LogOut className="size-4" />
            Déconnexion
          </Button>
        </form>
      </div>
    </>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        {content}
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          type="button"
          aria-label="Fermer le menu"
          className={cn(
            "absolute inset-0 bg-black/40 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={onClose}
        />
        <aside
          className={cn(
            "absolute top-0 left-0 flex h-dvh w-[min(16rem,88vw)] flex-col border-r border-sidebar-border bg-sidebar shadow-lg transition-transform duration-200 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-2 rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Fermer"
          >
            <X className="size-5" />
          </button>
          {content}
        </aside>
      </div>
    </>
  );
}
