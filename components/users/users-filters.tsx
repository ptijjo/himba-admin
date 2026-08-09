import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { UserRole, UserStatus } from "@/lib/api/types";

type UsersFiltersProps = {
  q?: string;
  role?: UserRole;
  status?: UserStatus;
};

export function UsersFilters({ q, role, status }: UsersFiltersProps) {
  return (
    <form
      className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      method="get"
    >
      <div className="min-w-0 flex-1 space-y-1 sm:max-w-xs">
        <label htmlFor="q" className="text-xs text-muted-foreground">
          Recherche
        </label>
        <Input
          id="q"
          name="q"
          type="search"
          placeholder="Email ou pseudo"
          defaultValue={q ?? ""}
          className="w-full"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="role" className="text-xs text-muted-foreground">
          Rôle
        </label>
        <select
          id="role"
          name="role"
          defaultValue={role ?? ""}
          className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto"
        >
          <option value="">Tous</option>
          <option value="LISTENER">Auditeur</option>
          <option value="ARTIST">Artiste</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>
      <div className="space-y-1">
        <label htmlFor="status" className="text-xs text-muted-foreground">
          Statut
        </label>
        <select
          id="status"
          name="status"
          defaultValue={status ?? ""}
          className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto"
        >
          <option value="">Tous</option>
          <option value="ACTIVE">Actif</option>
          <option value="RESTRICTED">Accès limité</option>
          <option value="BANNED">Suspendu</option>
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" className="flex-1 sm:flex-none">
          Filtrer
        </Button>
        {q || role || status ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="flex-1 sm:flex-none"
            render={<Link href="/utilisateurs" />}
            nativeButton={false}
          >
            Réinitialiser
          </Button>
        ) : null}
      </div>
    </form>
  );
}
