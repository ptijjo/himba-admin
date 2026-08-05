import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserRowActions } from "@/components/users/user-row-actions";
import type { AdminUserItem } from "@/lib/api/types";
import {
  USER_ROLE_LABELS,
  USER_STATUS_LABELS,
} from "@/lib/domain/labels";
import { cn } from "@/lib/utils";

const STATUS_CLASS: Record<AdminUserItem["status"], string> = {
  ACTIVE: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  RESTRICTED: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  BANNED: "bg-destructive/15 text-destructive",
};

type UsersTableProps = {
  items: AdminUserItem[];
};

export function UsersTable({ items }: UsersTableProps) {
  return (
    <div className="himba-glass overflow-x-auto rounded-2xl border border-border/80">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Utilisateur</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Rôle</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Vérifié</TableHead>
            <TableHead>Inscrit le</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="space-y-0.5">
                  <p className="font-medium">{user.username}</p>
                  {user.artistId ? (
                    <p className="text-xs text-muted-foreground">
                      Profil artiste
                    </p>
                  ) : null}
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {user.email}
              </TableCell>
              <TableCell>{USER_ROLE_LABELS[user.role]}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={cn("border-0", STATUS_CLASS[user.status])}
                >
                  {USER_STATUS_LABELS[user.status]}
                </Badge>
              </TableCell>
              <TableCell>
                {user.emailVerifiedAt ? "Oui" : "Non"}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {new Date(user.createdAt).toLocaleString("fr-FR")}
              </TableCell>
              <TableCell className="text-right">
                <UserRowActions user={user} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
