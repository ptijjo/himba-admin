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
    <form className="mb-6 flex flex-wrap items-end gap-3" method="get">
      <div className="space-y-1">
        <label htmlFor="q" className="text-xs text-muted-foreground">
          Recherche
        </label>
        <Input
          id="q"
          name="q"
          type="search"
          placeholder="Email ou pseudo"
          defaultValue={q ?? ""}
          className="w-56"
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
          className="flex h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
          className="flex h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Tous</option>
          <option value="ACTIVE">Actif</option>
          <option value="RESTRICTED">Accès limité</option>
          <option value="BANNED">Suspendu</option>
        </select>
      </div>
      <Button type="submit" size="sm">
        Filtrer
      </Button>
      {q || role || status ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          render={<Link href="/utilisateurs" />}
          nativeButton={false}
        >
          Réinitialiser
        </Button>
      ) : null}
    </form>
  );
}
