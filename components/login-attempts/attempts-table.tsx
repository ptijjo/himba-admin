import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { LoginAttemptItem } from "@/lib/api/types";
import { labelLoginReason } from "@/lib/domain/labels";

type AttemptsTableProps = {
  items: LoginAttemptItem[];
};

export function AttemptsTable({ items }: AttemptsTableProps) {
  return (
    <div className="himba-glass overflow-x-auto rounded-2xl border border-border/80">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Login</TableHead>
            <TableHead>Résultat</TableHead>
            <TableHead>Raison</TableHead>
            <TableHead>IP</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {new Date(row.createdAt).toLocaleString("fr-FR")}
              </TableCell>
              <TableCell className="font-medium">
                {row.loginNormalized}
              </TableCell>
              <TableCell>
                <Badge variant={row.success ? "secondary" : "destructive"}>
                  {row.success ? "Succès" : "Échec"}
                </Badge>
              </TableCell>
              <TableCell>{labelLoginReason(row.reason)}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {row.ip ?? "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
