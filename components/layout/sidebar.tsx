"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Flag,
  Headphones,
  IdCard,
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
  { href: "/kyc", label: "KYC", icon: IdCard },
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
      <div className="relative overflow-hidden px-5 py-6 pr-12 lg:pr-5">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-8 -right-6 size-28 rounded-full bg-ember/25 blur-2xl"
        />
        <p className="font-heading text-xs font-bold tracking-[0.2em] text-ember uppercase">
          Himba
        </p>
        <p className="font-heading text-2xl font-bold tracking-tight text-foreground">
          Admin
        </p>
        <p className="mt-1 text-xs text-mist">Modération & sécurité</p>
      </div>
      <Separator className="bg-sidebar-border" />
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-ember/15 font-semibold text-ember himba-glow-ember"
                  : "text-mist hover:bg-sidebar-accent hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-colors",
                  active ? "text-ember" : "text-mist group-hover:text-ember/80",
                )}
              />
              <span className="truncate">{label}</span>
              {active ? (
                <span className="ml-auto size-1.5 rounded-full bg-ember" />
              ) : null}
            </Link>
          );
        })}
      </nav>
      <Separator className="bg-sidebar-border" />
      <div className="space-y-3 p-4">
        <div className="rounded-xl bg-sidebar-accent/80 px-3 py-2.5">
          <p className="text-[10px] tracking-wider text-mist uppercase">
            Session
          </p>
          <p className="truncate text-sm font-medium text-foreground">
            {username}
          </p>
        </div>
        <form action={logoutAction}>
          <Button
            type="submit"
            variant="outline"
            size="sm"
            className="w-full border-sidebar-border bg-transparent hover:border-ember/40 hover:bg-ember/10 hover:text-ember"
          >
            <LogOut className="size-4" />
            Déconnexion
          </Button>
        </form>
      </div>
    </>
  );

  return (
    <>
      <aside className="himba-glass sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-sidebar-border lg:flex">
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
            "absolute inset-0 bg-night/70 backdrop-blur-sm transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={onClose}
        />
        <aside
          className={cn(
            "himba-glass absolute top-0 left-0 flex h-dvh w-[min(18rem,88vw)] flex-col border-r border-sidebar-border shadow-2xl transition-transform duration-300 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-3 rounded-lg p-2 text-mist hover:bg-sidebar-accent hover:text-foreground"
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
